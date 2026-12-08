import Reveal from './Reveal'

export default function SectionHeading({ label, title, align = 'left', tone = 'light', className = '', children }) {
  const dark = tone === 'dark'
  return (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <Reveal>
        <p className={`mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] ${dark ? 'text-sage' : 'text-olive'} ${align === 'center' ? 'justify-center' : ''}`}>
          <span className={`h-px w-8 ${dark ? 'bg-sage' : 'bg-olive'}`} aria-hidden="true" />
          {label}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={`display text-4xl font-extrabold sm:text-5xl lg:text-[3.6rem] ${dark ? 'text-paper' : 'text-forest'}`}>{title}</h2>
      </Reveal>
      {children && (
        <Reveal delay={0.16}>
          <div className={`mt-6 text-lg leading-relaxed ${dark ? 'text-pale/80' : 'text-forest/70'}`}>{children}</div>
        </Reveal>
      )}
    </div>
  )
}
