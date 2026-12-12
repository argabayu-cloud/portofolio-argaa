import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { contact, navigation } from '../data/portfolioData'

const mobileNavigation = [
  { label: 'Beranda', href: '#beranda' },
  ...navigation,
  { label: 'Kontak', href: '#kontak' },
]

export default function Navbar({ onNavigate }) {
  const [activeId, setActiveId] = useState('#beranda')
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const isManualScrollingRef = useRef(false)
  const manualScrollTimerRef = useRef(null)

  useEffect(() => {
    const trackedIds = mobileNavigation.map(({ href }) => href)

    const computeActiveSection = () => {
      setIsScrolled(window.scrollY > 24)
      if (isManualScrollingRef.current) return
      if (window.scrollY < 140) {
        setActiveId('#beranda')
        return
      }
      const probeY = window.innerHeight * 0.38
      let current = '#beranda'
      for (const href of trackedIds) {
        const el = document.querySelector(href)
        if (!el) continue
        if (el.getBoundingClientRect().top <= probeY) {
          current = href
        }
      }
      setActiveId(current)
    }

    const sections = trackedIds
      .map((href) => document.querySelector(href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      () => {
        if (!isManualScrollingRef.current) computeActiveSection()
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0, 0.15, 0.4] },
    )

    sections.forEach((section) => observer.observe(section))
    computeActiveSection()
    window.addEventListener('scroll', computeActiveSection, { passive: true })
    window.addEventListener('resize', computeActiveSection)

    return () => {
      window.removeEventListener('scroll', computeActiveSection)
      window.removeEventListener('resize', computeActiveSection)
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
    }, 1250)
    onNavigate(href)
    closeMenu()
  }

  return (
    <>
      <header className={`site-header${isScrolled ? ' site-header--scrolled' : ''}${menuOpen ? ' site-header--menu-open' : ''}`}>
        <div className="nav-shell navbar-inner portfolio-shell">
          <a className="brand-group" href="#beranda" aria-label="Arga, ke beranda" onClick={(event) => handleNavigationClick(event, '#beranda')}>
            <span className="brand-monogram">A</span>
            <span className="brand-copy">
              <strong>ARGA<span className="brand-dot">.</span></strong>
              <small>DEVELOPER</small>
            </span>
          </a>
          <nav className="nav-pill-group" aria-label="Navigasi utama">
            {navigation.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className={`nav-link${activeId === href ? ' is-active' : ''}`}
                aria-current={activeId === href ? 'page' : undefined}
                onClick={(event) => handleNavigationClick(event, href)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="button button-dark nav-contact" href="#kontak" onClick={(event) => handleNavigationClick(event, '#kontak')}>
              Hubungi <ArrowUpRight size={14} strokeWidth={1.75} />
            </a>
            <button
              className={`mobile-menu-toggle${menuOpen ? ' is-open' : ''}`}
              type="button"
              aria-label={menuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
              aria-controls="mobile-navigation-drawer"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={19} strokeWidth={1.75} /> : <Menu size={19} strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
        data-lenis-prevent
      >
        <div className="mobile-drawer-header">
          <span>MENU NAVIGASI</span>
          <strong>ARGA BAYU RAMADHAN</strong>
        </div>
        <nav className="mobile-drawer-nav" aria-label="Navigasi seluler">
          {mobileNavigation.map(({ label, href }, index) => (
            <a
              key={href}
              href={href}
              className={`mobile-drawer-link${activeId === href ? ' is-active' : ''}`}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(event) => handleNavigationClick(event, href)}
            >
              <span className="mobile-drawer-num">{String(index + 1).padStart(2, '0')}</span>
              <span className="mobile-drawer-label">{label}</span>
              <ArrowUpRight className="mobile-drawer-arrow" size={18} strokeWidth={1.75} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div className="mobile-drawer-footer">
          <span>TEKNOLOGI INFORMASI · BANDAR LAMPUNG</span>
          <a href={`mailto:${contact.email}`} tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>{contact.email}</a>
        </div>
      </div>
    </>
  )
}
