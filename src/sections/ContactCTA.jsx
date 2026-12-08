import { MessageCircle, Mail } from 'lucide-react'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import ContactForm from '../components/ContactForm'
import { site, whatsappUrl, mailtoUrl } from '../config/site'

export default function ContactCTA() {
  return (
    <section id="contact" className="on-dark grain relative overflow-hidden bg-forest py-24 text-paper lg:py-32">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] animate-spin rounded-full border border-pale/10 [animation-duration:90s]" aria-hidden="true">
        <span className="absolute left-1/2 top-0 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sage" />
      </div>
      <div className="pointer-events-none absolute -bottom-48 -left-32 h-[28rem] w-[28rem] rounded-full bg-olive/30 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid grid-cols-1 max-w-7xl items-start gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-sage"><span className="h-px w-8 bg-sage" aria-hidden="true" />Let&rsquo;s begin</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display text-4xl font-extrabold sm:text-5xl lg:text-[3.6rem]">Have a business idea? Let&rsquo;s bring it online.</h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-pale/80">Tell us what you&rsquo;re building. We&rsquo;ll figure out the right website for your next step.</p>
          </Reveal>
          <Reveal delay={0.24} className="mt-9 flex flex-wrap gap-3">
            <Button href="#project-form" variant="pale" arrow onClick={() => setTimeout(() => document.getElementById('f-name')?.focus({ preventScroll: true }), 600)}>Start Your Project</Button>
            <Button href={whatsappUrl()} variant="outlineLight" external><MessageCircle className="h-4 w-4" aria-hidden="true" />Chat on WhatsApp</Button>
          </Reveal>
          <Reveal delay={0.32} className="mt-10">
            <a href={mailtoUrl()} className="ulink inline-flex items-center gap-2.5 font-bold text-pale"><Mail className="h-4 w-4" aria-hidden="true" />{site.email}</a>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="lg:col-span-7"><ContactForm /></Reveal>
      </div>
    </section>
  )
}
