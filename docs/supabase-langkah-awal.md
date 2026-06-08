# Langkah Awal Supabase

Panduan ini mengikuti posisi layar saat membuat project baru Supabase.

## 1. Create a new project

Di layar **New Project**:

1. **Organization**
   Pilih organisasi yang sudah dibuat: `BIMA STEM-Adaptif Aceh`.

2. **GitHub optional**
   Jika repository sudah siap, klik **Choose GitHub repository** dan pilih repo aplikasi.
   Jika belum yakin, boleh dilewati dulu. Database tetap bisa dibuat lewat SQL Editor.

3. **Project name**
   Boleh pakai: `Progres Dana Hibah BIMA`.

4. **Database password**
   Buat password kuat.
   Simpan di password manager atau catatan aman.
   Jangan masukkan password ini ke Git.

5. **Region**
   Pilih region Asia yang paling dekat dengan pengguna.
   Untuk Aceh/Indonesia, pilih Asia-Pacific terdekat yang tersedia, biasanya Singapore.

6. **Security**
   Rekomendasi:
   - `Enable Data API`: aktif.
   - `Automatically expose new tables`: matikan jika tersedia, agar akses tabel dikontrol manual.
   - `Enable automatic RLS`: aktif jika tersedia.

7. Klik **Create new project**.

Tunggu sampai status project aktif.

## 2. Jalankan SQL database

Setelah project aktif:

1. Buka menu **SQL Editor**.
2. Klik **New query**.
3. Buka file `supabase/migrations/202606080001_initial_bima_schema.sql`.
4. Salin seluruh isi file.
5. Tempel ke SQL Editor.
6. Klik **Run**.

Jika berhasil, tabel utama akan muncul:

- `projects`
- `project_members`
- `budget_categories`
- `tasks`
- `fund_requests`
- `transactions`
- `audit_logs`

## 3. Aktifkan login email

Masuk ke:

**Authentication > Providers**

Aktifkan:

- Email provider.
- Magic link atau email OTP jika ingin login tanpa password.

Untuk tahap awal, email yang perlu dibuat:

- `nurul.fajri@serambimekkah.ac.id`
- `aroelcendekia@gmail.com`

## 4. Tambahkan URL aplikasi

Masuk ke:

**Authentication > URL Configuration**

Isi:

- Site URL: alamat Vercel/Netlify nanti.
- Redirect URLs:
  - `http://localhost:3000`
  - alamat deploy produksi.

## 5. Ambil API key untuk aplikasi

Masuk ke:

**Project Settings > API**

Ambil:

- Project URL
- anon public key

Masukkan ke `.env.local`:

```bash
SUPABASE_URL=isi_project_url
SUPABASE_ANON_KEY=isi_anon_public_key
```

Jangan memakai service role key di browser.

## 6. Update dari Git

Untuk update kode aplikasi:

1. Edit file di Codex.
2. Commit ke Git.
3. Push ke GitHub.
4. Vercel/Netlify mengambil update aplikasi.

Untuk update database:

1. Tambahkan file baru di `supabase/migrations`.
2. Commit dan push.
3. Jika Supabase GitHub integration aktif untuk migration, Supabase akan menerapkan migration.
4. Jika belum aktif, jalankan SQL migration lewat SQL Editor.

## 7. Prinsip keamanan

- Semua user harus login.
- Tabel memakai Row Level Security.
- Ketua tim bisa menyetujui dana.
- Anggota bisa mengajukan dana.
- Dana keluar hanya tercatat setelah pengajuan disetujui.
- Service role key tidak boleh masuk aplikasi frontend.
