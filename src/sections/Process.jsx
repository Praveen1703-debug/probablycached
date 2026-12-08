import SectionHeading from '../components/SectionHeading'
import { useReveal } from '../hooks/useReveal'

const steps = [
  { n: '01', title: 'Discover', text: "Understand the client's business, audience, goals, and requirements." },
  { n: '02', title: 'Plan', text: 'Agree on the design direction, features, scope, timeline, and price.' },
  { n: '03', title: 'Build', text: 'Develop the website, share previews, and collect feedback within the agreed revision limits.' },
  { n: '04', title: 'Launch', text: 'Test the website, deploy it, and provide the agreed handover and support.' },
]

export default function Process() {
  const ref = useReveal(0.25)
  return (
    <section id="process" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading label="Our Process" title="Simple from the first conversation." />

      <ol ref={ref} className="group/tl relative mt-16 grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-6">
        {/* horizontal line (desktop) */}
        <span className="absolute left-0 right-0 top-7 hidden h-px bg-forest/10 lg:block" aria-hidden="true" />
        <span className="absolute left-0 right-0 top-7 hidden h-px origin-left scale-x-0 bg-olive transition-transform duration-[2200ms] ease-out-expo group-[.is-visible]/tl:scale-x-100 lg:block" aria-hidden="true" />
        {/* vertical line (mobile) */}
        <span className="absolute bottom-4 left-7 top-4 w-px bg-forest/10 lg:hidden" aria-hidden="true" />
        <span className="absolute bottom-4 left-7 top-4 w-px origin-top scale-y-0 bg-olive transition-transform duration-[2200ms] ease-out-expo group-[.is-visible]/tl:scale-y-100 lg:hidden" aria-hidden="true" />

        {steps.map((s, i) => (
          <li
            key={s.n}
            className="relative flex gap-6 opacity-0 transition-all duration-1000 ease-out-expo group-[.is-visible]/tl:opacity-100 lg:block lg:translate-y-6 lg:group-[.is-visible]/tl:translate-y-0"
            style={{ transitionDelay: `${0.25 + i * 0.35}s` }}
          >
            <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-forest/15 bg-paper text-sm font-extrabold text-forest transition-colors duration-500 hover:border-pale hover:bg-pale">
              {s.n}
            </span>
            <div className="lg:mt-8">
              <h3 className="text-2xl font-extrabold tracking-tight">{s.title}</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-forest/70">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
