import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import {
  BlockEstateMockup,
  ElectionMockup,
  EduQueryMockup,
  FutureMeMockup,
  MediMateMockup,
} from './mockups/Mockups'

const previews = {
  medimate: MediMateMockup,
  blockestate: BlockEstateMockup,
  futureme: FutureMeMockup,
  eduquery: EduQueryMockup,
  election: ElectionMockup,
}

const tones = {
  medimate: { card: 'bg-pale', text: 'text-forest', sub: 'text-forest/70', chip: 'border-forest/20 text-forest/80', badge: 'bg-forest text-pale', stage: 'bg-sage/50' },
  blockestate: { card: 'bg-[#17182c] on-dark', text: 'text-white', sub: 'text-white/70', chip: 'border-white/20 text-white/80', badge: 'bg-[#c5bdff] text-[#17182c]', stage: 'bg-[#27284a]' },
  futureme: { card: 'bg-[#111827] on-dark', text: 'text-white', sub: 'text-white/70', chip: 'border-white/20 text-white/80', badge: 'bg-[#fb9a83] text-[#231b24]', stage: 'bg-[#1c2535]' },
  eduquery: { card: 'bg-[#e6f4f8]', text: 'text-[#102439]', sub: 'text-[#102439]/70', chip: 'border-[#102439]/20 text-[#102439]/80', badge: 'bg-[#102439] text-[#d2f3f5]', stage: 'bg-[#cae6ed]' },
  election: { card: 'bg-white border border-forest/10', text: 'text-forest', sub: 'text-forest/70', chip: 'border-forest/20 text-forest/80', badge: 'bg-pale text-forest', stage: 'bg-[#0b1020]' },
}

export default function ProjectCard({ project, index }) {
  const Preview = previews[project.id]
  const t = tones[project.id]
  const wide = project.span === 'lg:col-span-12'

  return (
    <Reveal as="article" delay={(index % 2) * 0.1} className={`group ${project.span}`}>
      <div className={`flex h-full flex-col overflow-hidden rounded-[2rem] p-3 sm:p-4 ${t.card} ${wide ? 'lg:flex-row lg:items-stretch' : ''}`}>
        <div className={`relative overflow-hidden rounded-[1.5rem] ${t.stage} ${wide ? 'lg:w-[58%]' : ''}`}>
          <div className="px-5 pb-0 pt-8 sm:px-9 sm:pt-10">
            <div className="origin-bottom translate-y-3 transition-transform duration-700 ease-out-expo group-hover:translate-y-0 group-hover:scale-[1.03]">
              <Preview />
            </div>
          </div>
        </div>

        <div className={`flex flex-1 flex-col justify-between gap-8 p-5 sm:p-7 ${wide ? 'lg:pl-10 lg:pr-8' : ''}`}>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${t.badge}`}>{project.status}</span>
              <span className={`text-sm font-semibold ${t.sub}`}>{project.category}</span>
            </div>
            <h3 className={`display mt-5 text-3xl font-extrabold sm:text-4xl ${t.text}`}>{project.name}</h3>
            <p className={`mt-4 max-w-md leading-relaxed ${t.sub}`}>{project.description}</p>
            <dl className={`mt-5 grid gap-3 text-sm ${t.sub}`}>
              <div><dt className="font-bold">Problem</dt><dd className="mt-1">{project.problem}</dd></div>
              <div><dt className="font-bold">Solution</dt><dd className="mt-1">{project.solution}</dd></div>
              <div><dt className="font-bold">My contribution</dt><dd className="mt-1">{project.contribution}</dd></div>
            </dl>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.name} deliverables`}>
              {project.tags.map((tag) => (
                <li key={tag} className={`rounded-full border px-3 py-1 text-xs font-semibold ${t.chip}`}>{tag}</li>
              ))}
            </ul>
          </div>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.name} source repository on GitHub (opens in a new tab)`}
            className={`ulink inline-flex w-fit items-center gap-2 font-bold ${t.text}`}
          >
            View source on GitHub <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </Reveal>
  )
}
