(function () {
  const config = window.BIMA_SUPABASE_CONFIG;
  const SESSION_KEY = "bima-supabase-session-v1";

  let session = loadSession();
  let user = null;
  let projectId = null;
  let categoryByName = new Map();
  let categoryById = new Map();

  function loadSession() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    } catch {
      return null;
    }
  }

  function saveSession(nextSession) {
    session = nextSession;
    if (nextSession) localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
    else localStorage.removeItem(SESSION_KEY);
  }

  function authHeaders(useSession = true) {
    const token = useSession && session?.access_token ? session.access_token : config.publishableKey;
    return {
      apikey: config.publishableKey,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    };
  }

  function parseHashSession() {
    if (!location.hash.includes("access_token")) return false;
    const params = new URLSearchParams(location.hash.slice(1));
    saveSession({
      access_token: params.get("access_token"),
      refresh_token: params.get("refresh_token"),
      expires_at: Date.now() + Number(params.get("expires_in") || 3600) * 1000
    });
    history.replaceState(null, document.title, location.pathname + location.search);
    return true;
  }

  async function authRequest(path, body) {
    const response = await fetch(`${config.url}/auth/v1/${path}`, {
      method: "POST",
      headers: authHeaders(false),
      body: JSON.stringify(body)
    });
    if (!response.ok) throw new Error(await response.text());
    return response;
  }

  async function sendMagicLink(email) {
    await authRequest("otp", {
      email,
      create_user: true,
      options: { email_redirect_to: location.href.split("#")[0] }
    });
  }

  async function verifyEmailOtp(email, token) {
    const types = ["email", "magiclink", "signup"];
    let lastError = null;
    for (const type of types) {
      try {
        const response = await authRequest("verify", { email, token, type });
        const nextSession = await response.json();
        if (nextSession?.access_token) {
          saveSession(nextSession);
          return nextSession;
        }
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError || new Error("Kode OTP tidak bisa diverifikasi.");
  }

  async function getUser() {
    if (!session?.access_token) return null;
    const response = await fetch(`${config.url}/auth/v1/user`, {
      headers: authHeaders(true)
    });
    if (!response.ok) {
      saveSession(null);
      user = null;
      return null;
    }
    user = await response.json();
    return user;
  }

  async function rest(path, options = {}) {
    const response = await fetch(`${config.url}/rest/v1/${path}`, {
      ...options,
      headers: {
        ...authHeaders(true),
        Prefer: "return=representation",
        ...(options.headers || {})
      }
    });
    if (!response.ok) throw new Error(await response.text());
    if (response.status === 204) return [];
    return response.json();
  }

  function uiStatus(dbStatus) {
    return {
      submitted: "Menunggu Persetujuan",
      approved: "Disetujui",
      rejected: "Ditolak",
      paid: "Dibayar",
      settled: "Lengkap",
      void: "Dibatalkan",
      draft: "Draft"
    }[dbStatus] || dbStatus;
  }

  async function syncToState(state) {
    if (!session?.access_token) throw new Error("Belum login.");
    await getUser();

    const projects = await rest(`projects?document_number=eq.${encodeURIComponent(config.projectDocumentNumber)}&select=*`);
    if (!projects.length) throw new Error("Project belum ditemukan. Jalankan SQL migration dulu.");
    const project = projects[0];
    projectId = project.id;

    const [members, categories, tasks, requests, transactions] = await Promise.all([
      rest(`project_members?project_id=eq.${projectId}&select=*`),
      rest(`budget_categories?project_id=eq.${projectId}&select=*`),
      rest(`tasks?project_id=eq.${projectId}&select=*&order=deadline.asc`),
      rest(`fund_requests?project_id=eq.${projectId}&select=*&order=created_at.desc`),
      rest(`transactions?project_id=eq.${projectId}&select=*&order=transaction_date.desc`)
    ]);

    categoryByName = new Map(categories.map((item) => [item.name, item]));
    categoryById = new Map(categories.map((item) => [item.id, item]));

    state.project.approvedYear1 = Number(project.approved_budget_year1);
    state.project.deadline = project.report_deadline === "2026-06-11" ? "2026-11-30" : project.report_deadline || state.project.deadline;
    state.supabase = { projectId, userEmail: user?.email || null };
    state.access = members.map((member) => ({
      name: member.full_name,
      email: member.email,
      role: member.role,
      label: member.role === "project_owner" ? "Ketua tim peneliti" : member.role,
      permissions: member.role === "project_owner"
        ? ["Setujui/tolak pengajuan dana", "Edit seluruh data proyek", "Kelola anggota dan laporan"]
        : ["Update progres tugas", "Ajukan penggunaan dana", "Lihat dashboard dan laporan proyek"]
    }));
    state.budgetPlan = categories.map((item) => ({
      id: item.id,
      category: item.name,
      amount: Number(item.planned_amount)
    }));
    state.tasks = tasks.map((task) => ({
      id: task.id,
      title: task.title,
      phase: task.phase,
      owner: task.owner_email || "-",
      deadline: task.deadline || new Date().toISOString().slice(0, 10),
      status: task.status
    }));
    state.fundRequests = requests.map((request) => ({
      id: request.id,
      requestedBy: request.requested_by_email,
      date: request.created_at.slice(0, 10),
      purpose: request.purpose,
      category: categoryById.get(request.category_id)?.name || "Tanpa kategori",
      thirdParty: request.third_party_name || "",
      amount: Number(request.amount),
      status: uiStatus(request.status)
    }));
    state.transactions = transactions.map((tx) => ({
      id: tx.id,
      type: tx.type,
      date: tx.transaction_date,
      description: tx.description,
      category: categoryById.get(tx.category_id)?.name || "Dana Masuk",
      amount: Number(tx.amount)
    }));
    return state;
  }

  function categoryId(name) {
    return categoryByName.get(name)?.id || null;
  }

  async function createTask(task) {
    return rest("tasks", {
      method: "POST",
      body: JSON.stringify({
        project_id: projectId,
        title: task.title,
        phase: task.phase,
        owner_email: task.owner,
        deadline: task.deadline,
        status: task.status
      })
    });
  }

  async function createTransaction(tx) {
    return rest("transactions", {
      method: "POST",
      body: JSON.stringify({
        project_id: projectId,
        category_id: tx.type === "out" ? categoryId(tx.category) : null,
        type: tx.type,
        amount: tx.amount,
        description: tx.description,
        transaction_date: tx.date,
        created_by_email: user?.email || null
      })
    });
  }

  async function createFundRequest(request) {
    return rest("fund_requests", {
      method: "POST",
      body: JSON.stringify({
        project_id: projectId,
        category_id: categoryId(request.category),
        requested_by_email: user?.email || request.requestedBy,
        amount: request.amount,
        purpose: request.purpose,
        third_party_name: request.thirdParty || null,
        status: "submitted"
      })
    });
  }

  async function updateFundRequestStatus(request, status) {
    return rest(`fund_requests?id=eq.${request.id}`, {
      method: "PATCH",
      body: JSON.stringify({
        status,
        approved_by_email: status === "approved" ? user?.email || null : null,
        approved_at: status === "approved" ? new Date().toISOString() : null
      })
    });
  }

  window.BimaSupabase = {
    parseHashSession,
    sendMagicLink,
    verifyEmailOtp,
    getUser,
    syncToState,
    createTask,
    createTransaction,
    createFundRequest,
    updateFundRequestStatus,
    isLoggedIn: () => Boolean(session?.access_token),
    userEmail: () => user?.email || null,
    projectId: () => projectId,
    logout: () => {
      saveSession(null);
      user = null;
      projectId = null;
    }
  };
})();
