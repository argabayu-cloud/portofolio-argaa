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
   - `--bg-page: #f7f7f7` (warm off-white canvas)
   - `--bg-surface: #ffffff` (crisp card surface)
   - `--bg-subtle: #ededed`
   - `--text-primary: #141414` (deep charcoal ink)
   - `--text-secondary: #555555` (neutral muted gray)
   - `--accent-gold: #d49822` (warm golden amber for keyword highlights & active markers)
   - `--accent-whatsapp: #16a34a` (reserved solely for the WhatsApp CTA pill)
   - `--border-hairline: #e2e2e2`
3. **Architectural Motion:** Use smooth cubic-bezier easing (`cubic-bezier(0.16, 1, 0.3, 1)`), subtle hover lifts (`translateY(-2px)`), and directional arrow nudges—no bouncy spring physics or generic glowing shadows.
4. **Grounded Indonesian Copywriting:** Write confident, clear, technical Indonesian copy without filler clichés.

### Global Typography & Spacing
- General `.portfolio-shell` uses `max-width: 1200px; margin: 0 auto; padding: 0 32px` and `padding: 0 20px` on mobile. Hero and Navbar use full-width containers (`width: 100%; max-width: none; margin: 0 auto; padding: 0 56px`), reduced to `0 20px` below `768px`.
- Main content sections use `padding: 110px 0`, reduced to `72px 0` on mobile.
- Hero `h1`: Archivo Black, `clamp(3.5rem, 5.1vw, 5.2rem)`, line-height `.96`, letter-spacing `-.03em`.
- Section `h2`: Archivo Black, `clamp(2.4rem, 4.5vw, 3.6rem)`, line-height `1.05`, letter-spacing `-.025em`.
- Body copy: Space Grotesk, `.96rem`, line-height `1.65`, `#555555`.
- Eyebrows and index labels: JetBrains Mono, `.72rem`, letter-spacing `.16em`, uppercase, `#777777`.

# Complete Section-by-Section Architecture & Interactive Features

1. **Preloader (`src/components/Preloader.jsx`)**
   - Fullscreen `#f7f7f7` splash screen displaying the centered dark square monogram (`44px x 44px`, `border-radius: 12px`, white `A`) and a small gold dot (`6px`) just outside its right edge, a thin horizontal progress bar filling smoothly in `--accent-gold` and `--text-primary`, and `.65rem` JetBrains Mono status text (`OPENING PORTFOLIO & SYSTEMS...`), fading out smoothly once loaded (~1.1s).

2. **Sticky Scroll-Spy Header (`src/components/Navbar.jsx`)**
   - Full-width `#f7f7f7` sticky top bar with a thin bottom border and a three-column desktop layout:
     - `.nav-shell` aligns to `width: 100%; max-width: none; margin: 0 auto; padding: 0 56px` (mobile padding `0 20px` below `768px`).
     - Left (`.brand-group`): 38px rounded-square `.brand-monogram` (`A`) + stacked `ARGA. / DEVELOPER`; on hover the monogram transitions to warm gold and `rotate(-6deg) scale(1.04)`.
     - Center (`.nav-pill-group`): A white rounded navigation capsule (`padding: 5px 8px`) with a subtle border and shadow, containing `Tentang`, `Keahlian`, `Karya Pilihan`, `Pengalaman`, `Layanan`, and `Bahasa`. Each link is an inner pill (`Space Grotesk`, `.84rem`, `padding: 7px 16px`) with transparent default background; hover and active state use `#ededed` with `#141414` text at weight `600`. Active state follows clicks and `IntersectionObserver` scroll-spy; manual Lenis navigation scrolls to the selected section while temporarily locking scroll-spy updates. Do not use underline or dot indicators.
     - Right: Black rounded `Hubungi ↗` CTA in sentence case using Space Grotesk; it transitions to warm gold on hover while keeping its text and arrow white, and nudges the arrow `2px` right and up.
   - Below `960px`, hide the navigation capsule and show a mobile menu button beside the contact CTA; the button opens a clean navigation drawer without emojis.

3. **Hero Section with Interactive Circular Spotlight Photo Reveal (`src/components/Hero.jsx`)**
     - Minimum height `calc(100vh - 80px)`, top padding `64px`, bottom padding `28px`, and an embossed background watermark (`PORTFOLIO`, `clamp(7.5rem, 14.2vw, 13.5rem)`) behind the headline and portrait (`top: 46%; left: 53%`, white at `.45` opacity, letter-spacing `-.02em`, line-height `1`).
     - Hero and Navbar use full-width containers with `56px` desktop horizontal padding and `20px` below `768px`.
     - Asymmetric 2-column split (`1.15fr 0.85fr`, `40px` gap):
       - **Left:** Monospace eyebrow (`ARGA BAYU RAMADHAN`, no accent line; `.72rem`, `.14em` tracking, `#7a7a7a`, `14px` bottom margin), bold `Archivo Black` headline (`clamp(3.5rem, 5.1vw, 5.2rem)`, line-height `.96`, letter-spacing `-.03em`; `Welcome to my` in black + `portfolio.` in `--accent-gold`), concise summary (`1.12rem`, line-height `1.58`, max-width `515px`) sourced from `heroSummary` in `src/data/portfolioData.js`, and two pill buttons (`LIHAT KARYA SAYA ↓` solid black, `HUBUNGI SEKARANG ↗` white with hairline border, JetBrains Mono `.72rem`, letter-spacing `.12em`, `padding: 16px 28px`). Do not add a separate index/tag row below the buttons.
     - **Right (Signature Interactive Feature):** Upright framed white portrait card (`width: 350px`, `max-width: 100%`, centered by default and offset inward on desktop with `margin-right: clamp(40px, 8vw, 135px)`, `padding: 14px 14px 16px`, `border-radius: 26px`, shadow `0 20px 50px rgba(0, 0, 0, 0.055)`) with `/profile.jpeg` as its base image (`object-fit: cover`, `object-position: center 20%`, `aspect-ratio: 4/4.35`, `border-radius: 18px`) and `/spiderman.jpg` as a reveal layer above it. Use CSS `clip-path: circle()` to reveal a 95px spotlight centered on the current pointer position. Update `--x` and `--y` on pointer movement without position lag; smoothly open and close the circle with `0.28s cubic-bezier(0.16, 1, 0.3, 1)`. Support pointer and touch input, provide clean fallbacks if either image fails, and show only a rounded `Sentuh foto` pill below the frame (`#f6f6f6`, `1px solid #e8e8e8`, `.7rem`).
     - Bottom hero bar: only `Bandar Lampung, Indonesia` and `EKSPLORASI TEKNOLOGI MODERN`, both `.68rem` JetBrains Mono in `#888888` with `.12em` letter spacing; no location icon or adjacent decorative rule.

4. **Section `01 — TENTANG SAYA` (`src/components/About.jsx`)**
   - Eyebrow `01 — TENTANG SAYA` with gold accent line + left-aligned headline `Di Balik Kode & Visi Kreatif.` (`&` in gold).
   - Put the editorial pull quote (gold `3px` left accent, `1.35rem`) and two concise narrative paragraphs, three-column metadata strip (`AREA FOKUS`, `PENDIDIKAN`, `DOMISILI`), and secondary experience link in an indented content column (`max-width: 780px; margin-left: auto; margin-top: 48px`).

5. **Section `02 — KEAHLIAN` (`src/components/Skills.jsx`)**
   - Split header (`Alat & Teknologi.` on the left, short summary on the right with `max-width: 380px`).
   - **Interactive Category Filter Pills:** `Semua Teknologi`, `Frontend & UI`, `Backend & Data`, `Tools & Environment` (active pill uses solid `#141414` background).
   - **3-Column Numbered Skill Cards (`skills-grid`):** Clean white cards (`grid-template-columns: repeat(3, 1fr)`, `gap: 20px`, `border-radius: 20px`, `padding: 28px`, hairline border) showing monospace index (`01`–`09`), uppercase category badge, bold `1.15rem` title, practical description, and bottom proficiency badge with a small colored status dot (`Tingkat Lanjut` / `Mahir`).
   - Populate with: `React & Next.js`, `JavaScript (ES6+) & TypeScript`, `HTML5 & Modern CSS`, `Node.js & Express`, `Prisma ORM & Supabase`, `MariaDB & SQLite`, `Git & GitHub`, `Linux (Fedora) & CLI`, `DBeaver & System Design`.

6. **Section `03 — KARYA PILIHAN` (`src/components/Projects.jsx`)**
   - Split header (`Koleksi Proyek Saya.` + instruction note on the right).
   - **3D Perspective Center-Focus Carousel:**
     - Displays the active project card prominently in the center (`width: 440px`, `padding: 18px`, `border-radius: 24px`, `scale(1)`, full opacity, elevated shadow) flanked by previous and next cards (`width: 340px`, `scale(0.88)`), tilted subtly with CSS 3D perspective (`rotateY`), and dimmed (`opacity: 0.65`). Preview art uses a `16:10` ratio.
     - Supports clicking left/right circular arrow buttons (`circular-carousel-arrow`), clicking side cards to center them, and touch/mouse horizontal drag.
     - Each card includes: top screenshot/mockup area with a centered dark pill button `OPEN PROJECT`, monospace category + year row, project title, concise description, and bottom tech stack pills.
     - Bottom navigation bar: circular `<` and `>` buttons, pill counter (`01 / 03`), and `GESER ATAU KLIK KARTU UNTUK EXPLORE`.
   - **Case-Study Detail Modal:** Clicking `OPEN PROJECT` opens a clean modal displaying the project overview, architectural problem & solution, key features list, tech stack, and repository/live preview links.
   - Pre-populate with:
     - `01` **Kopi Ceban — Self-Service Order & POS**: Sistem pemesanan mandiri kedai kopi berbasis QR meja, menu digital, unggah bukti bayar QRIS, serta dashboard kasir POS & rekap penjualan harian (`Next.js`, `Prisma`, `Supabase`, `Vanilla JS`).
     - `02` **Patin Farm — Aquaculture Web Profile**: Prototype landing page modern dan responsif untuk profil usaha budidaya perikanan dan distribusi hasil panen (`React`, `Vite`, `Semantic CSS`).
     - `03` **Sistem Manajemen Basis Data Akademik**: Perancangan skema relasional ternormalisasi, indexing, dan query analitik pengelolaan data perkuliahan (`MariaDB`, `SQLite`, `DBeaver`).

7. **Section `04 — PENGALAMAN` (`src/components/Timeline.jsx`)**
   - Vertical timeline with continuous hairline rail and numbered circular markers (`01`, `02`, `03` via `.timeline-card-marker`, `36px`).
   - White structured cards (`border-radius: 22px`, `padding: 32px`) showing role/milestone title, organization/context, right-aligned period pill + uppercase category badge, concise summary, bulleted highlights, and tech stack tags.

8. **Section `05 — LAYANAN` (`src/components/Services.jsx`)**
   - 3-column numbered white service cards (`border-radius: 22px`, `padding: 32px`; titles `1.35rem`) with large display numbers, concise deliverables list with gold bullet dots, and a full-width subtle pill button `Diskusikan Projek Ini` that scrolls smoothly to the Contact section.

9. **Section `06 — KEMAMPUAN BAHASA` (`src/components/Languages.jsx`)**
   - 2-column horizontal white cards (`border-radius: 20px`, `padding: 28px`; Bahasa Indonesia — Penutur Asli / Native at `100%`, Bahasa Inggris — Menengah / Intermediate at `75%`) featuring clean gold horizontal progress bars (`height: 6px`).

10. **Section `07 — KONTAK` & 4-Column Footer (`src/components/Contact.jsx`, `src/components/Footer.jsx`)**
    - Rounded white container (`border-radius: 32px`, `padding: 56px`) with eyebrow `KONTAK • MARI KERJA SAMA`, two-line headline `Punya Rencana Projek?` and gold `Mari Bicara.`, short invitation paragraph, and two prominent pill buttons: `KIRIM EMAIL LANGSUNG` (solid black) and `CHAT LEWAT WHATSAPP` (emerald `#16a34a`).
    - 4-column contact channel cards below (`EMAIL RESMI` with one-click copy-to-clipboard feedback, `PROFIL GITHUB`, `LINKEDIN`, `INSTAGRAM`) with `↗` corner icons.
    - Clean 4-column footer (`2fr 1fr 1fr 1fr`; `ARGA.` brand summary, `HALAMAN`, `NAVIGASI`, `MEDIA SOSIAL`) and bottom copyright strip (`© 2026 ARGA BAYU RAMADHAN` on left, `VERSION 2.0 • BUILT WITH REACT & VITE` on right).

# Execution & Verification
1. Inspect the workspace; scaffold or clean up boilerplate files so `src/data/portfolioData.js` centralizes all content cleanly.
2. Install `lenis` and `lucide-react`.
3. Build every component and responsive stylesheet (`360px` mobile to `1440px` desktop) and verify zero build errors via `npm run build`.