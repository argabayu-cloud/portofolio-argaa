import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { contact, navigation } from '../data/portfolioData'

export default function Navbar({ onNavigate }) {
  const [activeId, setActiveId] = useState('#tentang')
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const isManualScrollingRef = useRef(false)
  const manualScrollTimerRef = useRef(null)

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24)
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })

    const sections = navigation
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScrollingRef.current) return
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveId(`#${visible.target.id}`)
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0, 0.1, 0.3, 0.6] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => {
      window.removeEventListener('scroll', updateScrollState)
      observer.disconnect()
      window.clearTimeout(manualScrollTimerRef.current)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)
  const handleNavigationClick = (event, href) => {
    event.preventDefault()
    setActiveId(href)
    isManualScrollingRef.current = true
    window.clearTimeout(manualScrollTimerRef.current)
    manualScrollTimerRef.current = window.setTimeout(() => {
      isManualScrollingRef.current = false
    }, 1300)
    onNavigate(href)
    closeMenu()
  }

  return (
    <header className={`site-header${isScrolled ? ' site-header--scrolled' : ''}`}>
      <div className="nav-shell navbar-inner portfolio-shell">
        <a className="brand-group" href="#beranda" aria-label="Arga, ke beranda" onClick={closeMenu}>
          <span className="brand-monogram">A</span>
          <span className="brand-copy"><strong>ARGA.</strong><small>DEVELOPER</small></span>
        </a>
        <nav id="primary-navigation" className={`nav-pill-group${menuOpen ? ' is-open' : ''}`} aria-label="Navigasi utama">
          <div className="mobile-drawer-header">
            <span>MENU NAVIGASI</span>
            <strong>ARGA BAYU RAMADHAN</strong>
          </div>
          {navigation.map(({ label, href }) => (
            <a key={href} href={href} className={`nav-link${activeId === href ? ' is-active' : ''}`} aria-current={activeId === href ? 'page' : undefined} onClick={(event) => handleNavigationClick(event, href)}>{label}</a>
          ))}
          <div className="mobile-drawer-footer">
            <span>HUBUNGI LANGSUNG</span>
            <a href={`mailto:${contact.email}`} onClick={closeMenu}>{contact.email}</a>
          </div>
        </nav>
        <div className="nav-actions">
          <a className="button button-dark nav-contact" href="#kontak">Hubungi <ArrowUpRight size={15} strokeWidth={1.75} /></a>
          <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? 'Tutup navigasi' : 'Buka navigasi'} aria-controls="primary-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>
        </div>
      </div>
    </header>
  )
}
