import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

export default function ServiceCard({ service, index }) {
  const Icon = service.icon
  return (
    <Reveal as="article" delay={index * 0.08} className="h-full">
      <a
        href="#contact"
        data-type={service.type}
        onClick={() => window.dispatchEvent(new CustomEvent('prefill-type', { detail: service.type }))}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white/60 p-7 transition-colors duration-500 hover:border-pale hover:bg-forest sm:p-8"
      >
        <span className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-pale transition-transform duration-700 ease-out-expo group-hover:scale-[3]" aria-hidden="true" />
        <div className="relative">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-forest text-pale transition-colors duration-500 group-hover:bg-pale group-hover:text-forest">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <h3 className="mt-16 text-2xl font-extrabold tracking-tight text-forest transition-colors duration-500 group-hover:text-paper">{service.title}</h3>
          <p className="mt-3 leading-relaxed text-forest/70 transition-colors duration-500 group-hover:text-paper/75">{service.description}</p>
        </div>
        <span className="relative mt-8 inline-flex items-center gap-2 text-sm font-bold text-olive transition-colors duration-500 group-hover:text-pale">
          {service.cta}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
        </span>
      </a>
    </Reveal>
  )
}
