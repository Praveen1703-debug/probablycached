import { useState } from 'react'
import { Check, Code2 } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { site } from '../config/site'

const points = [
  'Practical solutions instead of unnecessary complexity',
  'Clear communication at every step',
  'Thoughtful, considered design',
  'Responsive development for every screen',
  'Transparent scope and pricing',
  'Websites designed around real business needs',
]

export default function About() {
  const [photoUnavailable, setPhotoUnavailable] = useState(false)
  const initials = site.founder.split(/\s+/).map((part) => part[0]).join('').slice(0, 2)

  return (
    <section id="about" className="bg-pale/45 py-24 lg:py-32">
      <div className="mx-auto grid grid-cols-1 max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 rotate-3 rounded-[2.5rem] border border-olive/25" aria-hidden="true" />
            <div className="relative rotate-[-2deg] rounded-[2rem] border border-forest/10 bg-paper p-3 shadow-[0_30px_70px_-35px_rgba(20,32,12,0.5)] transition-transform duration-500 hover:rotate-0">
              <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-sage via-pale to-olive">
                {site.founderPhoto && !photoUnavailable ? (
                  <img
                    src={site.founderPhoto}
                    alt={`Portrait of ${site.founder}`}
                    className="absolute inset-0 h-full w-full object-cover"
                    onError={() => setPhotoUnavailable(true)}
                  />
                ) : (
                  <span className="select-none text-8xl font-extrabold tracking-[-0.08em] text-forest/75 sm:text-9xl" aria-hidden="true">{initials}</span>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest/90 via-forest/65 to-transparent px-5 pb-5 pt-20 text-paper">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-pale">Founder · Student developer</p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{site.founder}</h3>
                </div>
                <span className="absolute right-4 top-4 rounded-full border border-white/50 bg-paper/85 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-forest">ProbablyCached</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <SectionHeading label="A Little About Us" title="Good websites should be within reach." />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-forest/75">
              ProbablyCached is an independent studio founded by {site.founder}. As a student developer, the founder focuses on helping small businesses, local brands, and startups establish a credible online presence with practical websites built without unnecessary complexity.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="font-bold text-forest">{site.founderRole}</p>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="ulink inline-flex items-center gap-2 font-bold text-forest">
              <Code2 className="h-4 w-4" aria-hidden="true" />
              View GitHub profile
            </a>
          </Reveal>
          <ul className="mt-9 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal as="li" key={p} delay={0.12 + i * 0.06} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest text-pale"><Check className="h-3.5 w-3.5" aria-hidden="true" /></span>
                <span className="font-semibold leading-snug">{p}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.4} className="mt-11">
            <Button href="#contact" arrow>Let&rsquo;s Talk About Your Project</Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
