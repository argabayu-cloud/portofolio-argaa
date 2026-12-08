import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/portfolioData'

export default function Services() {
  return (
    <section className="content-section services-section portfolio-shell" id="layanan" aria-labelledby="services-title">
      <p className="section-eyebrow"><span>05</span> — LAYANAN</p>
      <div className="section-heading-row">
        <h2 className="section-title" id="services-title">Yang Bisa Saya Kerjakan.</h2>
        <p>Dukungan pengembangan dari penyusunan struktur hingga implementasi antarmuka dan data.</p>
      </div>
      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <span className="service-number">{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="service-cta" href="#kontak">Diskusikan projek ini <ArrowUpRight size={17} strokeWidth={1.75} /></a>
          </article>
        ))}
      </div>
    </section>
  )
}
