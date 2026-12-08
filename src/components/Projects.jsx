import { useEffect, useRef, useState } from 'react'
import { ArrowDownLeft, ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { projects } from '../data/portfolioData'

function ProjectVisual({ project, onOpen }) {
  return (
    <div className={`project-visual visual-${project.visual}`}>
      <div className="visual-topbar"><span /><span /><span /><i>PROJECT / {project.number}</i></div>
      {project.visual === 'coffee' && <div className="coffee-layout"><span className="coffee-label">KOPI CEBAN<br />ORDER SYSTEM</span><div className="coffee-cup"><span /></div><div className="coffee-lines"><i /><i /><i /></div></div>}
      {project.visual === 'farm' && <div className="farm-layout"><span>FRESH FROM<br />THE FARM</span><div className="farm-hills"><i /><i /><i /></div><div className="farm-badge">PATIN<br />FARM</div></div>}
      {project.visual === 'database' && <div className="database-layout"><span>ACADEMIC<br />DATA MODEL</span><div className="database-schema"><i /><i /><i /><b /><b /><b /></div></div>}
      <span className="project-preview-label">SELECTED SYSTEM / {project.year}</span>
      <button className="project-open project-open-visual" type="button" onClick={onOpen}>Open project <ArrowUpRight size={14} strokeWidth={1.75} /></button>
    </div>
  )
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('modal-open')
    }
  }, [onClose])

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" type="button" aria-label="Tutup detail proyek" onClick={onClose}><X size={20} strokeWidth={1.75} /></button>
        <p className="section-eyebrow"><span>{project.number}</span> — {project.category}</p>
        <h2 id="modal-title">{project.title}</h2>
        <p className="modal-overview">{project.overview}</p>
        <div className="modal-columns">
          <div><h3>Tantangan</h3><p>{project.problem}</p></div>
          <div><h3>Pendekatan</h3><p>{project.solution}</p></div>
        </div>
        <div className="modal-features">
          <h3>Cakupan utama</h3>
          <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </div>
        <div className="modal-bottom">
          <div><span className="modal-label">TECH STACK</span><div className="tag-row">{project.stack.map((item) => <span className="tech-tag" key={item}>{item}</span>)}</div></div>
          <div className="modal-links">
            {project.repo ? <a href={project.repo} target="_blank" rel="noreferrer">Repository <ArrowUpRight size={15} strokeWidth={1.75} /></a> : <span>Repository belum dipublikasikan</span>}
            {project.live ? <a href={project.live} target="_blank" rel="noreferrer">Live preview <ArrowUpRight size={15} strokeWidth={1.75} /></a> : <span>Live preview belum tersedia</span>}
          </div>
        </div>
      </section>
    </div>
  )
}

export default function Projects() {
  const [active, setActive] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)
  const dragStart = useRef(null)
  const move = (direction) => setActive((current) => (current + direction + projects.length) % projects.length)

  const handlePointerDown = (event) => {
    dragStart.current = event.clientX
  }
  const handlePointerUp = (event) => {
    if (dragStart.current === null) return
    const distance = event.clientX - dragStart.current
    if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1)
    dragStart.current = null
  }

  return (
    <section className="content-section projects-section portfolio-shell" id="karya" aria-labelledby="projects-title">
      <p className="section-eyebrow"><span>03</span> — KARYA PILIHAN</p>
      <div className="section-heading-row">
        <h2 className="section-title" id="projects-title">Koleksi Proyek Saya.</h2>
        <p>Pilih kartu atau geser untuk melihat pendekatan di balik tiap proyek.</p>
      </div>
      <div className="project-carousel" onPointerDown={handlePointerDown} onPointerUp={handlePointerUp} onPointerCancel={() => { dragStart.current = null }}>
        <div className="project-stage">
          {projects.map((project, index) => {
            const offset = (index - active + projects.length) % projects.length
            const position = offset === 0 ? 'center' : offset === 1 ? 'right' : 'left'
            return (
              <article className={`project-card position-${position}`} key={project.number}>
                <ProjectVisual project={project} onOpen={() => setSelectedProject(project)} />
                <div className="project-card-content">
                  <div className="project-category-row"><span>{project.category}</span><span>{project.year} / {project.number}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-row">{project.stack.map((item) => <span className="tech-tag" key={item}>{item}</span>)}</div>
                </div>
                {position !== 'center' && <button className="project-side-hit" type="button" aria-label={`Pilih ${project.title}`} onClick={() => setActive(index)} />}
              </article>
            )
          })}
        </div>
      </div>
      <div className="carousel-controls">
        <div className="carousel-arrows">
          <button className="circular-carousel-arrow" type="button" aria-label="Proyek sebelumnya" onClick={() => move(-1)}><ArrowLeft size={17} strokeWidth={1.75} /></button>
          <button className="circular-carousel-arrow" type="button" aria-label="Proyek berikutnya" onClick={() => move(1)}><ArrowRight size={17} strokeWidth={1.75} /></button>
        </div>
        <span className="carousel-counter">{String(active + 1).padStart(2, '0')} <i>/</i> {String(projects.length).padStart(2, '0')}</span>
        <span className="carousel-instruction"><ArrowDownLeft size={15} strokeWidth={1.75} /> Geser atau klik kartu untuk explore</span>
      </div>
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  )
}
