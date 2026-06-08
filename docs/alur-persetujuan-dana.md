# Alur Persetujuan Dana

Tujuan utama: dana tidak boleh otomatis terpotong hanya karena anggota mengajukan.

## Status pengajuan

- `draft`: anggota masih menyiapkan.
- `submitted`: sudah diajukan.
- `approved`: disetujui ketua.
- `rejected`: ditolak ketua.
- `paid`: sudah dibayar dan masuk transaksi keluar.
- `settled`: bukti realisasi sudah lengkap.

## Alur kerja

1. Anggota membuat pengajuan dana.
2. Anggota memilih kategori RAB.
3. Anggota mengisi nominal, tujuan, penerima, dan bukti pendukung.
4. Ketua menerima notifikasi.
5. Ketua menyetujui atau menolak.
6. Jika disetujui, bendahara/admin mencatat pembayaran.
7. Saat pembayaran dicatat, saldo dana berkurang.
8. Bukti transaksi diunggah.
9. Audit log mencatat semua perubahan.

## Role yang disarankan

- `project_owner`: Ketua tim. Bisa menyetujui dana dan mengatur anggota.
- `finance_admin`: Mengelola pembayaran dan bukti transaksi.
- `member`: Mengajukan dana dan update tugas.
- `viewer`: Hanya melihat.

## Aturan penting

- Pengaju tidak boleh menyetujui pengajuannya sendiri.
- Transaksi keluar hanya boleh dibuat dari pengajuan yang disetujui.
- Penghapusan data keuangan sebaiknya tidak menghapus permanen, tetapi memakai status `void`.
- Semua perubahan nilai uang harus masuk audit log.
