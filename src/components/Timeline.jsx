import { experience } from '../data/portfolioData'

export default function Timeline() {
  return (
    <section className="content-section timeline-section portfolio-shell" id="pengalaman" aria-labelledby="timeline-title">
      <p className="section-eyebrow"><span>04</span> — PENGALAMAN</p>
      <div className="section-heading-row">
        <h2 className="section-title" id="timeline-title">Proses &amp; Pengalaman.</h2>
        <p>Catatan perjalanan proyek yang membentuk cara saya merancang dan mengembangkan produk.</p>
      </div>
      <div className="timeline-list">
        {experience.map((item) => (
          <article className="timeline-item" key={item.number}>
            <span className="timeline-card-marker">{item.number}</span>
            <div className="timeline-card">
              <div className="timeline-card-heading">
                <div><p className="timeline-org">{item.organization}</p><h3>{item.title}</h3></div>
                <div className="timeline-meta"><span className="period-pill">{item.period}</span><span className="category-tag">{item.category}</span></div>
              </div>
              <p className="timeline-summary">{item.summary}</p>
              <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              <div className="tag-row">{item.stack.map((tag) => <span className="tech-tag" key={tag}>{tag}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
