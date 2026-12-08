import { useEffect, useState } from 'react'

export default function Preloader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1270)
    return () => window.clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div className="preloader" role="status" aria-label="Memuat portofolio">
      <div className="preloader-mark">A<span className="preloader-dot" /></div>
      <div className="preloader-progress"><span /></div>
      <p>OPENING PORTFOLIO &amp; SYSTEMS...</p>
    </div>
  )
}
