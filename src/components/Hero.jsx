import { useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'

export default function Hero() {
  const portraitRef = useRef(null)
  const [imageErrors, setImageErrors] = useState({ profile: false, reveal: false })

  const updateSpotlightPosition = (event) => {
    const portrait = portraitRef.current
    if (!portrait) return
    const bounds = portrait.getBoundingClientRect()
    const x = Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100))
    const y = Math.max(0, Math.min(100, ((event.clientY - bounds.top) / bounds.height) * 100))
    portrait.style.setProperty('--x', `${x}%`)
    portrait.style.setProperty('--y', `${y}%`)
  }

  const revealAtPointer = (event) => {
    updateSpotlightPosition(event)
    const portrait = portraitRef.current
    portrait?.classList.remove('is-pointer-moving')
    portrait?.classList.add('is-revealing')
  }

  const moveSpotlight = (event) => {
    updateSpotlightPosition(event)
    portraitRef.current?.classList.add('is-revealing', 'is-pointer-moving')
  }

  const hideSpotlight = () => {
    const portrait = portraitRef.current
    portrait?.classList.remove('is-pointer-moving')
    portrait?.classList.remove('is-revealing')
  }

  const handleTouchEnd = (event) => {
    if (event.pointerType === 'touch') hideSpotlight()
  }

  return (
    <section className="hero-section" id="beranda" aria-labelledby="hero-title">
      <span className="hero-watermark" aria-hidden="true">PORTFOLIO</span>
      <div className="hero-grid page-wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" />ARGA BAYU RAMADHAN</p>
          <h1 id="hero-title">Welcome to my <span>portfolio.</span></h1>
          <p className="hero-summary">Saya membangun produk web, sistem basis data, dan solusi digital yang berangkat dari kebutuhan nyata. Fokus pada struktur yang rapi, antarmuka yang jelas, dan implementasi yang mudah dikembangkan.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#karya">Lihat karya saya <ArrowDown size={15} strokeWidth={1.75} /></a>
            <a className="button button-light" href="#kontak">Hubungi sekarang <ArrowUpRight size={15} strokeWidth={1.75} /></a>
          </div>
          <div className="hero-index"><span>01 / 07</span><span>WEB · DATA · SYSTEMS</span></div>
        </div>
        <div className="hero-portrait">
          <div className="portrait-frame">
            <div
              ref={portraitRef}
              className="portrait-interaction"
              onPointerEnter={revealAtPointer}
              onPointerMove={moveSpotlight}
              onPointerLeave={hideSpotlight}
              onPointerDown={revealAtPointer}
              onPointerUp={handleTouchEnd}
              onPointerCancel={hideSpotlight}
              aria-label="Foto profil interaktif"
            >
              {imageErrors.profile ? (
                <div className="portrait-fallback portrait-fallback-base" role="img" aria-label="Ilustrasi profil Arga">
                  <span>AR</span><small>ARGA BAYU RAMADHAN</small>
                </div>
              ) : (
                <img
                  className="portrait-image"
                  src="/profile.jpeg"
                  alt="Potret Arga Bayu Ramadhan"
                  onError={() => setImageErrors((errors) => ({ ...errors, profile: true }))}
                />
              )}
              <div className="portrait-reveal">
                {imageErrors.reveal ? (
                  <div className="portrait-fallback portrait-fallback-reveal" role="img" aria-label="Ilustrasi alternatif">
                    <span>AR</span><small>ALTERNATE VIEW</small>
                  </div>
                ) : (
                  <img
                    className="portrait-image"
                    src="/spiderman.jpg"
                    alt="Gambar alternatif Spider-Man"
                    onError={() => setImageErrors((errors) => ({ ...errors, reveal: true }))}
                  />
                )}
              </div>
            </div>
            <div className="portrait-caption"><span>Sentuh foto</span></div>
          </div>
        </div>
      </div>
      <div className="hero-meta page-wrap">
        <span><MapPin size={15} strokeWidth={1.75} /> Bandar Lampung, Indonesia</span>
        <span>EKSPLORASI TEKNOLOGI MODERN <span className="meta-rule" /></span>
      </div>
    </section>
  )
}
