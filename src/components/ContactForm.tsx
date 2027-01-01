'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, RotateCcw } from 'lucide-react'
import { SUBMIT_ENDPOINT, site } from '@/data/site'

const reasons = [
  'Donate devices or supplies',
  'Request a laptop for a student',
  'General inquiry',
]

type FieldName = 'name' | 'email' | 'reason' | 'message'
type FieldErrors = Partial<Record<FieldName, string>>

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(data: FormData): FieldErrors {
  const errors: FieldErrors = {}
  const name = String(data.get('name') ?? '').trim()
  const email = String(data.get('email') ?? '').trim()
  const reason = String(data.get('reason') ?? '').trim()
  const message = String(data.get('message') ?? '').trim()

  if (!name) errors.name = 'Enter your name.'
  if (!email) {
    errors.email = 'Enter your email address.'
  } else if (!emailPattern.test(email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!reason) errors.reason = 'Select a reason for contacting us.'
  if (!message) errors.message = 'Write a short message so we know how to help.'
  return errors
}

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
  const [serverError, setServerError] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})

  function clearError(field: FieldName) {
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    const nextErrors = validate(formData)

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus('idle')
      const firstField = (['name', 'email', 'reason', 'message'] as FieldName[]).find(
        (key) => nextErrors[key],
      )
      if (firstField) {
        form.querySelector<HTMLElement>(`[name="${firstField}"]`)?.focus()
      }
      return
    }

    setErrors({})
    setServerError('')
    setStatus('sending')

    const payload = Object.fromEntries(formData.entries())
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
        const data = (await res.json().catch(() => null)) as { error?: string } | null
        setServerError(
          data?.error ||
            `We could not send your message. Please try again or email ${site.email}.`,
        )
        setStatus('error')
      }
    } catch {
      setServerError(
        `We could not send your message. Please try again or email ${site.email}.`,
      )
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-xl border border-line bg-surface p-7 sm:p-8">
        <CheckCircle2 className="text-brand-slate dark:text-brand-teal" size={30} aria-hidden="true" />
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
    <form onSubmit={handleSubmit} noValidate className="grid gap-5">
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
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
            onChange={() => clearError('name')}
            className={`field-input ${errors.name ? 'border-red-700 dark:border-red-400' : ''}`}
            placeholder="Your name"
          />
          {errors.name && (
            <p id={`${idPrefix}-name-error`} className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400">
              {errors.name}
            </p>
          )}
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
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${idPrefix}-email-error` : undefined}
            onChange={() => clearError('email')}
            className={`field-input ${errors.email ? 'border-red-700 dark:border-red-400' : ''}`}
            placeholder="you@email.com"
          />
          {errors.email && (
            <p id={`${idPrefix}-email-error`} className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400">
              {errors.email}
            </p>
          )}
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
          aria-invalid={Boolean(errors.reason)}
          aria-describedby={errors.reason ? `${idPrefix}-reason-error` : undefined}
          onChange={() => clearError('reason')}
          className={`field-input ${errors.reason ? 'border-red-700 dark:border-red-400' : ''}`}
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
        {errors.reason && (
          <p id={`${idPrefix}-reason-error`} className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400">
            {errors.reason}
          </p>
        )}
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
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${idPrefix}-message-error` : undefined}
          onChange={() => clearError('message')}
          className={`field-input resize-y ${errors.message ? 'border-red-700 dark:border-red-400' : ''}`}
          placeholder="What you have or need, and roughly where you are. Leave student names out for now."
        />
        {errors.message && (
          <p id={`${idPrefix}-message-error`} className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      {status === 'error' && serverError && (
        <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
          {serverError}
        </p>
      )}

      <p className="text-sm leading-relaxed text-ink">
        We only use these details to reply by email. Leave student names out for now. Read our{' '}
        <Link href="/privacy" className="link-accent -my-3 inline-flex min-h-[44px] items-center">
          privacy note
        </Link>
        .
      </p>

      <div>
        <button type="submit" disabled={status === 'sending'} className="btn-primary">
          {status === 'sending' ? 'Sending...' : submitLabel}
        </button>
      </div>
    </form>
  )
}
