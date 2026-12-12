import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, GitBranch, Globe, MoveHorizontal, X } from 'lucide-react'
import { projects } from '../data/portfolioData'

function ProjectVisual({ project, isModal = false }) {
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = project.image && !imageFailed

  return (
    <div className={`project-visual visual-${project.visual}${isModal ? ' project-visual--modal' : ''}`}>
      <div className={`visual-window${showImage ? ' visual-window--image' : ''}`}>
        <div className="visual-topbar">
          <span /><span /><span />
          <i>{showImage && project.live ? project.live.replace(/^https?:\/\//, '').replace(/\/$/, '') : `PROJECT / ${project.number}`}</i>
        </div>
        {showImage && (
          <img
            className="visual-screenshot"
            src={project.image}
            alt={`Tampilan ${project.title}`}
            loading="lazy"
            draggable="false"
            onError={() => setImageFailed(true)}
          />
        )}
        {!showImage && project.visual === 'coffee' && (
          <div className="coffee-layout">
            <div className="coffee-copy">
              <small>QR TABLE · POS</small>
              <span className="coffee-label">KOPI CEBAN<br />ORDER SYSTEM</span>
              <div className="coffee-lines"><i /><i /><i /></div>
            </div>
            <div className="coffee-cup"><span /></div>
          </div>
        )}
        {!showImage && project.visual === 'ppdb' && (
          <div className="ppdb-layout">
            <small>PORTAL RESMI PPDB</small>
            <span>PPDB SMP<br />TERPADU</span>
            <div className="ppdb-stats">
              <div><strong>45</strong><small>Sekolah</small></div>
              <div><strong>2</strong><small>Jalur</small></div>
              <div><strong>24/7</strong><small>Pantauan</small></div>
            </div>
          </div>
        )}
        {!showImage && project.visual === 'chatbot' && (
          <div className="chatbot-layout">
            <div className="chatbot-header">
              <small>RAG · PGVECTOR · GEMINI</small>
              <span className="chatbot-status">IN PROGRESS</span>
            </div>
            <div className="chatbot-thread">
              <div className="chat-bubble chat-bubble--user">
                <i /><i />
              </div>
              <div className="chat-bubble chat-bubble--ai">
                <span>VECTOR MATCH · CONTEXT READY</span>
                <i /><i /><i />
              </div>
            </div>
            <div className="chatbot-composer">
              <span className="chatbot-handoff">WA HANDOFF</span>
              <span className="chatbot-send" aria-hidden="true" />
            </div>
          </div>
        )}
      </div>
      {!isModal && (
        <span className="project-open-pill" aria-hidden="true">
          <ArrowUpRight size={13} strokeWidth={2} /> OPEN PROJECT
        </span>
      )}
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
    <div
      className="modal-backdrop"
      role="presentation"
      data-lenis-prevent
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" type="button" aria-label="Tutup detail proyek" onClick={onClose}>
          <X size={18} strokeWidth={1.75} />
        </button>
        <p className="modal-meta">{project.category} · {project.year} · PROYEK {project.number}</p>
        <h2 id="modal-title">{project.title}</h2>
        <p className="modal-overview">{project.overview}</p>

        <div className="modal-preview-frame">
          <ProjectVisual project={project} isModal />
        </div>

        <div className="modal-section">
          <h3>TENTANG PROJEK</h3>
          <p>{project.description}</p>
          <div className="modal-columns">
            <div>
              <h4>Tantangan</h4>
              <p>{project.problem}</p>
            </div>
            <div>
              <h4>Pendekatan</h4>
              <p>{project.solution}</p>
            </div>
          </div>
        </div>

        <div className="modal-section">
          <h3>FITUR UTAMA</h3>
          <ul className="modal-features-list">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h3>TEKNOLOGI YANG DIGUNAKAN</h3>
          <div className="tag-row">
            {project.stack.map((item) => (
              <span className="tech-tag tech-tag--strong" key={item}>{item}</span>
            ))}
          </div>
        </div>

        <div className="modal-bottom">
          <a className="button button-dark modal-cta" href="#kontak" onClick={onClose}>
            DISKUSIKAN PROJEK SERUPA <ArrowUpRight size={15} strokeWidth={1.75} />
          </a>
          <div className="modal-links">
            {project.live && (
              <a className="button button-light modal-link-button" href={project.live} target="_blank" rel="noreferrer">
                <Globe size={14} strokeWidth={1.75} /> Live preview <ArrowUpRight size={14} strokeWidth={1.75} />
              </a>
            )}
            {project.repo && (
              <a className="button button-light modal-link-button" href={project.repo} target="_blank" rel="noreferrer">
                <GitBranch size={14} strokeWidth={1.75} /> Repository <ArrowUpRight size={14} strokeWidth={1.75} />
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default function Projects() {
  const [active, setActive] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [resetTick, setResetTick] = useState(0)
  const dragStartRef = useRef(null)
  const didDragRef = useRef(false)

  useEffect(() => {
    if (isHovered || isDragging || selectedProject !== null) return undefined
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % projects.length)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [isHovered, isDragging, selectedProject, resetTick])

  const resetTimer = () => setResetTick((tick) => tick + 1)

  const move = (direction) => {
    setActive((current) => (current + direction + projects.length) % projects.length)
    resetTimer()
  }

  const handlePointerDown = (event) => {
    dragStartRef.current = event.clientX
    didDragRef.current = false
    setIsDragging(true)
  }

  const handlePointerMove = (event) => {
    if (dragStartRef.current === null) return
    if (Math.abs(event.clientX - dragStartRef.current) > 14) {
      didDragRef.current = true
    }
  }

  const finishDrag = (event) => {
    if (dragStartRef.current === null) return
    const distance = event.clientX - dragStartRef.current
    if (Math.abs(distance) > 45) {
      didDragRef.current = true
      setActive((current) => (current + (distance < 0 ? 1 : -1) + projects.length) % projects.length)
    }
    dragStartRef.current = null
    setIsDragging(false)
    resetTimer()
  }

  const cancelDrag = () => {
    if (dragStartRef.current === null && !isDragging) return
    dragStartRef.current = null
    didDragRef.current = false
    setIsDragging(false)
    resetTimer()
  }

  const handleCardAction = (project, index, isCenter) => {
    if (didDragRef.current) {
      didDragRef.current = false
      return
    }
    if (isCenter) {
      setSelectedProject(project)
    } else {
      setActive(index)
      resetTimer()
    }
  }

  return (
    <section className="content-section projects-section" id="karya" aria-labelledby="projects-title">
      <div className="portfolio-shell">
        <div className="section-heading-row">
          <div>
            <p className="section-eyebrow">
              <span>03</span>
              <span className="eyebrow-line" aria-hidden="true" />
              <span>KARYA PILIHAN</span>
            </p>
            <h2 className="section-title" id="projects-title">Koleksi <em>Proyek Saya.</em></h2>
          </div>
          <p>Putar atau geser kartu 3D di bawah ini untuk menjelajahi proyek yang saya kerjakan. Klik kartu utama untuk membuka rincian studi kasusnya.</p>
        </div>
      </div>

      <div
        className="project-carousel"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          className="project-stage"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={cancelDrag}
          onPointerLeave={cancelDrag}
        >
          {projects.map((project, index) => {
            const offset = (index - active + projects.length) % projects.length
            const position = offset === 0 ? 'center' : offset === 1 ? 'right' : 'left'
            const isCenter = position === 'center'
            return (
              <article className={`project-card position-${position}`} key={project.number}>
                <button
                  className="project-card-trigger"
                  type="button"
                  aria-label={isCenter ? `Buka detail ${project.title}` : `Tampilkan ${project.title}`}
                  onClick={() => handleCardAction(project, index, isCenter)}
                >
                  <ProjectVisual project={project} />
                  <div className="project-card-content">
                    <div className="project-category-row">
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tag-row">
                      {project.stack.map((item) => (
                        <span className="tech-tag" key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                </button>
              </article>
            )
          })}
        </div>

        <div className="carousel-controls">
          <div className="carousel-nav-cluster">
            <button className="circular-carousel-arrow" type="button" aria-label="Proyek sebelumnya" onClick={() => move(-1)}>
              <ArrowLeft size={17} strokeWidth={1.75} />
            </button>
            <span className="carousel-counter">
              <strong>{String(active + 1).padStart(2, '0')}</strong> <i>/</i> {String(projects.length).padStart(2, '0')}
            </span>
            <button className="circular-carousel-arrow" type="button" aria-label="Proyek berikutnya" onClick={() => move(1)}>
              <ArrowRight size={17} strokeWidth={1.75} />
            </button>
          </div>
          <span className="carousel-instruction">
            <MoveHorizontal size={14} strokeWidth={1.75} /> GESER ATAU GUNAKAN PANAH UNTUK EXPLORE
          </span>
        </div>
      </div>

      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  )
}
