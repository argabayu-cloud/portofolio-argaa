import { useMemo, useState } from 'react'
import { skills } from '../data/portfolioData'

const categories = ['Semua Teknologi', 'Frontend & UI', 'Backend & Data', 'Tools & Environment']

export default function Skills() {
  const [active, setActive] = useState(categories[0])
  const filteredSkills = useMemo(
    () => active === categories[0] ? skills : skills.filter((skill) => skill.category === active),
    [active],
  )

  return (
    <section className="content-section skills-section portfolio-shell" id="keahlian" aria-labelledby="skills-title">
      <p className="section-eyebrow"><span>02</span> — KEAHLIAN</p>
      <div className="section-heading-row">
        <h2 className="section-title" id="skills-title">Alat &amp; Teknologi.</h2>
        <p>Stack yang saya gunakan untuk merancang antarmuka, mengolah data, dan membangun sistem web.</p>
      </div>
      <div className="filter-list" role="group" aria-label="Filter kategori keahlian">
        {categories.map((category) => <button key={category} className={active === category ? 'filter-pill is-selected' : 'filter-pill'} type="button" aria-pressed={active === category} onClick={() => setActive(category)}>{category}</button>)}
      </div>
      <div className="skills-grid">
        {filteredSkills.map((skill) => (
          <article className="skill-card" key={skill.title}>
            <div className="skill-card-top"><span>{String(skills.indexOf(skill) + 1).padStart(2, '0')}</span><span className="category-tag">{skill.category}</span></div>
            <h3>{skill.title}</h3>
            <p>{skill.description}</p>
            <div className="skill-level"><span className="level-dot" />{skill.level}</div>
          </article>
        ))}
      </div>
    </section>
  )
}
