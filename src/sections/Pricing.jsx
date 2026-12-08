import { Check, Info } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { pricing } from '../data/pricing'

export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading label="Straightforward Pricing" title="A website that fits your next step." />

      <div className="mt-14 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
        {pricing.map((p, i) => {
          const dark = p.featured
          return (
            <Reveal as="article" key={p.name} delay={i * 0.1} className="h-full">
              <div className={`group flex h-full flex-col rounded-[2rem] p-8 transition-transform duration-700 ease-out-expo hover:-translate-y-1.5 ${dark ? 'on-dark bg-forest text-paper' : 'border border-forest/10 bg-white/70'}`}>
                <h3 className={`text-sm font-bold uppercase tracking-[0.18em] ${dark ? 'text-sage' : 'text-olive'}`}>{p.name}</h3>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className={`text-sm font-semibold ${dark ? 'text-paper/60' : 'text-forest/55'}`}>from</span>
                  <span className="display text-5xl font-extrabold">{p.price}</span>
                </p>
                <p className={`mt-4 leading-relaxed ${dark ? 'text-paper/70' : 'text-forest/70'}`}>{p.blurb}</p>
                <ul className="mt-8 flex-1 space-y-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[0.95rem] font-semibold">
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${dark ? 'text-pale' : 'text-olive'}`} aria-hidden="true" />{f}
                    </li>
                  ))}
                </ul>
                <Button
                  href="#contact"
                  variant={dark ? 'pale' : 'dark'}
                  arrow
                  className="mt-10 w-full justify-center"
                  onClick={() => window.dispatchEvent(new CustomEvent('prefill-type', { detail: p.type }))}
                >
                  Get a quote
                </Button>
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal delay={0.2} className="mt-8 flex gap-3 rounded-2xl border border-forest/10 bg-pale/50 p-5 text-sm leading-relaxed text-forest/75">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-olive" aria-hidden="true" />
        <p>
          These are example starting prices, not fixed quotations. Your final quotation depends on scope. Domains, hosting, paid integrations, and ongoing maintenance may cost extra, and we list them clearly before you commit.
        </p>
      </Reveal>
    </section>
  )
}
