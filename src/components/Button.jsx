import { ArrowUpRight } from 'lucide-react'

const variants = {
  dark: 'btn btn-dark',
  ghost: 'btn btn-ghost',
  pale: 'btn btn-pale',
  outlineLight: 'btn btn-outline-light',
}

/** Renders a link when `href` is given, otherwise a button. */
export default function Button({ variant = 'dark', href, children, arrow = false, className = '', external, ...rest }) {
  const cls = `${variants[variant]} ${className}`
  const content = (
    <>
      <span className="inline-flex items-center gap-2">{children}</span>
      {arrow && <ArrowUpRight className="arrow h-4 w-4" aria-hidden="true" />}
    </>
  )
  if (href) {
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  )
}
