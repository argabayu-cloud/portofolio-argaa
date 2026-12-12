import { experience } from '../data/portfolioData'

export default function Timeline() {
  return (
    <section className="content-section timeline-section" id="pengalaman" aria-labelledby="timeline-title">
      <div className="portfolio-shell">
        <div className="section-heading-row">
          <div>
            <p className="section-eyebrow">
              <span>04</span>
              <span className="eyebrow-line" aria-hidden="true" />
              <span>REKAM JEJAK &amp; PENGALAMAN</span>
            </p>
            <h2 className="section-title" id="timeline-title">Perjalanan &amp; <em>Pengalaman.</em></h2>
          </div>
          <p>Catatan perjalanan proyek yang membentuk cara saya merancang arsitektur data dan mengembangkan produk web.</p>
        </div>
        <div className="timeline-list">
          {experience.map((item) => (
            <article className="timeline-item" key={item.number}>
              <span className="timeline-card-marker">{item.number}</span>
              <div className="timeline-card">
                <div className="timeline-card-top">
                  <span className="period-pill">{item.period} · {item.category}</span>
                  <span className="timeline-org">{item.organization}</span>
                </div>
                <h3>{item.title}</h3>
                <p className="timeline-summary">{item.summary}</p>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <div className="tag-row">
                  {item.stack.map((tag) => (
                    <span className="tech-tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
