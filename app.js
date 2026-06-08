const STORE_KEY = "bima-stemadaptif-state-v1";
const LEGACY_REPORT_DEADLINE = "2026-06-11";
const REPORT_DEADLINE = "2026-11-30";

const currency = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
});

const colors = ["#0f766e", "#3340a8", "#b7791f", "#15803d", "#c2410c", "#64748b"];

const seedState = {
  project: {
    title: "Model Pembelajaran Fisika STEM-Adaptif",
    documentNumber: "PP-251000240684",
    scheme: "Penelitian Fundamental - Reguler",
    duration: "2026-2027",
    approvedYear1: 139400000,
    proposedTotal: 295175000,
    deadline: REPORT_DEADLINE
  },
  phases: [
    { name: "Analysis", note: "Survei, observasi, FGD, needs analysis", months: "Bulan 1-5" },
    { name: "Design", note: "Draft model, modul, RPP, LKPD, kisi-kisi", months: "Bulan 5-7" },
    { name: "Development", note: "Validasi ahli dan revisi prototype", months: "Bulan 7-8" },
    { name: "Implementation", note: "Uji coba terbatas dan skala luas", months: "Bulan 9-11" },
    { name: "Evaluation", note: "Pretest, posttest, N-Gain, evaluasi", months: "Bulan 9-11" },
    { name: "Pelaporan", note: "Laporan, artikel, buku, HKI, kerja sama", months: "Bulan 7-12" }
  ],
  budgetPlan: [
    { category: "Analisis Data", amount: 7380000 },
    { category: "Bahan dan ATK", amount: 34950000 },
    { category: "Honorarium Tim", amount: 18790000 },
    { category: "Pelaporan dan Luaran", amount: 22280000 },
    { category: "Pengumpulan Data", amount: 37000000 },
    { category: "Sewa dan Transport", amount: 19000000 }
  ],
  transactions: [
    {
      id: crypto.randomUUID(),
      type: "in",
      date: "2026-06-08",
      description: "Dana hibah BIMA tahun 1 disetujui",
      category: "Dana Masuk",
      amount: 139400000
    }
  ],
  fundRequests: [
    {
      id: crypto.randomUUID(),
      requestedBy: "Muhammad Khairul",
      date: "2026-06-08",
      purpose: "Pemetaan sekolah rawan bencana dan koordinasi lokasi awal",
      category: "Pengumpulan Data",
      thirdParty: "Transport lokal dan pendamping lapangan",
      amount: 2000000,
      status: "Menunggu Persetujuan"
    }
  ],
  access: [
    {
      name: "Dr. Nurul Fajri Saminan, M.Pd",
      email: "nurul.fajri@serambimekkah.ac.id",
      role: "project_owner",
      label: "Ketua tim peneliti",
      permissions: ["Setujui/tolak pengajuan dana", "Edit seluruh data proyek", "Kelola anggota dan laporan"]
    },
    {
      name: "Muhammad Khairul, S.Pd., M.Pd",
      email: "aroelcendekia@gmail.com",
      role: "member",
      label: "Anggota pemetaan dan pendamping lapangan",
      permissions: ["Update progres tugas", "Ajukan penggunaan dana", "Lihat dashboard dan laporan proyek"]
    }
  ],
  tasks: [
    { id: crypto.randomUUID(), title: "Pengurusan administrasi penelitian dan surat", phase: "Analysis", owner: "Ketua dan mahasiswa", deadline: "2026-06-11", status: "Berjalan" },
    { id: crypto.randomUUID(), title: "Pengadaan ATK dan kebutuhan penelitian", phase: "Analysis", owner: "Eka Murdani", deadline: "2026-06-20", status: "Belum mulai" },
    { id: crypto.randomUUID(), title: "Pelacakan sampel sesuai wilayah", phase: "Analysis", owner: "Muhammad Khairul", deadline: "2026-07-10", status: "Belum mulai" },
    { id: crypto.randomUUID(), title: "Studi literatur dan penyusunan instrumen", phase: "Analysis", owner: "Nurul Fajri Saminan", deadline: "2026-08-10", status: "Belum mulai" },
    { id: crypto.randomUUID(), title: "Survei dan FGD analisis kebutuhan", phase: "Analysis", owner: "Tim lapangan", deadline: "2026-09-20", status: "Belum mulai" },
    { id: crypto.randomUUID(), title: "Pengolahan data analisis kebutuhan", phase: "Analysis", owner: "Ainun Mardhiah", deadline: "2026-10-15", status: "Belum mulai" },
    { id: crypto.randomUUID(), title: "Penyusunan draft prototype model", phase: "Design", owner: "Ketua dan anggota", deadline: "2026-11-10", status: "Belum mulai" },
    { id: crypto.randomUUID(), title: "Penyusunan modul, RPP, dan LKPD awal", phase: "Design", owner: "Ainun Mardhiah", deadline: "2026-11-25", status: "Belum mulai" },
    { id: crypto.randomUUID(), title: "Validasi ahli prototype model", phase: "Development", owner: "Ketua", deadline: "2026-08-25", status: "Belum mulai" },
    { id: crypto.randomUUID(), title: "Uji coba terbatas", phase: "Implementation", owner: "Tim penelitian", deadline: "2026-10-15", status: "Belum mulai" },
    { id: crypto.randomUUID(), title: "Penyiapan laporan 80 persen", phase: "Pelaporan", owner: "Ketua", deadline: "2026-10-11", status: "Belum mulai" },
    { id: crypto.randomUUID(), title: "Penyusunan naskah jurnal internasional Scopus", phase: "Pelaporan", owner: "Ketua dan Eka Murdani", deadline: "2026-11-30", status: "Belum mulai" },
    { id: crypto.randomUUID(), title: "Pengurusan hak cipta 4 luaran", phase: "Pelaporan", owner: "Ketua", deadline: "2026-11-11", status: "Belum mulai" }
  ],
  timeline: {
    "2026": [
      { name: "Pengurusan Adm Penelitian/surat", months: [1] },
      { name: "Pengadaan ATK dan kebutuhan", months: [1, 2] },
      { name: "Pelacakan sampel sesuai wilayah", months: [2] },
      { name: "Studi Literatur dan Instrumen", months: [2, 3] },
      { name: "Survei dan FGD Analisis Kebutuhan", months: [3, 4, 5] },
      { name: "Pengolahan Data Analisis Kebutuhan", months: [4, 5] },
      { name: "Penyusunan Draft Prototype Model", months: [5, 6] },
      { name: "Penyusunan Modul, RPP, dan LKPD", months: [5, 6] },
      { name: "Kisi-kisi instrumen literasi kebencanaan", months: [6] },
      { name: "Validasi Ahli Round 1", months: [7, 8] },
      { name: "Revisi prototype dan instrumen", months: [7, 8] },
      { name: "Uji Coba Terbatas", months: [9, 10] },
      { name: "Pengolahan Data Uji Coba", months: [9] },
      { name: "Uji Coba Skala Luas", months: [9, 10, 11] },
      { name: "Laporan 80 persen", months: [8, 9] },
      { name: "Laporan hasil", months: [9, 10, 11, 12] },
      { name: "Naskah semhas/prosiding", months: [7, 8] },
      { name: "Naskah jurnal internasional", months: [5, 6, 7, 8, 9] },
      { name: "Buku referensi", months: [4, 5, 6, 7, 8] },
      { name: "Hak cipta 4 luaran", months: [11] },
      { name: "Kerja sama instansi terkait", months: [12] }
    ],
    "2027": [
      { name: "Koordinasi administrasi lanjutan", months: [1] },
      { name: "Pengadaan ATK dan kebutuhan", months: [1, 2] },
      { name: "Workshop guru mitra", months: [2] },
      { name: "Draft prototype materi", months: [3, 4, 5] },
      { name: "Instrumen tes literasi kebencanaan", months: [3, 4, 5] },
      { name: "Validasi Ahli Round 2", months: [6] },
      { name: "Revisi materi", months: [7] },
      { name: "Uji coba skala luas model dan materi", months: [8, 9, 10] },
      { name: "Pengolahan data", months: [8, 9, 10] },
      { name: "Laporan 80 persen", months: [8, 9] },
      { name: "Laporan hasil", months: [9, 10, 11, 12] },
      { name: "Naskah semhas/prosiding", months: [9, 10] },
      { name: "Naskah jurnal internasional", months: [5, 6, 7, 8, 9, 10] },
      { name: "Buku materi", months: [4, 5, 6, 7] },
      { name: "Hak cipta 4 luaran", months: [12] },
      { name: "Kerja sama instansi terkait", months: [11, 12] }
    ]
  },
  team: [
    {
      name: "Dr. Nurul Fajri Saminan, M.Pd",
      role: "Ketua Pengusul",
      unit: "Universitas Serambi Mekkah - Pendidikan Fisika",
      email: "nurul.fajri@serambimekkah.ac.id",
      focus: ["Koordinasi seluruh penelitian", "Instrumen, data, analisis", "Luaran Scopus, buku, prosiding, HKI"]
    },
    {
      name: "Dr. Eka Murdani, M.Pd",
      role: "Anggota",
      unit: "Institut Sains dan Bisnis Internasional Singkawang",
      focus: ["Kerja sama dan administrasi", "Narasumber dan data lapangan", "Pengelolaan anggaran dan FGD"]
    },
    {
      name: "Ainun Mardhiah, M.Pd",
      role: "Anggota",
      unit: "Universitas Serambi Mekkah - Pendidikan Kimia",
      focus: ["Pelaksanaan dan validasi instrumen", "Pengolahan data", "Editing buku dan luaran"]
    },
    {
      name: "Muhammad Khairul, S.Pd., M.Pd",
      role: "Anggota umum",
      unit: "CV. Simpul Project Academy - Geografi",
      email: "aroelcendekia@gmail.com",
      focus: ["Pemetaan sekolah rawan bencana", "FGD geografis", "Pendampingan lokasi penelitian"]
    },
    {
      name: "Dini Amalia",
      role: "Mahasiswa",
      unit: "Universitas Serambi Mekkah - Pendidikan Fisika",
      focus: ["Administrasi penelitian", "Pengumpulan data lapangan", "Pengolahan data"]
    },
    {
      name: "Enda Refisa",
      role: "Mahasiswa",
      unit: "Universitas Serambi Mekkah - Pendidikan Fisika",
      focus: ["Administrasi penelitian", "Pengumpulan data lapangan", "Koordinasi tugas akhir"]
    }
  ],
  outputs: [
    { name: "Artikel jurnal internasional bereputasi", target: "Accepted/Published", progress: 20, note: "Target Scopus, termasuk Sustainability atau IJDRR sesuai proposal." },
    { name: "Modul STEM-Adaptif potensi alam dan kearifan lokal", target: "Published", progress: 10, note: "Produk inti pembelajaran untuk SMP rawan hidrometeorologi." },
    { name: "Buku referensi pembelajaran fisika adaptif ber-ISBN", target: "Published", progress: 10, note: "Disiapkan paralel dengan validasi model dan modul." },
    { name: "Prosiding internasional", target: "Published", progress: 15, note: "Naskah semhas/prosiding masuk jadwal bulan 7-8 tahun 1." },
    { name: "Hak cipta 4 luaran", target: "Published", progress: 0, note: "Pengurusan utama pada bulan 11 tahun 1 dan bulan 12 tahun 2." }
  ],
  locations: ["Pidie Jaya", "Bireuen", "Aceh Utara", "Aceh Tengah", "Aceh Tamiang"]
};

let state = loadState();
let deferredInstallPrompt = null;

function loadState() {
  const saved = localStorage.getItem(STORE_KEY);
  if (!saved) return structuredClone(seedState);
  try {
    return normalizeState({ ...structuredClone(seedState), ...JSON.parse(saved) });
  } catch {
    return structuredClone(seedState);
  }
}

function normalizeState(nextState) {
  if (!nextState.project) nextState.project = structuredClone(seedState.project);
  if (!nextState.project.deadline || nextState.project.deadline === LEGACY_REPORT_DEADLINE) nextState.project.deadline = REPORT_DEADLINE;
  nextState.access = nextState.access?.length ? nextState.access : structuredClone(seedState.access);
  nextState.fundRequests = nextState.fundRequests || structuredClone(seedState.fundRequests);
  nextState.team = nextState.team.map((member) => {
    const seedMember = seedState.team.find((item) => item.name === member.name);
    return seedMember ? { ...seedMember, ...member, email: member.email || seedMember.email } : member;
  });
  return nextState;
}

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

function rupiah(value) {
  return currency.format(Number(value || 0));
}

function byId(id) {
  return document.getElementById(id);
}

function statusClass(status) {
  if (status === "Selesai") return "done";
  if (status === "Tertahan") return "blocked";
  if (status === "Belum mulai") return "todo";
  return "";
}

function renderAll() {
  renderDashboard();
  renderFlow();
  renderBudgetChart();
  renderTasks();
  renderTimeline();
  renderFinance();
  renderTeam();
  renderAccess();
  renderOutputs();
  renderTransactionCategories();
  renderSupabaseStatus();
  saveState();
}

function renderSupabaseStatus(message) {
  if (!byId("supabaseStatus")) return;
  const loggedIn = window.BimaSupabase?.isLoggedIn();
  const email = window.BimaSupabase?.userEmail();
  byId("supabaseStatus").textContent = loggedIn ? "Terhubung" : "Belum login";
  byId("supabaseDetail").textContent = message || (loggedIn
    ? `Login aktif${email ? ` sebagai ${email}` : ""}. Data siap disinkronkan dengan Supabase.`
    : "Masuk memakai email yang sudah terdaftar sebagai anggota proyek.");
}

function friendlySupabaseMessage(error) {
  const text = String(error?.message || error || "");
  if (text.includes("over_email_send_rate_limit")) {
    return "Supabase membatasi pengiriman email. Tunggu sekitar 46 detik, lalu kirim ulang kode/login.";
  }
  if (text.includes("invalid") || text.includes("expired")) {
    return "Kode/link tidak valid atau sudah kedaluwarsa. Kirim ulang kode login dari aplikasi.";
  }
  return text;
}

function renderDashboard() {
  if (state.project.deadline === LEGACY_REPORT_DEADLINE) state.project.deadline = REPORT_DEADLINE;
  const income = state.transactions.filter((item) => item.type === "in").reduce((sum, item) => sum + Number(item.amount), 0);
  const spent = state.transactions.filter((item) => item.type === "out").reduce((sum, item) => sum + Number(item.amount), 0);
  const done = state.tasks.filter((task) => task.status === "Selesai").length;
  const progress = state.tasks.length ? Math.round((done / state.tasks.length) * 100) : 0;

  byId("approvedBudget").textContent = rupiah(state.project.approvedYear1);
  byId("spentBudget").textContent = rupiah(spent);
  byId("cashBalance").textContent = rupiah(income - spent);
  byId("spentPercent").textContent = `${income ? Math.round((spent / income) * 100) : 0}% dari dana masuk`;
  byId("taskProgress").textContent = `${progress}%`;
  byId("taskSummary").textContent = `${done} dari ${state.tasks.length} selesai`;

  const deadlineInput = byId("deadlineInput");
  deadlineInput.value = state.project.deadline;
  const today = new Date();
  const deadline = new Date(`${state.project.deadline}T23:59:59`);
  const remaining = Math.ceil((deadline - today) / 86400000);
  byId("deadlineText").textContent = remaining >= 0 ? `${remaining} hari lagi` : `Lewat ${Math.abs(remaining)} hari`;

  const upcoming = [...state.tasks]
    .filter((task) => task.status !== "Selesai")
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .slice(0, 3);
  byId("nextTaskCount").textContent = `${upcoming.length} item`;
  byId("nextTasks").innerHTML = upcoming.map(taskCard).join("") || emptyText("Belum ada tugas aktif.");
}

function renderFlow() {
  byId("flowDiagram").innerHTML = state.phases.map((phase, index) => `
    <article class="flow-step">
      <small>${String(index + 1).padStart(2, "0")}</small>
      <strong>${phase.name}</strong>
      <span>${phase.note}</span>
      <small>${phase.months}</small>
    </article>
  `).join("");
}

function renderBudgetChart() {
  const canvas = byId("budgetChart");
  const ctx = canvas.getContext("2d");
  const total = state.budgetPlan.reduce((sum, item) => sum + item.amount, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let current = -Math.PI / 2;
  state.budgetPlan.forEach((item, index) => {
    const slice = (item.amount / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(140, 140);
    ctx.arc(140, 140, 104, current, current + slice);
    ctx.closePath();
    ctx.fillStyle = colors[index % colors.length];
    ctx.fill();
    current += slice;
  });

  ctx.beginPath();
  ctx.arc(140, 140, 60, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.fillStyle = "#18212a";
  ctx.font = "700 20px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Tahun 1", 140, 134);
  ctx.font = "700 14px Inter, sans-serif";
  ctx.fillText("Rp139,4 jt", 140, 158);

  byId("budgetLegend").innerHTML = state.budgetPlan.map((item, index) => `
    <div class="legend-item">
      <span><i class="swatch" style="background:${colors[index % colors.length]}"></i>${item.category}</span>
      <strong>${rupiah(item.amount)}</strong>
    </div>
  `).join("");
}

function renderTasks() {
  const query = byId("taskSearch").value.trim().toLowerCase();
  const filter = byId("taskStatusFilter").value;
  const tasks = state.tasks.filter((task) => {
    const matchesFilter = filter === "all" || task.status === filter;
    const haystack = `${task.title} ${task.phase} ${task.owner}`.toLowerCase();
    return matchesFilter && haystack.includes(query);
  });

  byId("taskTable").innerHTML = tasks.map((task) => `
    <tr>
      <td><strong>${escapeHtml(task.title)}</strong></td>
      <td>${escapeHtml(task.phase)}</td>
      <td>${escapeHtml(task.owner)}</td>
      <td>${formatDate(task.deadline)}</td>
      <td><span class="status-pill ${statusClass(task.status)}">${task.status}</span></td>
      <td>
        <button class="text-button" data-toggle-task="${task.id}">${task.status === "Selesai" ? "Buka" : "Selesai"}</button>
        <button class="text-button" data-delete-task="${task.id}">Hapus</button>
      </td>
    </tr>
  `).join("") || `<tr><td colspan="6">${emptyText("Tidak ada tugas sesuai filter.")}</td></tr>`;
}

function taskCard(task) {
  return `
    <article class="task-card">
      <span class="status-pill ${statusClass(task.status)}">${task.status}</span>
      <strong>${escapeHtml(task.title)}</strong>
      <span>${escapeHtml(task.owner)}</span>
      <small>${task.phase} - ${formatDate(task.deadline)}</small>
    </article>
  `;
}

function renderTimeline() {
  const year = byId("timelineYear").value;
  const rows = state.timeline[year] || [];
  const months = Array.from({ length: 12 }, (_, index) => index + 1);
  byId("timelineGrid").innerHTML = `
    <div class="timeline-head">
      <div class="activity-name">Kegiatan</div>
      ${months.map((month) => `<div class="month-cell">${month}</div>`).join("")}
    </div>
    ${rows.map((row) => `
      <div class="timeline-row">
        <div class="activity-name">${escapeHtml(row.name)}</div>
        ${months.map((month) => `<div class="timeline-cell ${row.months.includes(month) ? "active" : ""}"></div>`).join("")}
      </div>
    `).join("")}
  `;
}

function renderFinance() {
  const totalPlan = state.budgetPlan.reduce((sum, item) => sum + item.amount, 0);
  const totalOut = state.transactions.filter((item) => item.type === "out").reduce((sum, item) => sum + Number(item.amount), 0);
  const pendingRequests = state.fundRequests.filter((request) => request.status === "Menunggu Persetujuan").length;
  byId("planTotal").textContent = rupiah(totalPlan);
  byId("transactionTotal").textContent = rupiah(totalOut);
  byId("fundRequestTotal").textContent = `${pendingRequests} menunggu`;

  byId("budgetRows").innerHTML = state.budgetPlan.map((item, index) => {
    const spent = state.transactions
      .filter((tx) => tx.type === "out" && tx.category === item.category)
      .reduce((sum, tx) => sum + Number(tx.amount), 0);
    const percent = Math.min(100, Math.round((spent / item.amount) * 100));
    return `
      <div class="budget-row">
        <div>
          <strong><i class="swatch" style="background:${colors[index % colors.length]}"></i>${item.category}</strong>
          <div class="progress-bar"><span style="width:${percent}%"></span></div>
        </div>
        <div>
          <strong>${rupiah(spent)}</strong>
          <small>dari ${rupiah(item.amount)}</small>
        </div>
      </div>
    `;
  }).join("");

  byId("transactionList").innerHTML = [...state.transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((tx) => `
      <article class="transaction-item">
        <div>
          <strong>${escapeHtml(tx.description)}</strong>
          <div>${formatDate(tx.date)} - ${escapeHtml(tx.category)} - ${tx.type === "in" ? "masuk" : "keluar"}</div>
        </div>
        <strong>${tx.type === "in" ? "+" : "-"}${rupiah(tx.amount)}</strong>
      </article>
    `).join("");

  byId("fundRequestList").innerHTML = state.fundRequests.map((request) => `
    <article class="fund-request-item">
      <div>
        <span class="status-pill ${request.status === "Disetujui" ? "done" : request.status === "Ditolak" ? "blocked" : "todo"}">${escapeHtml(request.status)}</span>
        <h3>${escapeHtml(request.purpose)}</h3>
        <p>${formatDate(request.date)} - ${escapeHtml(request.requestedBy)} - ${escapeHtml(request.category)}</p>
        ${request.thirdParty ? `<p><strong>Pihak ketiga:</strong> ${escapeHtml(request.thirdParty)}</p>` : ""}
      </div>
      <div class="fund-request-actions">
        <strong>${rupiah(request.amount)}</strong>
        ${request.status === "Menunggu Persetujuan" ? `
          <button class="primary-button" data-approve-request="${request.id}">Setujui</button>
          <button class="secondary-button" data-reject-request="${request.id}">Tolak</button>
        ` : ""}
      </div>
    </article>
  `).join("") || emptyText("Belum ada pengajuan dana.");
}

function renderTeam() {
  byId("teamGrid").innerHTML = state.team.map((member) => `
    <article class="team-card">
      <h3>${escapeHtml(member.name)}</h3>
      <p><strong>${escapeHtml(member.role)}</strong><br>${escapeHtml(member.unit)}</p>
      ${member.email ? `<p><strong>Email:</strong> ${escapeHtml(member.email)}</p>` : ""}
      <ul>${member.focus.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function renderAccess() {
  byId("accessGrid").innerHTML = state.access.map((account) => `
    <article class="access-card">
      <div>
        <h3>${escapeHtml(account.name)}</h3>
        <p>${escapeHtml(account.email)}</p>
      </div>
      <span class="status-pill">${escapeHtml(account.label)}</span>
      <p><strong>Role sistem:</strong> ${escapeHtml(account.role)}</p>
      <ul>${account.permissions.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function renderOutputs() {
  byId("outputGrid").innerHTML = state.outputs.map((item) => `
    <article class="output-card">
      <h3>${escapeHtml(item.name)}</h3>
      <p><strong>Target:</strong> ${escapeHtml(item.target)}</p>
      <p>${escapeHtml(item.note)}</p>
      <div class="progress-bar"><span style="width:${item.progress}%"></span></div>
    </article>
  `).join("");
}

function renderTransactionCategories() {
  const select = document.querySelector("#transactionForm [name='category']");
  const requestSelect = document.querySelector("#fundRequestForm [name='category']");
  const options = ["Dana Masuk", ...state.budgetPlan.map((item) => item.category)];
  select.innerHTML = options.map((item) => `<option>${item}</option>`).join("");
  requestSelect.innerHTML = state.budgetPlan.map((item) => `<option>${item.category}</option>`).join("");
}

function emptyText(message) {
  return `<p class="empty-text">${message}</p>`;
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(`${dateString}T00:00:00`));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function downloadJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "data-bima-stemadaptif.json";
  anchor.click();
  URL.revokeObjectURL(url);
}

async function syncFromSupabase(message = "Data Supabase berhasil disinkronkan.") {
  try {
    state = normalizeState(await window.BimaSupabase.syncToState(state));
    renderAll();
    renderSupabaseStatus(message);
  } catch (error) {
    renderSupabaseStatus(`Gagal sinkron: ${error.message}`);
  }
}

async function runRemoteOrLocal(remoteAction, localAction) {
  if (window.BimaSupabase?.isLoggedIn() && window.BimaSupabase.projectId()) {
    try {
      await remoteAction();
      await syncFromSupabase();
      return;
    } catch (error) {
      renderSupabaseStatus(`Gagal mengirim ke Supabase: ${error.message}. Data tetap disimpan lokal.`);
    }
  }
  localAction();
  renderAll();
}

function setupEvents() {
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
      document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
      link.classList.add("active");
      byId(link.dataset.view).classList.add("active");
    });
  });

  byId("deadlineInput").addEventListener("change", (event) => {
    state.project.deadline = event.target.value;
    renderAll();
  });

  byId("timelineYear").addEventListener("change", renderTimeline);
  byId("taskSearch").addEventListener("input", renderTasks);
  byId("taskStatusFilter").addEventListener("change", renderTasks);
  byId("addTaskBtn").addEventListener("click", () => byId("taskDialog").showModal());
  byId("addTransactionBtn").addEventListener("click", () => {
    byId("transactionForm").date.value = new Date().toISOString().slice(0, 10);
    byId("transactionDialog").showModal();
  });
  byId("addFundRequestBtn").addEventListener("click", () => {
    byId("fundRequestForm").date.value = new Date().toISOString().slice(0, 10);
    byId("fundRequestDialog").showModal();
  });

  document.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });

  byId("loginForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try {
      await window.BimaSupabase.sendMagicLink(data.get("email"));
      const otpEmailInput = document.querySelector("#otpForm [name='email']");
      otpEmailInput.value = data.get("email");
      renderSupabaseStatus("Email login sudah dikirim. Buka email, lalu klik link atau salin kode OTP 8 digit ke form di bawah.");
    } catch (error) {
      renderSupabaseStatus(`Gagal kirim link/kode: ${friendlySupabaseMessage(error)}`);
    }
  });

  byId("otpForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try {
      await window.BimaSupabase.verifyEmailOtp(data.get("email"), data.get("token"));
      await window.BimaSupabase.getUser();
      await syncFromSupabase("Login berhasil memakai kode OTP. Data Supabase sudah disinkronkan.");
    } catch (error) {
      renderSupabaseStatus(`Gagal verifikasi kode: ${friendlySupabaseMessage(error)}`);
    }
  });

  byId("syncSupabaseBtn").addEventListener("click", () => syncFromSupabase());
  byId("logoutSupabaseBtn").addEventListener("click", () => {
    window.BimaSupabase.logout();
    renderSupabaseStatus("Sudah keluar dari Supabase.");
  });

  byId("taskForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const task = {
      id: crypto.randomUUID(),
      title: data.get("title"),
      phase: data.get("phase"),
      owner: data.get("owner"),
      deadline: data.get("deadline"),
      status: data.get("status")
    };
    event.currentTarget.reset();
    byId("taskDialog").close();
    await runRemoteOrLocal(
      () => window.BimaSupabase.createTask(task),
      () => state.tasks.push(task)
    );
  });

  byId("transactionForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const transaction = {
      id: crypto.randomUUID(),
      type: data.get("type"),
      date: data.get("date"),
      description: data.get("description"),
      category: data.get("category"),
      amount: Number(data.get("amount"))
    };
    event.currentTarget.reset();
    byId("transactionDialog").close();
    await runRemoteOrLocal(
      () => window.BimaSupabase.createTransaction(transaction),
      () => state.transactions.push(transaction)
    );
  });

  byId("fundRequestForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fundRequest = {
      id: crypto.randomUUID(),
      requestedBy: data.get("requestedBy"),
      date: data.get("date"),
      purpose: data.get("purpose"),
      category: data.get("category"),
      thirdParty: data.get("thirdParty"),
      amount: Number(data.get("amount")),
      status: "Menunggu Persetujuan"
    };
    event.currentTarget.reset();
    byId("fundRequestDialog").close();
    await runRemoteOrLocal(
      () => window.BimaSupabase.createFundRequest(fundRequest),
      () => state.fundRequests.push(fundRequest)
    );
  });

  byId("taskTable").addEventListener("click", (event) => {
    const toggleId = event.target.dataset.toggleTask;
    const deleteId = event.target.dataset.deleteTask;
    if (toggleId) {
      const task = state.tasks.find((item) => item.id === toggleId);
      task.status = task.status === "Selesai" ? "Berjalan" : "Selesai";
      renderAll();
    }
    if (deleteId) {
      state.tasks = state.tasks.filter((item) => item.id !== deleteId);
      renderAll();
    }
  });

  byId("fundRequestList").addEventListener("click", async (event) => {
    const approveId = event.target.dataset.approveRequest;
    const rejectId = event.target.dataset.rejectRequest;
    if (approveId) {
      const request = state.fundRequests.find((item) => item.id === approveId);
      const transaction = {
        id: crypto.randomUUID(),
        type: "out",
        date: request.date,
        description: `Pengajuan disetujui: ${request.purpose}`,
        category: request.category,
        amount: Number(request.amount)
      };
      await runRemoteOrLocal(
        async () => {
          await window.BimaSupabase.updateFundRequestStatus(request, "approved");
          await window.BimaSupabase.createTransaction(transaction);
        },
        () => {
          request.status = "Disetujui";
          state.transactions.push(transaction);
        }
      );
    }
    if (rejectId) {
      const request = state.fundRequests.find((item) => item.id === rejectId);
      await runRemoteOrLocal(
        () => window.BimaSupabase.updateFundRequestStatus(request, "rejected"),
        () => {
          request.status = "Ditolak";
        }
      );
    }
  });

  byId("exportData").addEventListener("click", downloadJson);
  byId("importData").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const imported = JSON.parse(await file.text());
    state = { ...structuredClone(seedState), ...imported };
    renderAll();
  });

  byId("installPwaBtn").addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    byId("installPwaBtn").disabled = true;
  });
}

async function setupPwa() {
  if ("serviceWorker" in navigator) {
    try {
      const registration = await navigator.serviceWorker.register("sw.js");
      byId("swStatus").textContent = `Aktif. Cache offline siap: ${registration.scope}`;
    } catch (error) {
      byId("swStatus").textContent = "Belum aktif. Buka melalui server lokal atau https agar service worker berjalan.";
    }
  } else {
    byId("swStatus").textContent = "Browser ini belum mendukung service worker.";
  }

  try {
    const manifest = await fetch("manifest.webmanifest").then((response) => response.json());
    byId("manifestStatus").textContent = `${manifest.name} siap dengan tema ${manifest.theme_color}.`;
  } catch {
    byId("manifestStatus").textContent = "Manifest belum bisa dibaca.";
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    byId("installPwaBtn").disabled = false;
  });
}

setupEvents();
renderAll();
setupPwa();

(async function bootSupabase() {
  if (!window.BimaSupabase) return;
  const receivedLogin = window.BimaSupabase.parseHashSession();
  if (window.BimaSupabase.isLoggedIn()) {
    await window.BimaSupabase.getUser();
    await syncFromSupabase(receivedLogin ? "Login berhasil. Data Supabase sudah disinkronkan." : "Data Supabase sudah disinkronkan.");
  } else {
    renderSupabaseStatus();
  }
})();
