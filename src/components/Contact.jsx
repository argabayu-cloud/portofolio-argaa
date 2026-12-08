import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Mail } from 'lucide-react'
import { contact } from '../data/portfolioData'

const icons = { email: Mail, github: Github, linkedin: Linkedin, instagram: Instagram }

export default function Contact() {
  const [copyState, setCopyState] = useState('Salin alamat')
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopyState('Alamat tersalin')
    } catch {
      setCopyState('Salin manual: ' + contact.email)
    }
  }

  return (
    <section className="content-section contact-section page-wrap" id="kontak" aria-labelledby="contact-title">
      <div className="contact-panel">
        <p className="section-eyebrow"><span>07</span> — KONTAK · MARI KERJA SAMA</p>
        <div className="contact-copy">
          <h2 className="section-title" id="contact-title">Punya Rencana Projek?<br />Mari Bicara.</h2>
          <p>Ceritakan kebutuhan dan tujuan yang ingin dicapai. Kita bisa mulai dengan membahas ruang lingkup dan langkah teknis yang paling sesuai.</p>
        </div>
        <div className="contact-actions">
          <a className="button button-dark" href={`mailto:${contact.email}`}>Kirim email langsung <ArrowUpRight size={16} strokeWidth={1.75} /></a>
          <a className="button button-whatsapp" href={contact.whatsapp} target="_blank" rel="noreferrer">Chat lewat WhatsApp <ArrowUpRight size={16} strokeWidth={1.75} /></a>
        </div>
      </div>
      <div className="contact-channels">
        {contact.channels.map((channel) => {
          const Icon = icons[channel.type] || ArrowUpRight
          const isEmail = channel.type === 'email'
          return (
            <article className="contact-channel" key={channel.label}>
              <div className="channel-top"><span>{channel.label}</span>{isEmail ? <Icon size={17} strokeWidth={1.75} /> : <ArrowUpRight size={16} strokeWidth={1.75} />}</div>
              {isEmail ? <button className="channel-value copy-button" type="button" onClick={copyEmail}>{copyState === 'Alamat tersalin' ? <Check size={14} strokeWidth={1.75} /> : <Copy size={14} strokeWidth={1.75} />}<span>{channel.value}</span></button> : <a className="channel-value" href={channel.href} target="_blank" rel="noreferrer"><Icon size={14} strokeWidth={1.75} /><span>{channel.value}</span></a>}
              {isEmail && <span className="copy-feedback" aria-live="polite">{copyState}</span>}
            </article>
          )
        })}
      </div>
    </section>
  )
}
