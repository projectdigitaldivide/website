'use client'

import { useState } from 'react'
import { CheckCircle2, RotateCcw } from 'lucide-react'
import { SUBMIT_ENDPOINT } from '@/data/site'

const reasons = [
  'Donate devices or supplies',
  'Request a laptop for a student',
  'General inquiry',
]

export default function ContactForm({
  defaultReason = '',
  submitLabel = 'Send message',
  idPrefix = 'c',
}: {
  defaultReason?: string
  submitLabel?: string
  idPrefix?: string
}) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const payload = Object.fromEntries(new FormData(form).entries())
    payload.form = 'contact'
    try {
      const res = await fetch(SUBMIT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border-2 border-line bg-surface shadow-[4px_4px_0_0_var(--border)] p-7 sm:p-8">
        <CheckCircle2 className="text-brand-teal" size={30} aria-hidden="true" />
        <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-heading">
          Thanks for reaching out.
        </h3>
        <p className="mt-2 max-w-sm text-base leading-relaxed text-ink">
          We will get back to you at the email address you gave us.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-secondary mt-6">
          <RotateCcw size={15} aria-hidden="true" />
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor={`${idPrefix}-name`}>
            Name
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            required
            className="field-input"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="field-label" htmlFor={`${idPrefix}-email`}>
            Email
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            className="field-input"
            placeholder="you@email.com"
          />
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor={`${idPrefix}-reason`}>
          Reason for contact
        </label>
        <select
          id={`${idPrefix}-reason`}
          name="reason"
          required
          defaultValue={defaultReason}
          className="field-input"
        >
          <option value="" disabled>
            Select a reason
          </option>
          {reasons.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="field-label" htmlFor={`${idPrefix}-message`}>
          Message
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          required
          rows={4}
          className="field-input resize-y"
          placeholder="What you have or need, and roughly where you are. Leave student names out for now."
        />
      </div>

      {status === 'error' && (
        <p aria-live="polite" className="text-sm font-medium text-red-700 dark:text-red-400">
          Something went wrong. Please try again.
        </p>
      )}

      <div>
        <button type="submit" disabled={status === 'sending'} className="btn-primary">
          {status === 'sending' ? 'Sending...' : submitLabel}
        </button>
      </div>
    </form>
  )
}
