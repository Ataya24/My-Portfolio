# My Portfolio

Website portofolio pribadi Ataya Nafis Rizqulah yang dibangun dengan Next.js (App Router), React, TypeScript, dan Tailwind CSS. Halaman ini menampilkan profil singkat, daftar proyek beserta galeri screenshot, keahlian teknis, riwayat pendidikan, pengalaman, prestasi, serta formulir kontak.

## Fitur

- Pergantian bahasa Indonesia dan Inggris (ID / EN) melalui tombol di header, dengan preferensi tersimpan di `localStorage` dan deteksi bahasa browser saat kunjungan pertama.
- Header sticky dengan sliding indicator bar dan scroll spy untuk 8 section (`Home`, `Tentang Saya`, `Projects`, `Skills`, `Pendidikan`, `Pengalaman`, `Prestasi`, `Kontak`), serta menu drawer untuk layar mobile.
- Modal detail proyek berisi galeri screenshot dengan navigasi tombol maupun keyboard (`ArrowLeft`, `ArrowRight`, `Escape`).
- Lightbox untuk melihat gambar prestasi dalam ukuran penuh.
- Tombol unduh CV yang mengarah ke `public/CV.pdf`.
- Formulir kontak berbasis EmailJS dengan validasi input dan status pengiriman.

## Teknologi

- Next.js 16 (App Router, Turbopack)
- React 19 dan TypeScript 5
- Tailwind CSS v4
- `@emailjs/browser`
- Tipografi Google Fonts: `Poppins` (heading) dan `Inter` (body)

## Menjalankan Proyek

Pastikan Node.js sudah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

Perintah lainnya:

```bash
npm run build   # Build versi produksi
npm run start   # Menjalankan hasil build produksi
npm run lint    # Menjalankan pemeriksaan ESLint
```

## Struktur Utama

```text
public/
  CV.pdf                     # Berkas CV yang diunduh dari tombol Download CV
  Me_.webp                   # Foto profil
  *.jpeg / *.webp            # Aset screenshot proyek dan prestasi
src/
  app/
    globals.css              # Token warna dan konfigurasi Tailwind v4
    layout.tsx               # Root layout, font (Inter & Poppins), LocaleProvider
    page.tsx                 # Halaman utama seluruh section portofolio
  components/
    LanguageSwitcher.tsx     # Tombol ganti bahasa ID / EN
    Navbar.tsx               # Header navigasi desktop & mobile + sliding indicator
    ProjectModal.tsx         # Modal detail dan galeri screenshot proyek
    Section.tsx              # Pembungkus standar tiap section
    SkillPill.tsx            # Kartu item skill beserta level
    Timeline.tsx             # Komponen timeline vertikal untuk pengalaman
  data/
    portfolio.ts             # Data konten utama (Bahasa Indonesia) dan daftar aset
    portfolio.en.ts          # Lapisan konten Bahasa Inggris
  lib/
    i18n.ts                  # Kamus label UI untuk ID dan EN
    locale-context.tsx       # Context bahasa dan sinkronisasi screenshot proyek
    sections.ts              # Daftar ID section untuk navigasi dan scroll spy
    useActiveSection.ts      # Hook deteksi section aktif saat scroll
```

## Mengubah Konten dan Aset

- Edit profil, proyek, daftar skill, pendidikan, pengalaman, dan prestasi bahasa Indonesia di `src/data/portfolio.ts`.
- Edit terjemahan bahasa Inggris di `src/data/portfolio.en.ts`. Daftar `screenshots` proyek otomatis diambil dari `src/data/portfolio.ts` berdasarkan `id` proyek.
- Edit teks label antarmuka (navigasi, tombol, pesan form) di `src/lib/i18n.ts`.
- Simpan berkas CV terbaru di `public/CV.pdf` dan aset gambar proyek di dalam folder `public/`.

## Konfigurasi EmailJS

Buat berkas `.env.local` di root proyek dan isi variabel berikut:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Parameter yang dikirim ke template EmailJS:

- `from_name`
- `from_email`
- `subject`
- `message`
- `to_email`
