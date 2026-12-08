import { useId, useRef, useState } from 'react'
import { Plus } from 'lucide-react'

export default function FAQAccordion({ items }) {
  const [open, setOpen] = useState(0)
  const base = useId()
  const btns = useRef([])

  const onKeyDown = (e, i) => {
    const last = items.length - 1
    const target = { ArrowDown: i === last ? 0 : i + 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last }[e.key]
    if (target !== undefined) { e.preventDefault(); btns.current[target]?.focus() }
  }

  return (
    <div className="divide-y divide-forest/10 border-y border-forest/10">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q}>
            <h3>
              <button
                ref={(el) => (btns.current[i] = el)}
                type="button"
                id={`${base}-btn-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-panel-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-extrabold tracking-tight sm:text-xl"
              >
                <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1">{item.q}</span>
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-out-expo ${isOpen ? 'rotate-[135deg] border-olive bg-olive text-paper' : 'border-forest/20 group-hover:bg-pale'}`}>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div id={`${base}-panel-${i}`} role="region" aria-labelledby={`${base}-btn-${i}`} className="acc-panel" data-open={isOpen}>
              <div><p className="max-w-2xl pb-7 leading-relaxed text-forest/70">{item.a}</p></div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
