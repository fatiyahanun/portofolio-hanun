# Portfolio — Fatiya Hanun Fadhila

Situs statis (HTML, CSS, JS). Tanpa build, tanpa `npm install`. Palet Rose Quartz (#F7CAC9) + Serenity (#92A8D1) di atas putih, dengan animasi (editor mengetik, screenshot auto-scroll, reveal saat scroll, count-up).

## Struktur

```
index.html     kerangka halaman (hero, angka, section)
styles.css     tampilan (warna di :root paling atas)
main.js        ISI KONTEN: link kontak, daftar proyek, pengalaman, skill
assets/
  (CV PDF, opsional, lihat poin 1)
  favicon.svg
  work/        screenshot proyek (desktop NAMA.jpg, mobile NAMA-mobile.jpg)
```

## Yang bisa kamu ubah

1. **Link**: LinkedIn, IEEE, dan GitHub sudah terisi di `LINKS` (`main.js`).
   **CV**: sengaja belum di-upload ke repo publik (CV asli memuat nomor HP). Simpan CV versi tanpa nomor HP di `assets/`, lalu isi `cv: "assets/NAMA-FILE.pdf"` di `LINKS`; tombol Download CV akan muncul otomatis.
2. **Proyek, pengalaman, skill**: edit array `PROJECTS`, `TIMELINE`, `SKILLS` di `main.js`.
3. **Screenshot**: diambil otomatis dengan Playwright dari situs live full page (desktop lebar 1440, maks 3600 px; mobile 390 @2x, maks 2600 px) supaya bisa auto-scroll di frame.
   Fastconsult di-capture dari project lokal `fci-web` (`react-router dev`), karena domain `fastconsult.id` belum bisa diakses.

## Coba di lokal

```bash
npx serve .
# atau
python -m http.server 8000
```

## Deploy

Live di GitHub Pages: https://fatiyahanun.github.io/portofolio-hanun/


Upload seluruh isi folder ini ke hosting statis (GitHub Pages, Netlify, Vercel, Cloudflare Pages). Tanpa build command; publish directory = folder ini.
