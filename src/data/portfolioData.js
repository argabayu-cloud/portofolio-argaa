export const navigation = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Keahlian', href: '#keahlian' },
  { label: 'Karya Pilihan', href: '#karya' },
  { label: 'Pengalaman', href: '#pengalaman' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Bahasa', href: '#bahasa' },
]

export const heroSummary = 'Membangun produk web modern, sistem basis data, dan solusi digital yang terstruktur, responsif, serta nyaman digunakan.'

export const skills = [
  { title: 'React & Next.js', category: 'Frontend & UI', level: 'Tingkat Lanjut', description: 'Membangun antarmuka modular dan aplikasi web dengan alur data yang terstruktur.' },
  { title: 'JavaScript (ES6+) & TypeScript', category: 'Frontend & UI', level: 'Mahir', description: 'Mengembangkan fitur interaktif dengan kode yang jelas dan mudah dirawat.' },
  { title: 'HTML5 & Modern CSS', category: 'Frontend & UI', level: 'Tingkat Lanjut', description: 'Menerapkan markup semantik dan layout responsif tanpa framework CSS.' },
  { title: 'Node.js & Express', category: 'Backend & Data', level: 'Mahir', description: 'Menyusun layanan backend dan endpoint untuk kebutuhan aplikasi web.' },
  { title: 'Prisma ORM & Supabase', category: 'Backend & Data', level: 'Mahir', description: 'Mengelola model data, akses basis data, dan layanan backend terintegrasi.' },
  { title: 'MariaDB & PostgreSQL', category: 'Backend & Data', level: 'Tingkat Lanjut', description: 'Merancang skema relasional dan menulis query untuk data aplikasi.' },
  { title: 'Git & GitHub', category: 'Tools & Environment', level: 'Tingkat Lanjut', description: 'Menjaga riwayat perubahan dan kolaborasi kode dengan alur Git.' },
  { title: 'Linux (Fedora) & CLI', category: 'Tools & Environment', level: 'Mahir', description: 'Menggunakan terminal dan lingkungan Linux untuk alur kerja pengembangan.' },
  { title: 'DBeaver & System Design', category: 'Tools & Environment', level: 'Mahir', description: 'Memetakan relasi data dan kebutuhan sistem sebelum implementasi.' },
]

export const projects = [
  {
    number: '01',
    category: 'E-COMMERCE & POS',
    year: '2026',
    title: 'Kopi Ceban — Self-Service Order & POS',
    description: 'Sistem pemesanan mandiri kedai kopi berbasis QR meja, menu digital, unggah bukti bayar QRIS, serta dashboard kasir POS dan rekap penjualan harian.',
    overview: 'Kopi Ceban menyatukan pengalaman pemesanan pelanggan dan operasional kasir dalam satu alur yang konsisten.',
    problem: 'Pemesanan manual memecah perhatian staf antara melayani pelanggan, mengonfirmasi pembayaran, dan mencatat transaksi.',
    solution: 'Alur QR meja menghubungkan menu digital, konfirmasi pembayaran, dan pesanan masuk ke dashboard kasir.',
    features: ['Menu digital per meja dengan QR', 'Unggah bukti pembayaran QRIS', 'Dashboard kasir untuk kelola pesanan', 'Rekap penjualan harian'],
    stack: ['Next.js', 'Prisma', 'Supabase', 'Vanilla JS'],
    visual: 'coffee',
    image: '/projects/kopi-ceban.jpg',
    repo: 'https://github.com/argabayu-cloud/pos-kopi-ceban',
    live: 'https://pos-kopi-ceban.netlify.app/',
  },
  {
    number: '02',
    category: 'FULLSTACK WEB APP',
    year: '2026',
    title: 'PPDB SMP Terpadu — Sistem Penerimaan Siswa',
    description: 'Portal resmi Penerimaan Peserta Didik Baru untuk mendaftar sekolah tujuan, memantau status berkas, dan mengikuti proses seleksi secara terpadu.',
    overview: 'Sistem informasi PPDB berbasis web yang mengintegrasikan 45 sekolah dan 2 jalur seleksi dalam satu portal pendaftaran yang transparan.',
    problem: 'Proses pendaftaran manual dan verifikasi berkas yang tersebar menyulitkan calon siswa memantau status seleksi serta akurasi penentuan jarak zonasi.',
    solution: 'Membangun aplikasi web full-stack dengan kalkulasi jarak zonasi otomatis (Haversine), unggah dokumen digital, dan pemantauan status seleksi 24/7.',
    features: [
      'Pendaftaran terpusat untuk 45 sekolah dan 2 jalur seleksi',
      'Kalkulasi jarak zonasi otomatis berbasis koordinat',
      'Unggah berkas persyaratan & pantau status verifikasi 24/7',
      'Autentikasi akun siswa dan manajemen data seleksi',
    ],
    stack: ['Next.js', 'Express.js', 'PostgreSQL', 'Prisma'],
    visual: 'ppdb',
    image: '/projects/ppdb-system.png',
    repo: 'https://github.com/argabayu-cloud/ppdb-system',
    live: 'https://ppdb-system.vercel.app/',
  },
  {
    number: '03',
    category: 'AI & FULLSTACK',
    year: '2026 · IN PROGRESS',
    title: 'AI Chatbot — Asisten Interaktif Berbasis RAG',
    description: 'Prototype aplikasi web chatbot cerdas dengan pencarian semantik (vector search) dan integrasi eskalasi percakapan ke WhatsApp.',
    overview: 'Sistem asisten virtual berbasis Retrieval-Augmented Generation (RAG) yang menjawab pertanyaan pengguna secara akurat berdasarkan basis pengetahuan khusus.',
    problem: 'Layanan tanya-jawab manual lambat merespons di luar jam operasional, sementara chatbot berbasis aturan kaku sering gagal memahami konteks pertanyaan.',
    solution: 'Membangun arsitektur RAG menggunakan embedding vektor di Supabase (pgvector) dan model Google Gemini, dilengkapi mekanisme handoff otomatis ke WhatsApp untuk kasus kompleks.',
    features: [
      'Pencarian semantik berbasis vector embedding (pgvector)',
      'Generasi respons kontekstual dengan Google Gemini API',
      'Integrasi WhatsApp handoff untuk eskalasi ke admin',
      'Antarmuka percakapan responsif (tahap pengembangan aktif)',
    ],
    stack: ['React', 'Express.js', 'Supabase', 'Gemini API'],
    visual: 'chatbot',
    image: '',
    repo: 'https://github.com/argabayu-cloud/ai-chatbot',
    live: '',
  },
]

export const experience = [
  {
    number: '01',
    title: 'Pengembangan Sistem Pemesanan dan POS',
    organization: 'Proyek Mandiri · Kopi Ceban',
    period: '2026',
    category: 'PROYEK PRODUK',
    summary: 'Merancang alur pemesanan mandiri kedai kopi dari QR meja hingga pencatatan transaksi kasir.',
    highlights: ['Memetakan kebutuhan pelanggan dan operasional kasir', 'Menyusun alur order, pembayaran, dan rekap penjualan'],
    stack: ['Next.js', 'Prisma', 'Supabase'],
  },
  {
    number: '02',
    title: 'Antarmuka Profil Usaha Perikanan',
    organization: 'Proyek Mandiri · Patin Farm',
    period: '2025',
    category: 'WEB DEVELOPMENT',
    summary: 'Menyusun prototype profil digital untuk memperkenalkan usaha budidaya dan distribusi hasil panen.',
    highlights: ['Menerapkan struktur informasi yang mudah dipindai', 'Membangun tampilan adaptif dengan CSS semantik'],
    stack: ['React', 'Vite', 'CSS'],
  },
  {
    number: '03',
    title: 'Perancangan Basis Data Akademik',
    organization: 'Proyek Akademik',
    period: '2025',
    category: 'DATA & DATABASE',
    summary: 'Memodelkan data akademik relasional sebagai dasar pengelolaan data dan kebutuhan laporan perkuliahan.',
    highlights: ['Menerapkan normalisasi dan relasi antar entitas', 'Menguji query serta indexing pada data terstruktur'],
    stack: ['MariaDB', 'SQLite', 'DBeaver'],
  },
]

export const services = [
  {
    number: '01',
    title: 'Pembuatan Website Modern',
    description: 'Website cepat dan adaptif yang menyampaikan informasi secara jelas.',
    deliverables: ['Website responsif', 'Struktur konten yang terarah', 'Implementasi React atau Next.js'],
  },
  {
    number: '02',
    title: 'Aplikasi Web & Sistem Database',
    description: 'Aplikasi operasional dengan alur data dan penyimpanan yang terencana.',
    deliverables: ['Pemodelan data relasional', 'Dashboard dan alur CRUD', 'Integrasi backend dan basis data'],
  },
  {
    number: '03',
    title: 'Desain UI/UX & Antarmuka Responsif',
    description: 'Antarmuka yang memprioritaskan keterbacaan, hierarki, dan kemudahan penggunaan.',
    deliverables: ['Wireframe dan struktur halaman', 'Sistem komponen visual', 'Pengujian layout lintas perangkat'],
  },
]

export const languages = [
  {
    code: 'ID',
    name: 'Bahasa Indonesia',
    subtitle: 'Bahasa Utama',
    level: 'Penutur Asli / Native',
    percentage: 100,
    description: 'Komunikasi profesional sehari-hari, diskusi teknis pengembangan sistem, serta penulisan dokumentasi terstruktur.',
  },
  {
    code: 'EN',
    name: 'Bahasa Inggris',
    subtitle: 'Bahasa Internasional',
    level: 'Menengah / Intermediate',
    percentage: 75,
    description: 'Membaca referensi teknis, dokumentasi resmi teknologi web dan basis data, serta penulisan kode dan catatan proyek.',
  },
]

export const contact = {
  email: 'arga.bayu.ramadhan@example.com',
  whatsapp: 'https://wa.me/?text=Halo%20Arga%2C%20saya%20ingin%20berdiskusi%20tentang%20proyek.',
  channels: [
    { label: 'EMAIL RESMI', value: 'arga.bayu.ramadhan@example.com', href: 'mailto:arga.bayu.ramadhan@example.com', type: 'email' },
    { label: 'PROFIL GITHUB', value: 'github.com/argabayu-cloud', href: 'https://github.com/argabayu-cloud', type: 'link' },
    { label: 'LINKEDIN', value: 'Profil profesional', href: 'https://www.linkedin.com/', type: 'link' },
    { label: 'INSTAGRAM', value: 'Media sosial', href: 'https://www.instagram.com/', type: 'link' },
  ],
}
