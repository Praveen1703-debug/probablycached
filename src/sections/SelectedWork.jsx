import { Code2 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
import { site } from '../config/site'

export default function SelectedWork() {
  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading label="Selected Work" title="Projects built, tested, and shared." />
        <div className="max-w-xs">
          <p className="text-sm font-medium leading-relaxed text-forest/60">
            A selection of Praveen&rsquo;s personal projects. Cover art is illustrative unless marked as a repository screenshot; check each repository for implementation details.
          </p>
          {site.github && (
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="ulink mt-4 inline-flex items-center gap-2 font-bold text-forest">
              <Code2 className="h-4 w-4" aria-hidden="true" />
              Explore GitHub
            </a>
          )}
        </div>
      </div>
      <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
      </div>
    </section>
  )
}
