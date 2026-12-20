# Portfolio — Alfatha Huga Anaku

Website portofolio statis (HTML + CSS + JavaScript biasa, tanpa framework).

## Struktur folder

```
portfolio/
├── index.html        ← semua isi halaman (teks, project, pengalaman)
├── css/style.css     ← semua styling (warna & font ada di bagian :root paling atas)
├── js/main.js        ← link LinkedIn/Resume + animasi
└── assets/
    ├── img/          ← foto & gambar project (.webp)
    └── icons/        ← ikon & logo (.svg)
```

## Menjalankan di komputer (lokal)

Butuh Node.js (sudah terpasang). Buka terminal di folder ini, lalu:

```powershell
npm run dev
```

Buka http://localhost:3000 di browser. Tekan `Ctrl + C` di terminal untuk berhenti.

## Yang perlu kamu isi sendiri

1. **Link pribadi**: buka `js/main.js` dan ganti `LINKS` (LinkedIn, Resume).
   Untuk resume PDF: taruh file di `assets/resume.pdf`, lalu isi `resume: "/assets/resume.pdf"`.
2. **Link tiap project**: di `index.html`, cari `href="#"` pada tombol *See Details*, *Visit Website*,
   dan kartu project, lalu ganti dengan URL aslinya.
3. **Gambar project**: semua kartu masih memakai gambar yang sama (`assets/img/project.webp`), sama seperti di desain.
   Ganti dengan screenshot masing-masing project (format .webp/.jpg/.png, rasio sekitar 16:9).
4. **Deskripsi**: teks yang tadinya lorem ipsum sudah diisi contoh. Cek lagi dan sesuaikan dengan kenyataannya.

## Publish ke Vercel (lewat GitHub)

1. Buat repo baru (kosong) di https://github.com/new, misalnya `portfolio`.
2. Di terminal folder ini:
   ```powershell
   git add .
   git commit -m "Initial portfolio"
   git remote add origin https://github.com/USERNAME/portfolio.git
   git push -u origin main
   ```
3. Masuk ke https://vercel.com dengan akun GitHub → **Add New… → Project** → pilih repo `portfolio` → **Deploy**.
   Tidak perlu mengubah setting apa pun (Framework Preset: *Other*).
4. Selesai. Setiap kali kamu `git push`, Vercel otomatis memperbarui website-nya.
