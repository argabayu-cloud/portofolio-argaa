import { ArrowUp } from 'lucide-react'
import { navigation, contact } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid portfolio-shell">
        <div className="footer-brand">
          <a className="footer-wordmark" href="#beranda">ARGA<span>.</span></a>
          <p>Pengembang web dan sistem digital berbasis di Bandar Lampung, Indonesia.</p>
          <small>Fokus membangun produk web modern, skema basis data terstruktur, dan antarmuka yang nyaman digunakan.</small>
        </div>
        <div className="footer-links-group">
          <div className="footer-column">
            <span className="footer-heading">HALAMAN</span>
            <a href="#beranda">Beranda</a>
            {navigation.slice(0, 3).map((item) => (
              <a href={item.href} key={item.href}>{item.label}</a>
            ))}
          </div>
          <div className="footer-column">
            <span className="footer-heading">NAVIGASI</span>
            {navigation.slice(3).map((item) => (
              <a href={item.href} key={item.href}>{item.label}</a>
            ))}
            <a href="#kontak">Kontak</a>
          </div>
          <div className="footer-column">
            <span className="footer-heading">MEDIA SOSIAL</span>
            <a href={contact.channels[1].href} target="_blank" rel="noreferrer">GitHub</a>
            <a href={contact.channels[2].href} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={contact.channels[3].href} target="_blank" rel="noreferrer">Instagram</a>
            <a href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom portfolio-shell">
        <span>© {new Date().getFullYear()} ARGA BAYU RAMADHAN. HAK CIPTA DILINDUNGI.</span>
        <a className="footer-back-to-top" href="#beranda">
          KEMBALI KE ATAS <ArrowUp size={13} strokeWidth={2} />
        </a>
      </div>
    </footer>
  )
}
