import { useEffect, useState } from 'react'
import { Mail, MessageCircle, CircleAlert } from 'lucide-react'
import { site, mailtoUrl, whatsappUrl, isPlaceholderContact } from '../config/site'
import { websiteTypes } from '../data/services'

const budgets = ['Under ₹5,000', '₹5,000 – ₹10,000', '₹10,000 – ₹20,000', '₹20,000+', 'Not sure yet']
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const empty = { name: '', business: '', email: '', type: '', budget: '', message: '' }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!emailRe.test(v.email.trim())) e.email = 'Enter a valid email address, like name@example.com.'
  if (!v.type) e.type = 'Choose the type of website you need.'
  if (!v.budget) e.budget = 'Choose an approximate budget. “Not sure yet” is fine.'
  if (v.message.trim().length < 10) e.message = 'Tell us a little about your project (at least 10 characters).'
  return e
}

const buildMessage = (v) =>
  [
    `Name: ${v.name.trim()}`,
    v.business.trim() && `Business: ${v.business.trim()}`,
    `Email: ${v.email.trim()}`,
    `Website type: ${v.type}`,
    `Approximate budget: ${v.budget}`,
    '',
    'Project description:',
    v.message.trim(),
  ].filter((l) => l !== false).join('\n')

const field = 'w-full rounded-2xl border bg-white px-4 py-3.5 text-[0.95rem] font-medium text-forest placeholder:text-forest/35 transition-[border-color,box-shadow] duration-300 focus:border-olive focus:outline-none focus:ring-4 focus:ring-pale'

export default function ContactForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [honeypot, setHoneypot] = useState('')

  // Service and pricing cards can pre-select the website type.
  useEffect(() => {
    const onPrefill = (e) => setValues((v) => ({ ...v, type: websiteTypes.includes(e.detail) ? e.detail : v.type }))
    window.addEventListener('prefill-type', onPrefill)
    return () => window.removeEventListener('prefill-type', onPrefill)
  }, [])

  const update = (k) => (e) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched[k] || Object.keys(errors).length) setErrors(validate(next))
  }
  const blur = (k) => () => { setTouched((t) => ({ ...t, [k]: true })); setErrors(validate(values)) }

  const run = (channel) => (e) => {
    e?.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: 1, email: 1, type: 1, budget: 1, message: 1 })
    const first = Object.keys(errs)[0]
    if (first) { document.getElementById(`f-${first}`)?.focus(); setStatus({ kind: 'error', text: 'Please fix the highlighted fields and try again.' }); return }

    const body = buildMessage(values)
    if (channel === 'whatsapp') {
      window.open(whatsappUrl(`Hi ProbablyCached, I'd like to discuss a website project.\n\n${body}`), '_blank', 'noopener,noreferrer')
      setStatus({ kind: 'ok', text: 'WhatsApp should open with your enquiry ready to send. Nothing is sent until you press send there.' })
    } else {
      window.location.href = mailtoUrl(`Website enquiry: ${values.type}`, body)
      setStatus({ kind: 'ok', text: `Your email app should open with a draft. Nothing is sent until you send it. If nothing opens, write to ${site.email}.` })
    }

  }

  const submitServer = async (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: 1, email: 1, type: 1, budget: 1, message: 1 })
    const first = Object.keys(errs)[0]
    if (first) {
      document.getElementById(`f-${first}`)?.focus()
      setStatus({ kind: 'error', text: 'Please fix the highlighted fields and try again.' })
      return
    }
    if (honeypot) return

    setSubmitting(true)
    setStatus(null)
    const openEmailFallback = () => {
      setStatus({
        kind: 'ok',
        text: 'Opening your email app with the enquiry filled in. Review it and press send; this will not be sent automatically.',
      })
      window.location.href = mailtoUrl(`Website enquiry: ${values.type}`, buildMessage(values))
    }

    try {
      const deliverByEmail = async () => {
        let response
        try {
          response = await fetch('/.netlify/functions/enquiry', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...values, website: honeypot }),
          })
        } catch {
          throw new Error('FORM_FALLBACK')
        }
        const result = await response.json().catch(() => ({}))
        if (response.ok) return

        const canUseFormFallback = [404, 500, 502, 503].includes(response.status)
        if (!canUseFormFallback) {
          throw new Error(result.error || 'Your enquiry could not be sent. Please use email or WhatsApp instead.')
        }

        throw new Error('FORM_FALLBACK')
      }

      let deliveredByForm = false
      try {
        await deliverByEmail()
      } catch (error) {
        if (error.message !== 'FORM_FALLBACK') throw error

        const formData = new URLSearchParams()
        formData.set('form-name', 'enquiry')
        Object.entries(values).forEach(([key, value]) => formData.set(key, value))
        const formResponse = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: formData.toString(),
        })
        if (!formResponse.ok) {
          openEmailFallback()
          return
        }
        deliveredByForm = true
      }
      if (deliveredByForm) {
        setStatus({ kind: 'ok', text: 'Thank you. Your enquiry was submitted successfully. We will respond to the email address you provided.' })
      } else {
        setStatus({ kind: 'ok', text: 'Thank you. Your enquiry was sent successfully. We will respond to the email address you provided.' })
      }
      setValues(empty)
      setTouched({})
    } catch (error) {
      setStatus({ kind: 'error', text: error.message })
    } finally {
      setSubmitting(false)
    }
  }

  const err = (id) => (errors[id] && touched[id] ? (
    <p id={`e-${id}`} className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#8a2f1c]"><CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />{errors[id]}</p>
  ) : null)
  const props = (id) => ({
    id: `f-${id}`, name: id, value: values[id], onChange: update(id), onBlur: blur(id),
    'aria-invalid': errors[id] && touched[id] ? 'true' : undefined,
    'aria-describedby': errors[id] && touched[id] ? `e-${id}` : undefined,
    className: `${field} ${errors[id] && touched[id] ? 'border-[#c4543a]' : 'border-forest/15'}`,
  })
  const label = 'mb-2 block text-sm font-bold'

  return (
    <form id="project-form" name="enquiry" method="POST" data-netlify="true" noValidate onSubmit={submitServer} className="rounded-[2rem] bg-paper p-6 text-forest shadow-2xl sm:p-9" aria-labelledby="form-title">
      <input type="hidden" name="form-name" value="enquiry" />
      <h3 id="form-title" className="text-2xl font-extrabold tracking-tight">Tell us about your project</h3>
      <p className="mt-2 text-sm text-forest/60">Send an enquiry securely, or use the email and WhatsApp options below.</p>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex="-1" autoComplete="off" />
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div><label className={label} htmlFor="f-name">Name</label><input {...props('name')} autoComplete="name" placeholder="Your name" />{err('name')}</div>
        <div><label className={label} htmlFor="f-business">Business name <span className="font-medium text-forest/45">(optional)</span></label><input {...props('business')} autoComplete="organization" placeholder="Your business" /></div>
        <div className="sm:col-span-2"><label className={label} htmlFor="f-email">Email</label><input {...props('email')} type="email" autoComplete="email" placeholder="name@example.com" />{err('email')}</div>
        <div>
          <label className={label} htmlFor="f-type">Type of website</label>
          <select {...props('type')}><option value="">Select a type</option>{websiteTypes.map((t) => <option key={t}>{t}</option>)}</select>{err('type')}
        </div>
        <div>
          <label className={label} htmlFor="f-budget">Approximate budget</label>
          <select {...props('budget')}><option value="">Select a range</option>{budgets.map((b) => <option key={b}>{b}</option>)}</select>{err('budget')}
        </div>
        <div className="sm:col-span-2"><label className={label} htmlFor="f-message">Project description</label><textarea {...props('message')} rows={4} placeholder="What does your business do, and what should the website help you achieve?" />{err('message')}</div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <button type="submit" disabled={submitting} className="btn btn-dark justify-center disabled:cursor-not-allowed disabled:opacity-60">
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>{submitting ? 'Sending…' : 'Send enquiry'}</span>
        </button>
        <button type="button" onClick={run('email')} className="btn btn-ghost justify-center"><Mail className="h-4 w-4" aria-hidden="true" /><span>Email draft</span></button>
        <button type="button" onClick={run('whatsapp')} className="btn btn-ghost justify-center"><MessageCircle className="h-4 w-4" aria-hidden="true" /><span>WhatsApp</span></button>
      </div>

      <div aria-live="polite" className="min-h-[1.5rem]">
        {status && <p className={`mt-4 text-sm font-semibold ${status.kind === 'ok' ? 'text-olive' : 'text-[#8a2f1c]'}`}>{status.text}</p>}
      </div>
      {import.meta.env.DEV && isPlaceholderContact && (
        <p className="mt-2 rounded-xl bg-pale/60 px-3 py-2 text-xs font-semibold text-forest/70">Dev note: contact details in src/config/site.js are still placeholders.</p>
      )}
    </form>
  )
}
