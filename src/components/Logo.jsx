export function LogoMark({ className = 'h-9 w-9', tone = 'dark' }) {
  const bg = tone === 'dark' ? '#14200C' : '#DAE3B7'
  const fg = tone === 'dark' ? '#DAE3B7' : '#14200C'
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <rect width="36" height="36" rx="11" fill={bg} />
      <path d="M18 8a10 10 0 1 0 10 10H18z" fill={fg} />
      <circle cx="25" cy="11" r="3.2" fill="#98A164" className="blink" />
    </svg>
  )
}

export default function Logo({ tone = 'dark' }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark tone={tone} />
      <span className={`text-[1.15rem] font-extrabold tracking-tight ${tone === 'dark' ? 'text-forest' : 'text-paper'}`}>
        Probably<span className={tone === 'dark' ? 'text-olive' : 'text-sage'}>Cached</span>
      </span>
    </span>
  )
}
