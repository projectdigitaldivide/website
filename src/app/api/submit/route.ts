import { NextResponse } from 'next/server'

function escapeHtml(value = ''): string {
  return String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c,
  )
}

function isEmail(value: unknown): value is string {
  return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export async function POST(request: Request) {
  const toEmail = process.env.TO_EMAIL || 'josephbhu2010@gmail.com'
  const fromEmail = process.env.FROM_EMAIL || 'Project Digital Divide <onboarding@resend.dev>'
  const apiKey = process.env.RESEND_API_KEY

  let body: Record<string, unknown> = {}
  try {
    const parsed = await request.json()
    if (parsed && typeof parsed === 'object') body = parsed as Record<string, unknown>
  } catch {
    body = {}
  }

  if (body._gotcha) {
    return NextResponse.json({ ok: true })
  }

  if (!apiKey) {
    console.error('RESEND_API_KEY is not set')
    return NextResponse.json({ error: 'Email service is not configured.' }, { status: 500 })
  }

  const formType = body.form === 'volunteer' ? 'volunteer' : 'contact'
  const name = String(body.name ?? '').trim()
  const email = String(body.email ?? '').trim()

  if (!name || !isEmail(email)) {
    return NextResponse.json({ error: 'Please provide your name and a valid email.' }, { status: 400 })
  }

  let subject: string
  let rows: [string, unknown][]

  if (formType === 'volunteer') {
    subject = `New volunteer application: ${name}`
    rows = [
      ['Name', name],
      ['Email', email],
      ['Grade', body.grade_or_age],
      ['School', body.school],
      ['Parent / guardian email', body.parent_email],
      ['Interest area', body.interest_area],
      ['Skills & experience', body.skills_experience],
      ['Availability', body.availability],
      ['Why they want to volunteer', body.why_join],
    ]
  } else {
    const reason = String(body.reason ?? 'General').trim() || 'General'
    subject = `New contact message: ${reason} (${name})`
    rows = [
      ['Name', name],
      ['Email', email],
      ['Reason', body.reason],
      ['Message', body.message],
    ]
  }

  const filled = rows.filter(([, value]) => value !== undefined && value !== null && String(value).trim())
  const text = filled.map(([label, value]) => `${label}: ${String(value)}`).join('\n')
  const html = `
    <div style="font-family: -apple-system, system-ui, sans-serif; color:#1E293B;">
      <h2 style="color:#0F172A; margin:0 0 16px;">${escapeHtml(subject)}</h2>
      <table style="border-collapse:collapse; font-size:15px;">
        ${filled
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding:6px 16px 6px 0; font-weight:600; color:#278693; vertical-align:top; white-space:nowrap;">${escapeHtml(label)}</td>
            <td style="padding:6px 0; white-space:pre-wrap;">${escapeHtml(String(value))}</td>
          </tr>`,
          )
          .join('')}
      </table>
    </div>`

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text,
        html,
      }),
    })

    if (!resendRes.ok) {
      const detail = await resendRes.text()
      console.error('Resend error', resendRes.status, detail)
      return NextResponse.json({ error: 'Failed to send the message. Please try again.' }, { status: 502 })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('submit handler error', err)
    return NextResponse.json({ error: 'Unexpected error. Please try again.' }, { status: 500 })
  }
}
