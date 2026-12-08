import { useMemo, useState } from 'react'
import { Braces, Code2, Database, GitBranch, PanelsTopLeft, Server, TableProperties, Terminal, Workflow } from 'lucide-react'
import { skills } from '../data/portfolioData'

const categories = ['Semua Teknologi', 'Frontend & UI', 'Backend & Data', 'Tools & Environment']
const skillIcons = {
  'React & Next.js': Code2,
  'JavaScript (ES6+) & TypeScript': Braces,
  'HTML5 & Modern CSS': PanelsTopLeft,
  'Node.js & Express': Server,
  'Prisma ORM & Supabase': Database,
  'MariaDB & SQLite': TableProperties,
  'Git & GitHub': GitBranch,
  'Linux (Fedora) & CLI': Terminal,
  'DBeaver & System Design': Workflow,
}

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
        {filteredSkills.map((skill) => {
          const Icon = skillIcons[skill.title]
          return (
            <article className="skill-card" key={skill.title}>
              <div className="skill-card-top">
                <div className="skill-card-identity">
                  <span>{String(skills.indexOf(skill) + 1).padStart(2, '0')}</span>
                  <Icon className="skill-icon" size={18} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <span className="category-tag">{skill.category}</span>
              </div>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
              <div className="skill-level"><span className="level-dot" />{skill.level}</div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
