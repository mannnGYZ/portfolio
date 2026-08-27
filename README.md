# INDRA — Portfolio ("Explore My World")

Portfolio personal premium bertema **monochrome editorial + cinematic motion**,
dibangun dengan **Vite + React + Tailwind CSS + GSAP (ScrollTrigger) + Lenis**.

## Menjalankan proyek

```bash
npm install
npm run dev       # development server
npm run build     # build produksi ke /dist
npm run preview   # preview hasil build
```

## Struktur

```
src/
  sections/
    Home.jsx       Hero fullscreen — headline kinetic "EXPLORE MY WORLD" + foto utama
    About.jsx       Cerita, angka besar, philosophy quote, skill list, marquee
    Work.jsx        Selected work — horizontal scroll pinned gallery
    Skills.jsx      Typography eksperimental + marquee rows + progress bars
    Process.jsx     DISCOVER → EXPLORE → DESIGN → BUILD → LAUNCH, progress line
    Contact.jsx     Layar kontak dramatis
  components/
    Loader.jsx      Loading screen cinematic (progress 0–100%)
    Marquee.jsx      Marquee horizontal reusable
  hooks/
    useMouseParallax.js   Parallax mouse subtle (desktop only)
  lib/
    lenis.js         Setup Lenis smooth-scroll + sinkronisasi GSAP ticker
    transitions.js    Util "rise transition" — pola scene-stacking antar section
```

## Mengganti foto utama (HOME)

Buka `src/sections/Home.jsx`, ubah baris:

```js
const HERO_IMAGE = "/images/hero-placeholder.jpg";
```

Ganti dengan path foto kamu sendiri. Taruh file gambar di folder `public/images/`,
misalnya `public/images/hero.jpg`, lalu ubah menjadi:

```js
const HERO_IMAGE = "/images/hero.jpg";
```

Rasio yang direkomendasikan: potret editorial (mendekati 4:5). Gambar akan otomatis
mendapat crop `object-cover`, efek grayscale, mask reveal, dan parallax scroll —
tidak perlu mengubah animasi apa pun.

Placeholder yang disertakan (`hero-placeholder.jpg` dan `work-0X.jpg`) adalah
tekstur abstrak monokrom buatan sendiri (bukan wajah/karakter AI) — murni sebagai
penanda posisi agar layout mudah dibayangkan sebelum foto asli dipasang.

## Mengganti gambar Selected Work

Buka `src/sections/Work.jsx`, edit array `PROJECTS` di bagian atas file — setiap
objek punya `title`, `category`, `year`, dan `image` (path ke `public/images/...`).

## Catatan animasi

- Semua animasi scroll dikendalikan oleh **GSAP ScrollTrigger**; Lenis hanya
  menghaluskan scroll fisik dan disinkronkan ke GSAP ticker (`src/lib/lenis.js`).
- Transisi "scene stacking" (section berikutnya naik & menutupi 30–50% bagian
  bawah section sebelumnya, section sebelumnya mengecil & meredup) dibuat lewat
  `createRiseTransition()` di `src/lib/transitions.js`, dipakai berulang di
  About, Work, Skills, Process, dan Contact.
- Efek mouse parallax hanya aktif di desktop (`(hover: hover) and (pointer: fine)`)
  dan menghormati `prefers-reduced-motion`.
- Cursor browser dibiarkan default — tidak ada custom cursor / magnetic button.
