# Environment dan Git

## Yang perlu dipasang

1. Git
   Untuk menyimpan riwayat perubahan kode.

2. Node.js LTS
   Untuk menjalankan aplikasi web modern.

3. Akun Supabase
   Untuk database, login, role, realtime, dan upload bukti.

4. Akun Vercel atau Netlify
   Untuk hosting aplikasi.

5. Editor kode
   Visual Studio Code direkomendasikan.

## File yang masuk Git

Masukkan:

- `index.html`
- `styles.css`
- `app.js`
- `manifest.webmanifest`
- `sw.js`
- `icon.svg`
- `icon-192.png`
- `icon-512.png`
- `README.md`
- `.env.example`
- `.gitignore`
- `docs/`
- `database/`

Jangan masukkan:

- `.env`
- `.env.local`
- password
- token Supabase rahasia
- bukti transaksi pribadi yang belum disetujui untuk dibagikan

## Langkah Git awal

```bash
git init
git add .
git commit -m "Initial BIMA research dashboard"
```

Kalau sudah ada repository GitHub:

```bash
git remote add origin https://github.com/USERNAME/bima-stemadaptif-app.git
git branch -M main
git push -u origin main
```

## Saat pindah ke Supabase

1. Buat project Supabase.
2. Jalankan SQL di folder `database`.
3. Isi `.env.local` dari nilai Supabase.
4. Deploy ke Vercel/Netlify.
5. Tambahkan email anggota ke tabel `project_members`.
