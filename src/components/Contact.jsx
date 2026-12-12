import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from 'lucide-react'
import { contact } from '../data/portfolioData'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="content-section contact-section" id="kontak" aria-labelledby="contact-title">
      <div className="portfolio-shell">
        <div className="contact-panel">
          <p className="contact-eyebrow">KONTAK · MARI KERJA SAMA</p>
          <div className="contact-copy">
            <h2 className="section-title" id="contact-title">Punya Rencana Projek?<br /><em>Mari Bicara.</em></h2>
            <p>Ceritakan kebutuhan dan tujuan yang ingin dicapai. Kita bisa mulai dengan membahas ruang lingkup dan langkah teknis yang paling sesuai.</p>
          </div>
          <div className="contact-actions">
            <a className="button button-dark" href={`mailto:${contact.email}`}>
              <Mail size={15} strokeWidth={1.75} />
              <span>Kirim email langsung</span>
              <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>
            <a className="button button-whatsapp" href={contact.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={15} strokeWidth={1.75} />
              <span>Chat lewat WhatsApp</span>
              <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>
          </div>
          <div className="contact-channels">
            {contact.channels.map((channel) => {
              const isEmail = channel.type === 'email'
              if (isEmail) {
                return (
                  <button
                    className={`contact-channel contact-channel--button${copied ? ' is-copied' : ''}`}
                    type="button"
                    key={channel.label}
                    onClick={copyEmail}
                    aria-live="polite"
                  >
                    <div className="channel-top">
                      <span>{copied ? 'ALAMAT TERSALIN' : channel.label}</span>
                      {copied ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={1.75} />}
                    </div>
                    <strong className="channel-value">{channel.value}</strong>
                  </button>
                )
              }
              return (
                <a
                  className="contact-channel"
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="channel-top">
                    <span>{channel.label}</span>
                    <ArrowUpRight size={15} strokeWidth={1.75} />
                  </div>
                  <strong className="channel-value">{channel.value}</strong>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
