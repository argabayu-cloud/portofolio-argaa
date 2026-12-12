export const navigation = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Keahlian', href: '#keahlian' },
  { label: 'Karya Pilihan', href: '#karya' },
  { label: 'Pengalaman', href: '#pengalaman' },
  { label: 'Layanan', href: '#layanan' },
]

export const heroSummary = 'Membangun produk web modern, sistem basis data, dan solusi digital yang terstruktur, responsif, serta nyaman digunakan.'

export const skills = [
  { title: 'React & Next.js', category: 'Frontend & UI', level: 'Stack Utama', description: 'Membangun antarmuka modular dan aplikasi web dengan alur data yang terstruktur.' },
  { title: 'JavaScript (ES6+) & TypeScript', category: 'Frontend & UI', level: 'Stack Utama', description: 'Mengembangkan fitur interaktif dengan kode yang rapi, terukur, dan mudah dirawat.' },
  { title: 'HTML5, Modern CSS & Tailwind', category: 'Frontend & UI', level: 'Stack Utama', description: 'Menerapkan markup semantik dan layout responsif dengan CSS murni maupun utility-first.' },
  { title: 'Node.js & Express', category: 'Backend & Data', level: 'Digunakan di Proyek', description: 'Menyusun layanan backend, REST API, dan logika server untuk kebutuhan aplikasi web.' },
  { title: 'Prisma ORM & Supabase', category: 'Backend & Data', level: 'Stack Utama', description: 'Mengelola skema data, autentikasi, serta integrasi basis data dan penyimpanan aplikasi.' },
  { title: 'PostgreSQL & MariaDB', category: 'Backend & Data', level: 'Digunakan di Proyek', description: 'Merancang skema relasional ternormalisasi dan menulis query untuk pengolahan data aplikasi.' },
  { title: 'Git & GitHub', category: 'Tools & Environment', level: 'Alur Kerja Harian', description: 'Menjaga riwayat perubahan kode, branching, dan kolaborasi proyek dengan alur Git.' },
  { title: 'Linux (Fedora)', category: 'Tools & Environment', level: 'Daily Driver', description: 'Menggunakan Fedora Linux sebagai sistem operasi utama untuk lingkungan pengembangan sehari-hari.' },
  { title: 'Database Modeling & DBeaver', category: 'Tools & Environment', level: 'Digunakan di Proyek', description: 'Memetakan ERD, relasi antar tabel, dan manajemen basis data sebelum implementasi.' },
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
    title: 'Web Developer Intern',
    organization: 'CV. NEWUS TEKNOLOGI',
    period: 'MAR – JUN 2026',
    category: 'MAGANG',
    summary: 'Menyelesaikan program magang dengan proyek utama Perancangan dan Pengembangan Website PPDB SMP Terpadu.',
    highlights: [
      'Berkontribusi dalam pengembangan antarmuka (frontend) serta layanan API dan basis data (backend)',
      'Menangani proses deployment aplikasi web agar dapat diakses secara online',
    ],
    stack: ['Next.js', 'Express.js', 'PostgreSQL', 'Prisma', 'Vercel'],
  },
  {
    number: '02',
    title: 'Anggota Badan Kehormatan',
    organization: 'SENAT MAHASISWA FTIK · UTI',
    period: '2025 – 2026',
    category: 'ORGANISASI',
    summary: 'Berperan dalam menjaga etika, tata tertib, dan integritas organisasi kemahasiswaan di lingkungan Fakultas Teknik dan Ilmu Komputer.',
    highlights: [
      'Menjalankan fungsi pengawasan disiplin dan kepatuhan kode etik pengurus organisasi',
      'Berkoordinasi dengan jajaran pengurus dalam penyelesaian isu serta evaluasi internal',
    ],
    stack: ['Integritas', 'Komunikasi', 'Kolaborasi Tim'],
  },
  {
    number: '03',
    title: 'Mahasiswa S1 Informatika',
    organization: 'UNIVERSITAS TEKNOKRAT INDONESIA',
    period: '2023 – SEKARANG',
    category: 'PENDIDIKAN',
    summary: 'Menempuh pendidikan sarjana Informatika dengan fokus pada pengembangan perangkat lunak, sistem web, dan prototipe aplikasi berbasis AI.',
    highlights: [
      'Mempelajari pemrograman web, arsitektur API, dan perancangan basis data relasional',
      'Mengembangkan prototipe aplikasi web end-to-end hingga tahap proyek tugas akhir',
    ],
    stack: ['Rekayasa Perangkat Lunak', 'Pemrograman Web', 'Basis Data', 'Prototipe AI'],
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
    title: 'Integrasi API & Fitur AI',
    description: 'Menghubungkan layanan pihak ketiga, fitur berbasis AI, hingga penyiapan deployment aplikasi web.',
    deliverables: [
      'Integrasi REST API dan layanan eksternal',
      'Implementasi fitur chatbot AI berbasis dokumen (RAG)',
      'Konfigurasi deployment dan penyiapan produksi',
    ],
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