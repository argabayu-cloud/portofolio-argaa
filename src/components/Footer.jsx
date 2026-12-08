import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { navigation, contact } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="site-footer portfolio-shell">
      <div className="footer-grid">
        <div className="footer-brand"><a className="footer-wordmark" href="#beranda">ARGA<span>.</span></a><p>Pengembang web dan sistem digital dari Bandar Lampung.</p></div>
        <div className="footer-links-group">
          <div className="footer-column"><span className="footer-heading">HALAMAN</span><a href="#tentang">Tentang saya</a><a href="#keahlian">Keahlian</a><a href="#karya">Karya pilihan</a></div>
          <div className="footer-column"><span className="footer-heading">NAVIGASI</span>{navigation.slice(3).map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}<a href="#kontak">Kontak</a></div>
          <div className="footer-column"><span className="footer-heading">MEDIA SOSIAL</span><a href={contact.channels[1].href} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} strokeWidth={1.75} /></a><a href={contact.channels[2].href} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} strokeWidth={1.75} /></a><a href={contact.channels[3].href} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} strokeWidth={1.75} /></a></div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} ARGA BAYU RAMADHAN</span>
        <a className="footer-back-to-top" href="#beranda">KEMBALI KE ATAS <ArrowUp size={14} strokeWidth={1.75} /></a>
        <span>VERSION 2.0 · BUILT WITH REACT &amp; VITE</span>
      </div>
    </footer>
  )
}
