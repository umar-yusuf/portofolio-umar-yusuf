# Portofolio Pribadi — Umar Yusuf, S.Tr.T.

Website portofolio pribadi modern, responsif (mobile-friendly), dilengkapi **Panel Admin Pribadi** untuk mengubah tampilan & konten secara keseluruhan, dan siap di-deploy ke **Vercel** menggunakan **React + Vite + Tailwind CSS + Lucide React**.

## Struktur Halaman

1. **Hero** — Nama, headline, lokasi, tombol CTA ke Portofolio, WhatsApp, dan Email, serta slot foto profil.
2. **Tentang Saya** — Ringkasan profil profesional dan highlight sertifikasi kompetensi **BNSP Pembuatan Pemrograman Web**.
3. **Pengalaman Kerja (Timeline)** — Diurutkan dari yang terbaru hingga magang.
4. **Portofolio Proyek** — 7 proyek dari CV & Portofolio PDF dengan filter kategori (`Semua`, `Infrastruktur IT`, `Software Development`, `Media & Desain`), placeholder gambar rapi, dan modal detail proyek.
5. **Pendidikan & Organisasi** — Politeknik Negeri Ujung Pandang (D4 TKJ, IPK 3.59/4.00, Judul Skripsi) dan riwayat organisasi kampus.
6. **Keterampilan** — Dipisahkan rapi antara Keterampilan Teknis dan Non-Teknis.
7. **Kontak & Footer** — Lokasi, WhatsApp, Email (dilengkapi tombol salin cepat), tombol **Admin**, dan tombol kembali ke atas.

## Panel Admin Pribadi (`/#admin`)

Klik tombol **Admin** di bagian Footer atau tambahkan `#admin` di akhir URL (contoh: `http://localhost:5173/#admin`).

- **Kata sandi bawaan:** `umar2026` *(dapat diubah di tab **Kontak & Publish**).*
- **Yang dapat diubah:**
  - **Tema & Tampilan:** palet warna aksen (7 pilihan), font Google Fonts (5 pilihan), mode terang/gelap/sistem, gaya sudut kartu (tajam/halus/ekstra bulat), lebar layout, pola latar Hero, serta **urutan & visibilitas setiap seksi**.
  - **Hero & Profil:** identitas, headline, lokasi, deskripsi, foto profil (path `/images/`, URL, atau unggah gambar terkompres), highlight metrik, nomor WhatsApp & email.
  - **Tentang & BNSP:** ringkasan, pilar keahlian, dan sertifikasi BNSP.
  - **Pengalaman Kerja:** tambah, edit, hapus, dan urutkan pengalaman beserta poin pencapaiannya.
  - **Portofolio Proyek:** kelola kategori filter, tambah/edit/hapus/urutkan proyek, unggah atau ganti path screenshot, dan rincian modal.
  - **Pendidikan & Organisasi:** edit data akademik, skripsi, serta daftar organisasi.
  - **Keterampilan:** edit tag Keterampilan Teknis & Non-Teknis.
  - **Kontak & Publish:** edit teks CTA Kontak/Footer, ubah kata sandi lokal, backup/impor JSON, reset ke bawaan, dan **Unduh `portfolioData.js`**.

> **Catatan Penyimpanan (Tanpa Backend/Database):**
> Perubahan yang disimpan di panel admin tersimpan di `localStorage` browser Anda untuk pratinjau & penggunaan pribadi. Untuk membuat perubahan tampil permanen bagi semua pengunjung di Vercel, klik **Unduh portfolioData.js** di tab **Kontak & Publish**, ganti file `src/data/portfolioData.js` di repositori Anda, lalu push ke GitHub agar Vercel melakukan deploy ulang otomatis.

## Mengganti Gambar & Screenshot Asli

Letakkan file gambar Anda ke dalam folder `public/images/` sesuai daftar di [public/images/README.md](public/images/README.md), atau unggah langsung melalui Panel Admin.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Untuk build produksi:

```bash
npm run build
npm run preview
```

## Deploy ke Vercel

1. Push repositori ini ke GitHub.
2. Buka [Vercel](https://vercel.com), pilih **Add New Project**, lalu impor repositori GitHub Anda.
3. Vercel otomatis mendeteksi preset **Vite** (`npm run build`, output folder `dist`).
4. Klik **Deploy**. File `vercel.json` sudah disertakan untuk routing SPA.
