import { ArrowDown } from 'lucide-react'

const details = [
  { label: 'AREA FOKUS', value: 'Web Development & Data' },
  { label: 'PENDIDIKAN', value: 'Teknologi Informasi' },
  { label: 'DOMISILI', value: 'Bandar Lampung' },
]

export default function About() {
  return (
    <section className="content-section about-section portfolio-shell" id="tentang" aria-labelledby="about-title">
      <p className="section-eyebrow"><span>01</span> — TENTANG SAYA</p>
      <h2 className="section-title" id="about-title">Di Balik Kode <span>&amp;</span> Visi Kreatif.</h2>
      <div className="about-editorial-single">
        <div className="about-content-column">
          <div className="about-body">
            <blockquote>“Teknologi yang baik terasa sederhana karena dirancang dengan pemahaman yang tepat.”</blockquote>
            <p>Saya Arga Bayu Ramadhan, pengembang yang tertarik pada pengembangan web, basis data, dan sistem yang membantu pekerjaan sehari-hari menjadi lebih terukur.</p>
            <p>Dalam setiap proyek, saya mengutamakan struktur yang dapat dipahami, pengalaman yang konsisten, dan keputusan teknis yang sesuai dengan kebutuhan.</p>
          </div>
          <div className="about-meta">
            {details.map((item) => <div key={item.label}><span>{item.label}</span><strong>{item.value}</strong></div>)}
          </div>
          <a className="button button-outline about-link" href="#pengalaman">Lihat riwayat pengalaman 03 <ArrowDown size={15} strokeWidth={1.75} /></a>
        </div>
      </div>
    </section>
  )
}
