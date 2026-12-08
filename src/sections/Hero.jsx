import { useEffect, useRef } from 'react'
import Button from '../components/Button'
import { ClinicMockup, BoutiqueMockup, CreativeMockup } from '../components/mockups/Mockups'

const lines = ['Your business', 'deserves a', 'better website.']

function Badge() {
  return (
    <div className="pop-in absolute -left-2 top-[46%] z-40 hidden h-28 w-28 sm:block" style={{ '--d': '1.5s' }} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="h-full w-full animate-spin [animation-duration:28s]">
        <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
        <circle cx="60" cy="60" r="58" fill="#14200C" />
        <text fontSize="9.4" fontWeight="800" letterSpacing="2.6" fill="#DAE3B7">
          <textPath href="#circ">INDEPENDENT · WEB · STUDIO · </textPath>
        </text>
        <circle cx="60" cy="60" r="14" fill="#98A164" />
        <path d="M60 52a8 8 0 1 0 8 8h-8z" fill="#14200C" />
      </svg>
    </div>
  )
}

export default function Hero() {
  const stage = useRef(null)

  // Pointer parallax: sets --mx / --my (−1…1) on the stage. Skipped for touch and reduced motion.
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduced) return
    let raf = 0
    const onMove = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
        el.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
      })
    }
    const onLeave = () => { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0) }
    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove); document.removeEventListener('pointerleave', onLeave) }
  }, [])

  const layer = (depth) => ({
    transform: `translate3d(calc(var(--mx, 0) * ${depth}px), calc(var(--my, 0) * ${depth * 0.7}px), 0)`,
    transition: 'transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
  })

  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28">
      {/* organic backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="drift absolute -right-32 top-10 h-[34rem] w-[34rem] rounded-[58%_42%_63%_37%/45%_55%_45%_55%] bg-pale/60" style={{ '--t': '14s' }} />
        <div className="drift absolute -left-24 bottom-0 h-72 w-72 rounded-[40%_60%_35%_65%/55%_45%_55%_45%] bg-pale/40" style={{ '--t': '11s', '--d': '-3s' }} />
      </div>

      <div className="relative mx-auto grid grid-cols-1 max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <p className="fade-up mb-7 inline-flex items-center gap-3 rounded-full border border-forest/15 bg-paper/70 py-2 pl-3 pr-4 text-[11px] font-bold uppercase tracking-[0.2em] text-olive" style={{ '--d': '0.1s' }}>
            <span className="blink h-2 w-2 rounded-full bg-olive" aria-hidden="true" />
            Independent Web Development Studio
          </p>

          <h1 className="display text-[clamp(2.35rem,10vw,3.6rem)] sm:whitespace-nowrap sm:text-[clamp(3rem,5vw,5rem)] font-extrabold text-forest">
            {lines.map((l, i) => (
              <span key={l} className="line-mask"><span style={{ '--d': `${0.2 + i * 0.12}s` }}>{l}</span></span>
            ))}
          </h1>

          <p className="fade-up mt-8 max-w-md text-lg leading-relaxed text-forest/70" style={{ '--d': '0.7s' }}>
            We design and build thoughtful, high-performing websites that help small businesses stand out, earn trust, and grow online.
          </p>

          <div className="fade-up mt-9 flex flex-wrap gap-3" style={{ '--d': '0.85s' }}>
            <Button href="#contact" variant="dark" arrow>Start a Project</Button>
            <Button href="#work" variant="ghost">Explore Our Work</Button>
          </div>

          <p className="fade-up mt-10 flex items-center gap-3 text-sm font-semibold text-forest/50" style={{ '--d': '1s' }}>
            <span className="h-px w-10 bg-forest/25" aria-hidden="true" />
            Designed for ambitious small businesses.
          </p>
        </div>

        {/* mockup composition */}
        <div ref={stage} className="relative mx-auto w-full max-w-[44rem] lg:col-span-6 lg:max-w-none">
          <div className="relative aspect-[1/0.98] w-full">
            <Badge />

            <div className="absolute left-0 top-0 z-10 w-[68%] transition-[z-index] hover:z-30" style={layer(-14)}>
              <div className="pop-in group" style={{ '--r': '-3deg', '--d': '0.45s' }}>
                <div className="drift transition-transform duration-700 ease-out-expo group-hover:-translate-y-2 group-hover:scale-[1.025]" style={{ '--t': '10s' }}>
                  <div className="overflow-hidden rounded-[16px] shadow-[0_40px_70px_-30px_rgba(20,32,12,0.45)]"><ClinicMockup /></div>
                </div>
              </div>
            </div>

            <div className="absolute right-0 top-[15%] z-20 w-[64%] transition-[z-index] hover:z-30" style={layer(10)}>
              <div className="pop-in group" style={{ '--r': '2.5deg', '--d': '0.65s' }}>
                <div className="drift transition-transform duration-700 ease-out-expo group-hover:-translate-y-2 group-hover:scale-[1.025]" style={{ '--t': '12s', '--d': '-4s' }}>
                  <div className="overflow-hidden rounded-[16px] shadow-[0_40px_70px_-30px_rgba(20,32,12,0.5)]"><BoutiqueMockup /></div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 left-[10%] z-[25] w-[66%] transition-[z-index] hover:z-30" style={layer(-24)}>
              <div className="pop-in group" style={{ '--r': '-1deg', '--d': '0.85s' }}>
                <div className="drift transition-transform duration-700 ease-out-expo group-hover:-translate-y-2 group-hover:scale-[1.025]" style={{ '--t': '9s', '--d': '-2s' }}>
                  <div className="overflow-hidden rounded-[16px] shadow-[0_50px_80px_-30px_rgba(20,32,12,0.6)]"><CreativeMockup /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
