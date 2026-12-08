const phrases = [
  'Thoughtful design',
  'Clean code',
  'Built for small business',
  'Made to grow',
]

export default function StudioLoop() {
  return (
    <section className="overflow-hidden border-y border-forest/10 bg-forest py-5 text-pale" aria-label="Our approach">
      <p className="sr-only">Thoughtful design, clean code, websites built for small business, made to grow.</p>
      <div className="marquee-track flex w-max" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-8 pr-8">
            {phrases.map((phrase) => (
              <span key={phrase} className="inline-flex items-center gap-8 whitespace-nowrap text-xs font-extrabold uppercase tracking-[0.2em] sm:text-sm">
                <span className="h-2 w-2 rounded-full bg-sage" />
                {phrase}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
