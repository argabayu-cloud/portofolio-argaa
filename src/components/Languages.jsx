import { languages } from '../data/portfolioData'

export default function Languages() {
  return (
    <section className="content-section languages-section portfolio-shell" id="bahasa" aria-labelledby="languages-title">
      <p className="section-eyebrow"><span>06</span> — KEMAMPUAN BAHASA</p>
      <div className="section-heading-row">
        <h2 className="section-title" id="languages-title">Bahasa &amp; Komunikasi.</h2>
        <p>Bahasa yang digunakan untuk berkolaborasi, mendokumentasikan, dan menyampaikan ide.</p>
      </div>
      <div className="languages-grid">
        {languages.map((language) => (
          <article className="language-card" key={language.name}>
            <div className="language-copy"><div><h3>{language.name}</h3><p>{language.level}</p></div><strong>{language.percentage}%</strong></div>
            <div className="language-track" role="progressbar" aria-label={`${language.name} ${language.level}`} aria-valuenow={language.percentage} aria-valuemin="0" aria-valuemax="100"><span style={{ width: `${language.percentage}%` }} /></div>
          </article>
        ))}
      </div>
    </section>
  )
}
