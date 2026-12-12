import { ArrowDown } from 'lucide-react'

const details = [
  { label: 'AREA FOKUS', value: 'Web Development & Data' },
  { label: 'PENDIDIKAN', value: 'S1 Informatika' },
  { label: 'DOMISILI', value: 'Bandar Lampung' },
]

export default function About() {
  return (
    <section className="content-section about-section" id="tentang" aria-labelledby="about-title">
      <div className="portfolio-shell">
        <p className="section-eyebrow">
          <span>01</span>
          <span className="eyebrow-line" aria-hidden="true" />
          <span>TENTANG SAYA</span>
        </p>
        <h2 className="section-title" id="about-title">Di Balik Kode &amp; <em>Visi Kreatif.</em></h2>
        <div className="about-editorial-single">
          <div className="about-content-column">
            <div className="about-body">
              <blockquote>“Teknologi yang baik terasa sederhana karena dirancang dengan pemahaman yang tepat.”</blockquote>
              <p>Saya <strong>Arga Bayu Ramadhan</strong>, pengembang yang berfokus pada <strong>pengembangan web, basis data, dan sistem digital</strong> yang membantu pekerjaan sehari-hari menjadi lebih terukur.</p>
              <p>Dalam setiap proyek — mulai dari <em>Kopi Ceban POS</em>, <em>Patin Farm</em>, hingga perancangan <em>basis data akademik</em> — saya mengutamakan struktur kode yang jelas, pengalaman pengguna yang konsisten, serta keputusan teknis yang tepat guna.</p>
            </div>
            <div className="about-meta">
              {details.map((item) => (
                <div className="meta-chip" key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
            <a className="button button-outline about-link" href="#pengalaman">
              LIHAT RIWAYAT PENGALAMAN SAYA <ArrowDown size={14} strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
