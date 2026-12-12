import { useMemo, useState } from 'react'
import { Braces, Code2, Database, GitBranch, PanelsTopLeft, Server, TableProperties, Terminal, Workflow } from 'lucide-react'
import { skills } from '../data/portfolioData'

const categories = ['Semua Teknologi', 'Frontend & UI', 'Backend & Data', 'Tools & Environment']
const skillIcons = {
  'React & Next.js': Code2,
  'JavaScript (ES6+) & TypeScript': Braces,
  'HTML5, Modern CSS & Tailwind': PanelsTopLeft,
  'Node.js & Express': Server,
  'Prisma ORM & Supabase': Database,
  'PostgreSQL & MariaDB': TableProperties,
  'Git & GitHub': GitBranch,
  'Linux (Fedora)': Terminal,
  'Database Modeling & DBeaver': Workflow,
}

export default function Skills() {
  const [active, setActive] = useState(categories[0])
  const filteredSkills = useMemo(
    () => (active === categories[0] ? skills : skills.filter((skill) => skill.category === active)),
    [active],
  )

  return (
    <section className="content-section skills-section" id="keahlian" aria-labelledby="skills-title">
      <div className="portfolio-shell">
        <div className="section-heading-row">
          <div>
            <p className="section-eyebrow">
              <span>02</span>
              <span className="eyebrow-line" aria-hidden="true" />
              <span>KEAHLIAN &amp; TEKNOLOGI</span>
            </p>
            <h2 className="section-title" id="skills-title">Alat &amp; <em>Teknologi.</em></h2>
          </div>
          <p>Stack yang saya gunakan untuk merancang antarmuka, mengolah data, dan membangun sistem web yang terstruktur.</p>
        </div>
        <div className="filter-list" role="group" aria-label="Filter kategori keahlian">
          {categories.map((category) => (
            <button
              key={category}
              className={active === category ? 'filter-pill is-selected' : 'filter-pill'}
              type="button"
              aria-pressed={active === category}
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="skills-grid">
          {filteredSkills.map((skill) => {
            const Icon = skillIcons[skill.title] || Code2
            return (
              <article className="skill-card" key={skill.title}>
                <div className="skill-card-top">
                  <span className="skill-card-num">{String(skills.indexOf(skill) + 1).padStart(2, '0')}</span>
                  <span className="category-tag">{skill.category}</span>
                </div>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
                <div className="skill-card-footer">
                  <span className="skill-level">{skill.level}</span>
                  <Icon className="skill-icon" size={15} strokeWidth={1.75} aria-hidden="true" />
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
