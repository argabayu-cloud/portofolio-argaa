import { useEffect } from 'react'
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
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true })
    let frameId
    const animate = (time) => {
      lenis.raf(time)
      frameId = window.requestAnimationFrame(animate)
    }
    frameId = window.requestAnimationFrame(animate)

    const handleAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]')
      if (!anchor || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const target = document.querySelector(anchor.getAttribute('href'))
      if (!target) return
      event.preventDefault()
      lenis.scrollTo(target, { offset: -88 })
      window.history.replaceState(null, '', anchor.getAttribute('href'))
    }
    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      window.cancelAnimationFrame(frameId)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <Preloader />
      <Navbar />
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
