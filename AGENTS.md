# Role & Objective
Act as a Principal Frontend Engineer and Interactive UI/UX Specialist. Build an editorial, Swiss-grid-inspired personal developer portfolio for **Arga Bayu Ramadhan** using **React + Vite** and **pure semantic Vanilla CSS**, replicating an interactive showcase flow with tactile motion and zero AI-generated design clichés.

# Tech Stack & Strict Constraints
- **Framework:** React (Vite, JSX).
- **Styling:** Pure Semantic Vanilla CSS (`src/index.css` + modular CSS files per section using CSS Custom Properties). **DO NOT install or use Tailwind CSS, Bootstrap, or external UI component libraries.**
- **Smooth Scrolling:** `lenis` (initialized in `App.jsx` with `requestAnimationFrame`, anchor smooth-scroll support, and clean unmount disposal).
- **Icons:** `lucide-react` (consistent `strokeWidth={1.75}`).
- **Typography (Google Fonts in `index.html`):**
  - Display Headings: `'Archivo Black', sans-serif`
  - Body & UI Copy: `'Space Grotesk', sans-serif`
  - Monospace Indices, Eyebrows, Tags & Pill Buttons: `'JetBrains Mono', monospace`

# Strict "Anti-Slop" Aesthetic Guardrails
1. **ZERO Emojis:** Never use emojis in headings, cards, buttons, or comments. Use `lucide-react` icons or two-digit typographic indices (`01`, `02`, `03`).
2. **Tactile Paper-and-Ink Light Palette:** Strictly avoid dark-mode-by-default, neon purple/cyan gradients, or `backdrop-filter` glassmorphism. Use:
   - `--bg-page: #f1f1f1` (warm off-white canvas)
   - `--bg-surface: #ffffff` (crisp card surface)
   - `--bg-subtle: #e8e8e8`
   - `--text-primary: #141414` (deep charcoal ink)
   - `--text-secondary: #555555` (neutral muted gray)
   - `--accent-gold: #c9963b` (warm mustard gold for keyword highlights & active markers)
   - `--accent-whatsapp: #16a34a` (reserved solely for the WhatsApp CTA pill)
   - `--border-hairline: #dfdfdf`
3. **Architectural Motion:** Use smooth cubic-bezier easing (`cubic-bezier(0.16, 1, 0.3, 1)`), subtle hover lifts (`translateY(-2px)`), and directional arrow nudges—no bouncy spring physics or generic glowing shadows.
4. **Grounded Indonesian Copywriting:** Write confident, clear, technical Indonesian copy without filler clichés.

# Complete Section-by-Section Architecture & Interactive Features

1. **Preloader (`src/components/Preloader.jsx`)**
   - Fullscreen `#f1f1f1` splash screen displaying the centered dark square monogram (`A`), a thin horizontal progress bar filling smoothly in `--accent-gold` and `--text-primary`, and monospace status text (`OPENING PORTFOLIO & SYSTEMS...`), fading out smoothly once loaded (~1.1s).

2. **Sticky Scroll-Spy Header (`src/components/Navbar.jsx`)**
   - Clean top bar with:
     - Left: Dark rounded-square monogram (`A`) + stacked `ARGA. / DEVELOPER`.
     - Center: Horizontal navigation links (`Tentang`, `Keahlian`, `Karya Pilihan`, `Pengalaman`, `Layanan`, `Bahasa`) with an active gold underline/dot indicator driven by `IntersectionObserver` scroll-spy, plus a responsive mobile drawer menu below `960px`.
     - Right: Compact black pill CTA `Hubungi ↗`.

3. **Hero Section with Interactive Circular Spotlight Photo Reveal (`src/components/Hero.jsx`)**
   - Subtle giant background watermark text (`PORTFOLIO`) in ultra-light gray behind the layout.
   - Asymmetric 2-column split (`1.25fr 0.75fr`):
     - **Left:** Monospace eyebrow (`ARGA BAYU RAMADHAN`), bold `Archivo Black` headline (`Welcome to my` in black + `portfolio.` in `--accent-gold`), concise 2-sentence summary of web, database, and system development, and two pill buttons (`LIHAT KARYA SAYA ↓` solid black, `HUBUNGI SEKARANG ↗` white with hairline border).
     - **Right (Signature Interactive Feature):** Framed white portrait card (`padding: 14px`, `border-radius: 28px`, subtle shadow) with `/profile.jpeg` as its base image (`object-fit: cover`, `object-position: center 20%`, `aspect-ratio: 4/5`) and `/spiderman.jpg` as a reveal layer above it. Use CSS `clip-path: circle()` to reveal a 115px spotlight centered on the current pointer position. Update `--x` and `--y` on pointer movement without position lag; smoothly open and close the circle with `0.28s cubic-bezier(0.16, 1, 0.3, 1)`. Support pointer and touch input, provide clean fallbacks if either image fails, and show only a rounded `Sentuh foto` pill below the frame.
   - Bottom hero metadata strip: location (`Bandar Lampung, Indonesia`) on the left, `EKSPLORASI TEKNOLOGI MODERN` on the right.

4. **Section `01 — TENTANG SAYA` (`src/components/About.jsx`)**
   - Eyebrow `01 — TENTANG SAYA` with gold accent line + headline `Di Balik Kode & Visi Kreatif.` (`&` in gold).
   - Editorial pull-quote block with a thick left vertical accent bar (`--accent-gold`), followed by two concise narrative paragraphs.
   - 3-column horizontal metadata strip (`AREA FOKUS`, `PENDIDIKAN`, `DOMISILI`) and a secondary pill button `LIHAT RIWAYAT PENGALAMAN 03 ↓`.

5. **Section `02 — KEAHLIAN` (`src/components/Skills.jsx`)**
   - Split header (`Alat & Teknologi.` on the left, short summary on the right).
   - **Interactive Category Filter Pills:** `Semua Teknologi`, `Frontend & UI`, `Backend & Data`, `Tools & Environment` (active pill uses solid `#141414` background).
   - **3-Column Numbered Skill Cards (`skills-grid`):** Clean white cards (`border-radius: 20px`, hairline border) showing monospace index (`01`–`09`), uppercase category badge, bold title, 2-line practical description, and bottom proficiency badge with a small colored status dot (`Tingkat Lanjut` / `Mahir`).
   - Populate with: `React & Next.js`, `JavaScript (ES6+) & TypeScript`, `HTML5 & Modern CSS`, `Node.js & Express`, `Prisma ORM & Supabase`, `MariaDB & SQLite`, `Git & GitHub`, `Linux (Fedora) & CLI`, `DBeaver & System Design`.

6. **Section `03 — KARYA PILIHAN` (`src/components/Projects.jsx`)**
   - Split header (`Koleksi Proyek Saya.` + instruction note on the right).
   - **3D Perspective Center-Focus Carousel:**
     - Displays the active project card prominently in the center (`scale(1)`, full opacity, elevated shadow) flanked by the previous and next cards slightly scaled down (`scale(0.88)`), tilted subtly with CSS 3D perspective (`rotateY`), and dimmed (`opacity: 0.6`).
     - Supports clicking left/right circular arrow buttons (`circular-carousel-arrow`), clicking side cards to center them, and touch/mouse horizontal drag.
     - Each card includes: top screenshot/mockup area with a centered dark pill button `OPEN PROJECT`, monospace category + year row, project title, concise description, and bottom tech stack pills.
     - Bottom navigation bar: circular `<` and `>` buttons, pill counter (`01 / 03`), and `GESER ATAU KLIK KARTU UNTUK EXPLORE`.
   - **Case-Study Detail Modal:** Clicking `OPEN PROJECT` opens a clean modal displaying the project overview, architectural problem & solution, key features list, tech stack, and repository/live preview links.
   - Pre-populate with:
     - `01` **Kopi Ceban — Self-Service Order & POS**: Sistem pemesanan mandiri kedai kopi berbasis QR meja, menu digital, unggah bukti bayar QRIS, serta dashboard kasir POS & rekap penjualan harian (`Next.js`, `Prisma`, `Supabase`, `Vanilla JS`).
     - `02` **Patin Farm — Aquaculture Web Profile**: Prototype landing page modern dan responsif untuk profil usaha budidaya perikanan dan distribusi hasil panen (`React`, `Vite`, `Semantic CSS`).
     - `03` **Sistem Manajemen Basis Data Akademik**: Perancangan skema relasional ternormalisasi, indexing, dan query analitik pengelolaan data perkuliahan (`MariaDB`, `SQLite`, `DBeaver`).

7. **Section `04 — PENGALAMAN` (`src/components/Timeline.jsx`)**
   - Vertical timeline with continuous hairline rail and numbered circular markers (`01`, `02`, `03` via `.timeline-card-marker`).
   - White structured cards showing role/milestone title, organization/context, right-aligned period pill + uppercase category badge, concise summary, bulleted highlights, and tech stack tags.

8. **Section `05 — LAYANAN` (`src/components/Services.jsx`)**
   - 3-column numbered service cards (`01 Pembuatan Website Modern`, `02 Aplikasi Web & Sistem Database`, `03 Desain UI/UX & Antarmuka Responsif`) with large display numbers, concise deliverables list with gold bullet dots, and a full-width subtle pill button `Diskusikan Projek Ini` that scrolls smoothly to the Contact section.

9. **Section `06 — KEMAMPUAN BAHASA` (`src/components/Languages.jsx`)**
   - 2-column horizontal cards (`Bahasa Indonesia — Penutur Asli / Native` at `100%` and `Bahasa Inggris — Menengah / Intermediate` at `75%`) featuring clean gold horizontal progress bars.

10. **Section `07 — KONTAK` & 4-Column Footer (`src/components/Contact.jsx`, `src/components/Footer.jsx`)**
    - Rounded white container (`border-radius: 28px`) with eyebrow `KONTAK • MARI KERJA SAMA`, headline `Punya Rencana Projek? Mari Bicara.`, short invitation paragraph, and two prominent pill buttons: `KIRIM EMAIL LANGSUNG` (solid black) and `CHAT LEWAT WHATSAPP` (emerald `#16a34a`).
    - 4-column contact channel cards below (`EMAIL RESMI` with one-click copy-to-clipboard feedback, `PROFIL GITHUB`, `LINKEDIN`, `INSTAGRAM`) with `↗` corner icons.
    - Clean 4-column footer (`ARGA.` brand summary, `HALAMAN`, `NAVIGASI`, `MEDIA SOSIAL`) and bottom copyright strip (`© 2026 ARGA BAYU RAMADHAN` on left, `VERSION 2.0 • BUILT WITH REACT & VITE` on right).

# Execution & Verification
1. Inspect the workspace; scaffold or clean up boilerplate files so `src/data/portfolioData.js` centralizes all content cleanly.
2. Install `lenis` and `lucide-react`.
3. Build every component and responsive stylesheet (`360px` mobile to `1440px` desktop) and verify zero build errors via `npm run build`.