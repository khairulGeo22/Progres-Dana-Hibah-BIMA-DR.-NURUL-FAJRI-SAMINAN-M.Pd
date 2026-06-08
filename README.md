# BIMA STEM-Adaptif Aceh

Aplikasi manajemen penelitian hibah BIMA untuk proyek "Model Pembelajaran Fisika STEM-Adaptif Berbasis Potensi Alam dan Kearifan Lokal untuk Literasi Kebencanaan Siswa SMP Kawasan Rawan Bencana Hidrometeorologi Aceh".

## Isi versi ini

- Dashboard progres penelitian.
- Hitung mundur akhir pelaporan.
- Diagram alur ADDIE.
- Ringkasan dana, realisasi keluar, dan sisa kas.
- Timeline tahun 1 dan tahun 2.
- Daftar tugas tim.
- Rencana anggaran dan transaksi.
- Daftar tim, akun awal, role, dan izin akses.
- PWA: manifest, service worker, dan ikon aplikasi.

## Akun awal

| Nama | Email | Role awal |
| --- | --- | --- |
| Dr. Nurul Fajri Saminan, M.Pd | nurul.fajri@serambimekkah.ac.id | project_owner |
| Muhammad Khairul, S.Pd., M.Pd | aroelcendekia@gmail.com | member |

## Cara menjalankan lokal

Versi ini bisa dibuka langsung dari `index.html`.

Untuk PWA dan mode offline yang lebih benar, jalankan server lokal:

```bash
npx serve .
```

Lalu buka alamat yang ditampilkan, biasanya `http://localhost:3000`.

## Rencana naik ke multi-user

Versi lokal memakai `localStorage`, jadi data masih tersimpan di perangkat masing-masing. Agar data Bu Nurul, Khairul, dan anggota lain sinkron bersama, gunakan:

- Supabase Auth untuk login email.
- Supabase PostgreSQL untuk database.
- Row Level Security untuk role dan izin akses.
- Storage untuk bukti transaksi dan dokumen luaran.
- Vercel atau Netlify untuk hosting.

Lihat folder `docs` dan `database` untuk rancangan awal.
