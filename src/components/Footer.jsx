import { Code2, Mail, MessageCircle } from 'lucide-react'
import Logo from './Logo'
import { site, mailtoUrl, whatsappUrl } from '../config/site'
import { services } from '../data/services'

const nav = [['Home', '#home'], ['Services', '#services'], ['Work', '#work'], ['About', '#about'], ['Pricing', '#pricing'], ['FAQ', '#faq'], ['Policies', '#policies'], ['Contact', '#contact']]

const year = new Date().getFullYear()

export default function Footer() {
  const link = 'ulink text-paper/75 transition-colors hover:text-paper'
  const head = 'mb-5 text-xs font-bold uppercase tracking-[0.2em] text-sage'
  return (
    <footer className="on-dark bg-[#0d1608] text-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm leading-relaxed text-paper/65">An independent web development studio creating affordable, professional websites for small businesses, local brands, and startups.</p>
          <div className="mt-6 flex gap-3 text-sm font-bold">
            {site.github && <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)" className="ulink inline-flex items-center gap-2 text-pale"><Code2 className="h-4 w-4" aria-hidden="true" />GitHub</a>}
            {site.linkedin && <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="ulink text-pale">LinkedIn</a>}
          </div>
        </div>
        <nav aria-label="Footer" className="md:col-span-2"><h2 className={head}>Navigate</h2><ul className="space-y-3">{nav.map(([l, h]) => <li key={l}><a href={h} className={link}>{l}</a></li>)}</ul></nav>
        <div className="md:col-span-2"><h2 className={head}>Services</h2><ul className="space-y-3">{services.map((s) => <li key={s.title}><a href="#services" className={link}>{s.title}</a></li>)}</ul></div>
        <div className="md:col-span-3">
          <h2 className={head}>Contact</h2>
          <ul className="space-y-3">
            <li><a href={mailtoUrl()} className={`${link} inline-flex items-center gap-2`}><Mail className="h-4 w-4" aria-hidden="true" />{site.email}</a></li>
            <li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-2`}><MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-6 text-sm text-paper/50 sm:flex-row sm:px-8">
          <p>&copy; {year} {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="#privacy" className={link}>Privacy</a>
            <a href="#terms" className={link}>Terms</a>
            <a href="#refunds" className={link}>Refunds</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
