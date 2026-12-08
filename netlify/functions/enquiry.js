const LIMIT = 5
const WINDOW_MS = 10 * 60 * 1000
const attempts = new Map()

const json = (statusCode, body) => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
  },
  body: JSON.stringify(body),
})

const clean = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '')

export async function handler(event) {
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed.' })

  let body
  try {
    body = JSON.parse(event.body || '{}')
  } catch {
    return json(400, { error: 'Invalid request.' })
  }

  if (clean(body.website, 100)) return json(200, { ok: true })

  const ip = event.headers['x-nf-client-connection-ip'] || event.headers['x-forwarded-for'] || 'unknown'
  const now = Date.now()
  const recent = (attempts.get(ip) || []).filter((time) => now - time < WINDOW_MS)
  if (recent.length >= LIMIT) return json(429, { error: 'Too many enquiries. Please wait a few minutes or contact us by email.' })
  recent.push(now)
  attempts.set(ip, recent)

  const name = clean(body.name, 80)
  const business = clean(body.business, 120)
  const email = clean(body.email, 254)
  const type = clean(body.type, 80)
  const budget = clean(body.budget, 80)
  const message = clean(body.message, 3000)

  if (name.length < 2) return json(400, { error: 'Please enter a valid name.' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email)) return json(400, { error: 'Please enter a valid email address.' })
  if (!type) return json(400, { error: 'Please select a website type.' })
  if (!budget) return json(400, { error: 'Please select a budget range.' })
  if (message.length < 10) return json(400, { error: 'Please add a project description.' })

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.ENQUIRY_TO_EMAIL
  const from = process.env.ENQUIRY_FROM_EMAIL
  if (!apiKey || !to || !from) {
    return json(503, { error: 'Online enquiry delivery is not configured. Please use email or WhatsApp instead.' })
  }

  const text = [
    `Name: ${name}`,
    `Business: ${business || 'Not provided'}`,
    `Email: ${email}`,
    `Website type: ${type}`,
    `Budget: ${budget}`,
    '',
    message,
  ].join('\n')

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `New ProbablyCached enquiry — ${type}`,
      text,
    }),
  })

  if (!response.ok) return json(502, { error: 'Your enquiry could not be delivered. Please use email or WhatsApp instead.' })
  return json(200, { ok: true })
}
