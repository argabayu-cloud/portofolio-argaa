import { ArrowRight } from 'lucide-react'
import { services } from '../data/portfolioData'

export default function Services() {
  return (
    <section className="content-section services-section" id="layanan" aria-labelledby="services-title">
      <div className="portfolio-shell">
        <div className="section-heading-row">
          <div>
            <p className="section-eyebrow">
              <span>05</span>
              <span className="eyebrow-line" aria-hidden="true" />
              <span>LAYANAN &amp; SPESIALISASI</span>
            </p>
            <h2 className="section-title" id="services-title">Yang Bisa Saya <em>Kerjakan.</em></h2>
          </div>
          <p>Dukungan pengembangan dari penyusunan struktur sistem hingga implementasi antarmuka dan basis data.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="service-cta" href="#kontak">
                <span>Diskusikan Projek Ini</span>
                <ArrowRight size={16} strokeWidth={1.75} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
