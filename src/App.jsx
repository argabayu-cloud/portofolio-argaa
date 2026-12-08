import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Services from './components/Services'
import Languages from './components/Languages'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './styles/shell.css'
import './styles/hero.css'
import './styles/sections.css'
import './styles/projects.css'
import './styles/contact-footer.css'

export default function App() {
  const lenisRef = useRef(null)
  const scrollProgressRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true })
    lenisRef.current = lenis
    let frameId
    const animate = (time) => {
      lenis.raf(time)
      frameId = window.requestAnimationFrame(animate)
    }
    frameId = window.requestAnimationFrame(animate)

    const handleAnchorClick = (event) => {
      if (!(event.target instanceof Element)) return
      const anchor = event.target.closest('a[href^="#"]')
      if (!anchor || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const target = document.querySelector(anchor.getAttribute('href'))
      if (!target) return
      event.preventDefault()
      lenis.scrollTo(target, { offset: -88, duration: 1.1 })
      window.history.replaceState(null, '', anchor.getAttribute('href'))
    }
    const updateScrollProgress = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0
      const boundedProgress = Math.max(0, Math.min(progress, 1))
      scrollProgressRef.current?.style.setProperty('transform', `scaleX(${boundedProgress})`)
    }

    document.addEventListener('click', handleAnchorClick)
    window.addEventListener('scroll', updateScrollProgress, { passive: true })
    window.addEventListener('resize', updateScrollProgress)
    updateScrollProgress()

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      window.removeEventListener('scroll', updateScrollProgress)
      window.removeEventListener('resize', updateScrollProgress)
      window.cancelAnimationFrame(frameId)
      lenisRef.current = null
      lenis.destroy()
    }
  }, [])

  const handleNavigate = (href) => {
    const target = document.querySelector(href)
    if (!target || !lenisRef.current) return
    lenisRef.current.scrollTo(target, { offset: -88, duration: 1.1 })
    window.history.replaceState(null, '', href)
  }

  return (
    <>
      <Preloader />
      <div className="scroll-progress" aria-hidden="true">
        <span ref={scrollProgressRef} className="scroll-progress__bar" />
      </div>
      <Navbar onNavigate={handleNavigate} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Services />
        <Languages />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
