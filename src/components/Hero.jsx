import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'

function drawArtwork(context, canvas, alternate = false) {
  const width = canvas.width
  const height = canvas.height
  context.clearRect(0, 0, width, height)
  context.fillStyle = alternate ? '#d9c8a9' : '#d8d8d4'
  context.fillRect(0, 0, width, height)
  context.fillStyle = alternate ? '#c9963b' : '#b5b6b1'
  context.beginPath()
  context.arc(width * 0.74, height * 0.2, width * 0.19, 0, Math.PI * 2)
  context.fill()
  context.fillStyle = alternate ? '#20221f' : '#777c78'
  context.beginPath()
  context.ellipse(width * 0.5, height * 0.92, width * 0.39, height * 0.42, 0, Math.PI, 0)
  context.fill()
  context.fillStyle = alternate ? '#c9a783' : '#c3a78e'
  context.beginPath()
  context.ellipse(width * 0.5, height * 0.47, width * 0.19, height * 0.23, 0, 0, Math.PI * 2)
  context.fill()
  context.fillStyle = '#242623'
  context.beginPath()
  context.ellipse(width * 0.5, height * 0.39, width * 0.2, height * 0.16, 0, Math.PI, 0)
  context.fill()
  context.fillRect(width * 0.31, height * 0.39, width * 0.38, height * 0.055)
  context.fillStyle = alternate ? '#e4dfd4' : '#303330'
  context.fillRect(width * 0.08, height * 0.77, width * 0.18, height * 0.015)
  context.font = `600 ${Math.max(11, width * 0.035)}px monospace`
  context.fillText(alternate ? 'FIELD NOTES / 02' : 'ARGA / STUDY 01', width * 0.08, height * 0.83)
  context.fillStyle = 'rgba(255,255,255,.18)'
  for (let x = 0; x < width; x += 16) context.fillRect(x, 0, 1, height)
}

export default function Hero() {
  const canvasRef = useRef(null)
  const drawingRef = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const render = () => {
      const bounds = canvas.getBoundingClientRect()
      const ratio = window.devicePixelRatio || 1
      canvas.width = bounds.width * ratio
      canvas.height = bounds.height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      const scratchCanvas = { width: bounds.width, height: bounds.height }
      drawArtwork(context, scratchCanvas)
      context.globalCompositeOperation = 'source-over'
      context.fillStyle = 'rgba(20, 20, 20, .84)'
      context.fillRect(0, 0, bounds.width, bounds.height)
      context.fillStyle = '#c9963b'
      context.fillRect(bounds.width * 0.08, bounds.height * 0.1, bounds.width * 0.24, 3)
      context.fillStyle = '#f1f1f1'
      context.font = `600 ${Math.max(12, bounds.width * 0.045)}px monospace`
      context.fillText('SCRATCH TO REVEAL', bounds.width * 0.08, bounds.height * 0.17)
      drawArtwork(context, { width: bounds.width, height: bounds.height })
      context.globalCompositeOperation = 'source-over'
      context.fillStyle = 'rgba(20, 20, 20, .78)'
      context.fillRect(0, 0, bounds.width, bounds.height)
      context.fillStyle = '#c9963b'
      context.fillRect(bounds.width * 0.08, bounds.height * 0.1, bounds.width * 0.24, 3)
      context.fillStyle = '#f1f1f1'
      context.font = `600 ${Math.max(12, bounds.width * 0.045)}px monospace`
      context.fillText('SCRATCH TO REVEAL', bounds.width * 0.08, bounds.height * 0.17)
    }
    render()
    const observer = new ResizeObserver(render)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [])

  const scratch = (event) => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const bounds = canvas.getBoundingClientRect()
    const ratio = window.devicePixelRatio || 1
    const x = (event.clientX - bounds.left) * ratio
    const y = (event.clientY - bounds.top) * ratio
    if (event.type === 'pointerdown') {
      drawingRef.current = true
      canvas.setPointerCapture(event.pointerId)
    }
    if (!drawingRef.current) return
    context.globalCompositeOperation = 'destination-out'
    context.beginPath()
    context.arc(x, y, 34 * ratio, 0, Math.PI * 2)
    context.fill()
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
            <div className="portrait-canvas-wrap">
              <canvas ref={canvasRef} aria-label="Bidik dan geser untuk menghapus lapisan gambar" onPointerDown={scratch} onPointerMove={scratch} onPointerUp={() => { drawingRef.current = false }} onPointerCancel={() => { drawingRef.current = false }} />
              <span className="portrait-index">BR / 2026</span>
            </div>
            <div className="portrait-caption"><span className="scratch-dot" /> Scratch foto <span>GESER UNTUK MEMBUKA</span></div>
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
