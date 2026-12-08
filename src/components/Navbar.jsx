import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navigation } from '../data/portfolioData'

export default function Navbar() {
  const [active, setActive] = useState('#tentang')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-24% 0px -62% 0px', threshold: [0, 0.1, 0.3, 0.6] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand-lockup" href="#beranda" aria-label="Arga, ke beranda" onClick={closeMenu}>
          <span className="brand-mark">A</span>
          <span className="brand-copy"><strong>ARGA.</strong><small>DEVELOPER</small></span>
        </a>
        <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? 'Tutup navigasi' : 'Buka navigasi'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
        </button>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Navigasi utama">
          {navigation.map(({ label, href }) => (
            <a key={href} href={href} className={active === href ? 'is-active' : ''} onClick={closeMenu}>{label}</a>
          ))}
          <a className="mobile-contact-link" href="#kontak" onClick={closeMenu}>Hubungi <ArrowUpRight size={15} strokeWidth={1.75} /></a>
        </nav>
        <a className="button button-dark nav-contact" href="#kontak">Hubungi <ArrowUpRight size={15} strokeWidth={1.75} /></a>
      </div>
    </header>
  )
}
