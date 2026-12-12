import { languages } from '../data/portfolioData'

export default function Languages() {
  return (
    <section className="content-section languages-section" id="bahasa" aria-labelledby="languages-title">
      <div className="portfolio-shell">
        <div className="section-heading-row">
          <div>
            <p className="section-eyebrow">
              <span>06</span>
              <span className="eyebrow-line" aria-hidden="true" />
              <span>KEMAMPUAN BAHASA</span>
            </p>
            <h2 className="section-title" id="languages-title">Komunikasi <em>&amp; Bahasa.</em></h2>
          </div>
          <p>Bahasa yang digunakan untuk berkolaborasi, membaca referensi teknis, dan mendokumentasikan sistem.</p>
        </div>
        <div className="languages-grid">
          {languages.map((language) => (
            <article className="language-card" key={language.name}>
              <div className="language-header">
                <span className="language-code" aria-hidden="true">{language.code}</span>
                <div>
                  <h3>{language.name}</h3>
                  <span className="language-subtitle">{language.subtitle}</span>
                </div>
              </div>
              <div className="language-level-row">
                <span className="language-badge">{language.level}</span>
                <span className="language-percent">{language.percentage}% Kelancaran</span>
              </div>
              <p className="language-desc">{language.description}</p>
              <div
                className="language-track"
                role="progressbar"
                aria-label={`${language.name} ${language.level}`}
                aria-valuenow={language.percentage}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <span style={{ width: `${language.percentage}%` }} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
