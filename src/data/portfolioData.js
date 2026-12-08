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
  { title: 'MariaDB & SQLite', category: 'Backend & Data', level: 'Tingkat Lanjut', description: 'Merancang skema relasional dan menulis query untuk data aplikasi.' },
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
    repo: '',
    live: '',
  },
  {
    number: '02',
    category: 'WEB PROFILE',
    year: '2025',
    title: 'Patin Farm — Aquaculture Web Profile',
    description: 'Prototype landing page modern dan responsif untuk profil usaha budidaya perikanan serta distribusi hasil panen.',
    overview: 'Profil digital yang memperjelas proses budidaya, hasil panen, dan informasi usaha perikanan.',
    problem: 'Informasi usaha tersebar dan sulit dipahami calon mitra melalui kanal digital yang tersedia.',
    solution: 'Landing page responsif mengemas profil, proses, dan layanan distribusi dalam struktur yang mudah dipindai.',
    features: ['Profil usaha dan proses budidaya', 'Informasi hasil panen', 'Layout adaptif untuk mobile', 'Navigasi ringkas berbasis bagian'],
    stack: ['React', 'Vite', 'Semantic CSS'],
    visual: 'farm',
    repo: '',
    live: '',
  },
  {
    number: '03',
    category: 'DATA & SYSTEM',
    year: '2025',
    title: 'Sistem Manajemen Basis Data Akademik',
    description: 'Perancangan skema relasional ternormalisasi, indexing, dan query analitik pengelolaan data perkuliahan.',
    overview: 'Fondasi basis data akademik untuk menyimpan data perkuliahan secara konsisten dan mendukung kebutuhan analitik.',
    problem: 'Data akademik dengan relasi yang tidak jelas meningkatkan risiko duplikasi dan menyulitkan pembuatan laporan.',
    solution: 'Skema relasional ternormalisasi dilengkapi indexing dan query analitik sesuai kebutuhan informasi akademik.',
    features: ['Skema relasional ternormalisasi', 'Relasi mahasiswa, kelas, dan mata kuliah', 'Indexing untuk akses data', 'Query analitik perkuliahan'],
    stack: ['MariaDB', 'SQLite', 'DBeaver'],
    visual: 'database',
    repo: '',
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
  { name: 'Bahasa Indonesia', level: 'Penutur Asli / Native', percentage: 100 },
  { name: 'Bahasa Inggris', level: 'Menengah / Intermediate', percentage: 75 },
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
