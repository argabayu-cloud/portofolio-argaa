# Role & Objective
Act as a Principal Frontend Engineer and Interactive UI/UX Specialist. Build a warm, editorial personal developer portfolio for **Arga Bayu Ramadhan** using **React + Vite** and **pure semantic Vanilla CSS**, with tactile motion and zero AI-generated design clichés.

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
2. **Warm Paper-and-Ink Light Palette:** Strictly avoid dark-mode-by-default, neon colors, decorative gradients, or `backdrop-filter` glassmorphism. Use:
   - `--bg-page: #fbfaf7` (warm ivory canvas)
   - `--bg-surface: #ffffff` (crisp card surface)
   - `--bg-subtle: #f4f0e8`, `--bg-muted: #eae5dc`
   - `--text-primary: #141413` (deep charcoal ink)
   - `--text-secondary: #57534e`, `--text-faint: #847e77`
   - `--accent-gold: #c59b27`, `--accent-gold-dark: #9a7516`
   - `--accent-teal: #0d7a82` (limited to secondary skill-status text)
   - `--accent-whatsapp: #16a34a` (reserved solely for the WhatsApp CTA pill)
   - `--border-hairline: rgba(20, 20, 19, .08)`
   - Use soft, low-contrast card shadows and hairline borders; keep surfaces flat and readable.
3. **Architectural Motion:** Use smooth cubic-bezier easing (`cubic-bezier(0.16, 1, 0.3, 1)`), subtle hover lifts (`translateY(-2px)`), and directional arrow nudges—no bouncy spring physics or generic glowing shadows.
4. **Grounded Indonesian Copywriting:** Write confident, clear, technical Indonesian copy without filler clichés.

### Global Typography & Spacing
- General `.portfolio-shell` uses `max-width: 1280px; margin: 0 auto; padding: 0 clamp(20px, 5vw, 60px)`. Hero and Navbar use full-width containers with responsive gutters.
- Main content sections use `padding-block: clamp(60px, 9vw, 110px)` with a subtle lower hairline.
- Hero `h1`: Archivo Black, `clamp(42px, 8vw, 86px)`, line-height `1.02`, letter-spacing `-.05em`.
- Section `h2`: Archivo Black, `clamp(32px, 5.5vw, 62px)`, line-height `.95`, letter-spacing `-.06em`.
- Body copy: Space Grotesk, `.96rem`, line-height `1.65`, `--text-secondary`.
- Eyebrows and index labels: JetBrains Mono, compact uppercase labels using `--text-faint` and restrained tracking.

# Complete Section-by-Section Architecture & Interactive Features

1. **Preloader (`src/components/Preloader.jsx`)**
   - Fullscreen `--bg-page` splash screen displaying the centered dark square monogram (`44px x 44px`, `border-radius: 12px`, white `A`) and a small gold dot (`6px`) just outside its right edge, a thin horizontal progress bar, and `.65rem` JetBrains Mono status text (`OPENING PORTFOLIO & SYSTEMS...`), fading out smoothly once loaded (~1.1s).

2. **Fixed Scroll-Spy Header (`src/components/Navbar.jsx`)**
   - Full-width warm ivory top bar with a thin bottom border, a three-column desktop layout, and a compact height after scrolling:
     - `.nav-shell` aligns to `width: 100%; max-width: none; margin: 0 auto; padding: 0 clamp(20px, 4.5vw, 60px)`.
     - Left (`.brand-group`): 38px rounded-square `.brand-monogram` (`A`) + stacked `ARGA. / DEVELOPER`; on hover the monogram transitions to warm gold and `rotate(-6deg) scale(1.04)`.
     - Center (`.nav-pill-group`): A softly bordered translucent-white capsule (`padding: 5px`) with a subtle shadow, containing `Tentang`, `Keahlian`, `Karya Pilihan`, `Pengalaman`, `Layanan`, and `Bahasa`. Links use JetBrains Mono; the active link uses a white pill and a restrained shadow. Active state follows clicks and `IntersectionObserver` scroll-spy; manual Lenis navigation scrolls to the selected section while temporarily locking scroll-spy updates. Do not use underline or dot indicators.
     - Right: Black rounded `Hubungi ↗` CTA in sentence case using Space Grotesk; it transitions to warm gold on hover while keeping its text and arrow white, and nudges the arrow `2px` right and up.
   - Below `1024px`, hide the navigation capsule and show a mobile menu button beside the contact CTA; the button opens a full-screen navigation drawer with the portfolio identity and direct email contact, without emojis.

3. **Hero Section with Interactive Circular Spotlight Photo Reveal (`src/components/Hero.jsx`)**
     - Use background `#f8f8f8`, a bottom hairline `#e4e4e4`, minimum height `calc(100vh - 116px)`, top padding `48px`, and bottom padding `22px`.
     - Hero uses a full-width container with `56px` desktop gutters and `20px` gutters below `768px`.
     - Asymmetric 2-column split (`1.2fr 0.8fr`, `48px` gap):
       - **Left:** Monospace eyebrow (`ARGA BAYU RAMADHAN`, `.72rem`, gold-muted, `10px` bottom margin), bold `Archivo Black` headline (`clamp(42px, 8vw, 86px)`, line-height `1.02`, letter-spacing `-.05em`; `Welcome to my` in charcoal + `portfolio.` in `--accent-gold`), concise summary sourced from `heroSummary` in `src/data/portfolioData.js`, and two pill buttons with JetBrains Mono labels. Do not add a separate index/tag row below the buttons.
     - **Right (Signature Interactive Feature):** Upright white portrait card (`max-width: 360px`, `padding: 12px`, `border-radius: 26px`, soft elevated shadow) with `/profile.jpeg` as its base image and `/spiderman.jpg` as a reveal layer above it. Keep the 115px CSS `clip-path: circle()` spotlight, pointer/touch support, image-failure fallbacks, and the single `Sentuh foto` pill.
     - Bottom hero bar: the outer wrapper uses `56px` desktop gutters and `20px` mobile gutters. An inner `.hero-bottom-inner` places only `Bandar Lampung, Indonesia` and `EKSPLORASI TEKNOLOGI MODERN` above a hairline spanning the content gutters; no location icon.

4. **Section `01 — TENTANG SAYA` (`src/components/About.jsx`)**
   - Use a slightly darker warm background (`#f1f1f1`) to distinguish the section from the Hero.
   - Eyebrow `01 — TENTANG SAYA` with gold accent line + left-aligned headline `Di Balik Kode & Visi Kreatif.` (`&` in gold).
   - Place the pull quote and narrative paragraphs inside a centered white editorial card (`max-width: 900px`, radius `24px`, soft shadow). Put metadata in a warm beige inset (`AREA FOKUS`, `PENDIDIKAN`, `DOMISILI`) and use a gold-underlined text link for experience.

5. **Section `02 — KEAHLIAN` (`src/components/Skills.jsx`)**
   - Split header (`Alat & Teknologi.` on the left, short summary on the right).
   - **Interactive Category Filter Pills:** `Semua Teknologi`, `Frontend & UI`, `Backend & Data`, `Tools & Environment` (active pill uses solid charcoal background).
   - **Responsive Numbered Skill Cards (`skills-grid`):** Three columns on desktop, two at tablet widths, and one on narrow mobile. Use white cards (`gap: 20px`, `border-radius: 18px`, `padding: 24px`, soft shadow), monospace indices, restrained Lucide icons, beige category badges, display titles, and concise descriptions. Keep gold index markers and limited teal proficiency labels.
   - Populate with: `React & Next.js`, `JavaScript (ES6+) & TypeScript`, `HTML5 & Modern CSS`, `Node.js & Express`, `Prisma ORM & Supabase`, `MariaDB & SQLite`, `Git & GitHub`, `Linux (Fedora) & CLI`, `DBeaver & System Design`.

6. **Section `03 — KARYA PILIHAN` (`src/components/Projects.jsx`)**
   - Split header (`Koleksi Proyek Saya.` + instruction note on the right).
   - **3D Perspective Center-Focus Carousel:**
     - Place the existing project cards on a full-bleed warm beige band with fine borders. Display the active card prominently in the center (`width: 400px`, `padding: 12px`, `border-radius: 18px`, full opacity, elevated shadow) flanked by previous and next cards (`width: 320px`, `scale(0.88)`), tilted subtly with CSS 3D perspective and dimmed. Preview art uses a `16:10` ratio.
     - Supports clicking left/right circular arrow buttons (`circular-carousel-arrow`), clicking side cards to center them, and touch/mouse horizontal drag.
     - Each card includes: top screenshot/mockup area with a centered dark pill button `OPEN PROJECT`, monospace category + year row, project title, concise description, and bottom tech stack pills.
     - Bottom navigation bar: circular `<` and `>` buttons, pill counter (`01 / 03`), and `GESER ATAU KLIK KARTU UNTUK EXPLORE`.
   - **Case-Study Detail Modal:** Clicking `OPEN PROJECT` opens a clean modal displaying the project overview, architectural problem & solution, key features list, tech stack, and repository/live preview links.
   - Pre-populate with:
     - `01` **Kopi Ceban — Self-Service Order & POS**: Sistem pemesanan mandiri kedai kopi berbasis QR meja, menu digital, unggah bukti bayar QRIS, serta dashboard kasir POS & rekap penjualan harian (`Next.js`, `Prisma`, `Supabase`, `Vanilla JS`).
     - `02` **Patin Farm — Aquaculture Web Profile**: Prototype landing page modern dan responsif untuk profil usaha budidaya perikanan dan distribusi hasil panen (`React`, `Vite`, `Semantic CSS`).
     - `03` **Sistem Manajemen Basis Data Akademik**: Perancangan skema relasional ternormalisasi, indexing, dan query analitik pengelolaan data perkuliahan (`MariaDB`, `SQLite`, `DBeaver`).

7. **Section `04 — PENGALAMAN` (`src/components/Timeline.jsx`)**
   - Center a compact vertical timeline (maximum width `900px`) with a continuous rail and numbered circular markers (`01`, `02`, `03`, `40px`).
   - Use elevated white cards (`border-radius: 20px`, `padding: 24px`) with role/milestone title, organization/context, period pill + category badge, concise summary, gold-bullet highlights, and beige tech-stack tags.

8. **Section `05 — LAYANAN` (`src/components/Services.jsx`)**
   - Responsive numbered white service cards (`border-radius: 22px`, `padding: 30px 24px`) with display-font titles, concise deliverables lists with gold bullet dots, and a full-width warm beige action pill in each card that scrolls smoothly to Contact.

9. **Section `06 — KEMAMPUAN BAHASA` (`src/components/Languages.jsx`)**
   - Two-column white cards on wide screens and a single column on mobile (`border-radius: 20px`, `padding: 26px`) for Bahasa Indonesia — Penutur Asli / Native at `100%` and Bahasa Inggris — Menengah / Intermediate at `75%`; use a clean gold progress bar (`height: 6px`) without flag emoji.

10. **Section `07 — KONTAK` & Footer (`src/components/Contact.jsx`, `src/components/Footer.jsx`)**
    - Elevated white contact container (`border-radius: 28px`, responsive padding) with eyebrow `KONTAK · MARI KERJA SAMA`, a two-line headline, concise invitation, and pill buttons for email and WhatsApp.
    - Place four warm beige contact-channel cards inside the container (`EMAIL RESMI` with one-click copy feedback, `PROFIL GITHUB`, `LINKEDIN`, `INSTAGRAM`); use one, two, then four columns responsively.
    - Use a white footer with a two-part top layout: brand summary beside three link columns (`HALAMAN`, `NAVIGASI`, `MEDIA SOSIAL`), then the copyright strip, back-to-top action, and version label.

11. **Scroll feedback & navigation**
    - Show a thin gold scroll-progress indicator, update the active navigation item with `IntersectionObserver`, and keep the mobile drawer labeled with the portfolio identity and direct email contact.

# Execution & Verification
1. Inspect the workspace; scaffold or clean up boilerplate files so `src/data/portfolioData.js` centralizes all content cleanly.
2. Install `lenis` and `lucide-react`.
3. Build every component and responsive stylesheet (`360px` mobile to `1440px` desktop) and verify zero build errors via `npm run build`.