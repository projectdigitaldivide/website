'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, RotateCcw } from 'lucide-react'
import { SUBMIT_ENDPOINT, site, volunteerRoles } from '@/data/site'

type FieldName = 'name' | 'email' | 'parent_email' | 'interest_area'
type FieldErrors = Partial<Record<FieldName, string>>

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(data: FormData): FieldErrors {
  const errors: FieldErrors = {}
  const name = String(data.get('name') ?? '').trim()
  const email = String(data.get('email') ?? '').trim()
  const parentEmail = String(data.get('parent_email') ?? '').trim()
  const interest = String(data.get('interest_area') ?? '').trim()

  if (!name) errors.name = 'Enter your name.'
  if (!email) {
    errors.email = 'Enter your email address.'
  } else if (!emailPattern.test(email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (parentEmail && !emailPattern.test(parentEmail)) {
    errors.parent_email = 'Enter a valid parent or guardian email, or leave it blank.'
  }
  if (!interest) errors.interest_area = 'Pick the team you would like to help with.'
  return errors
}

export default function VolunteerForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [serverError, setServerError] = useState('')
  const [selectedRole, setSelectedRole] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})

  const activeHint = volunteerRoles.find((r) => r.label === selectedRole)?.hint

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
      const firstField = (['name', 'email', 'parent_email', 'interest_area'] as FieldName[]).find(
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
    payload.form = 'volunteer'

    try {
      const res = await fetch(SUBMIT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        setStatus('success')
        setSelectedRole('')
        form.reset()
      } else {
        const data = (await res.json().catch(() => null)) as { error?: string } | null
        setServerError(
          data?.error ||
            `We could not send your form. Please try again or email ${site.email}.`,
        )
        setStatus('error')
      }
    } catch {
      setServerError(
        `We could not send your form. Please try again or email ${site.email}.`,
      )
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-xl border border-line bg-surface p-7 sm:p-8">
        <CheckCircle2 className="text-brand-slate dark:text-brand-teal" size={30} aria-hidden="true" />
        <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-heading">
          Thanks, we got it.
        </h3>
        <p className="mt-2 max-w-sm text-base leading-relaxed text-ink">
          One of us will email you back soon.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-secondary mt-6">
          <RotateCcw size={15} aria-hidden="true" />
          Send another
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
          <label className="field-label" htmlFor="v-name">
            Name
          </label>
          <input
            id="v-name"
            name="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'v-name-error' : undefined}
            onChange={() => clearError('name')}
            className={`field-input ${errors.name ? 'border-red-700 dark:border-red-400' : ''}`}
            placeholder="Your name"
          />
          {errors.name && (
            <p id="v-name-error" className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label className="field-label" htmlFor="v-email">
            Email
          </label>
          <input
            id="v-email"
            name="email"
            type="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'v-email-error' : undefined}
            onChange={() => clearError('email')}
            className={`field-input ${errors.email ? 'border-red-700 dark:border-red-400' : ''}`}
            placeholder="you@email.com"
          />
          {errors.email && (
            <p id="v-email-error" className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="v-grade">
            Grade or age
          </label>
          <input
            id="v-grade"
            name="grade_or_age"
            className="field-input"
            placeholder="e.g. 11th grade"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="v-school">
            School
          </label>
          <input id="v-school" name="school" className="field-input" placeholder="School name" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="v-parent">
            Parent or guardian email
          </label>
          <input
            id="v-parent"
            name="parent_email"
            type="email"
            aria-invalid={Boolean(errors.parent_email)}
            aria-describedby={errors.parent_email ? 'v-parent-error' : undefined}
            onChange={() => clearError('parent_email')}
            className={`field-input ${errors.parent_email ? 'border-red-700 dark:border-red-400' : ''}`}
            placeholder="Optional"
          />
          {errors.parent_email && (
            <p id="v-parent-error" className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400">
              {errors.parent_email}
            </p>
          )}
        </div>
        <div>
          <label className="field-label" htmlFor="v-avail">
            Availability
          </label>
          <input
            id="v-avail"
            name="availability"
            className="field-input"
            placeholder="e.g. Saturdays after noon"
          />
        </div>
      </div>

      <fieldset className="grid gap-2.5" aria-describedby={errors.interest_area ? 'v-interest-error' : undefined}>
        <legend className="field-label">Where would you like to help?</legend>
        <div className="flex flex-wrap gap-2.5">
          {volunteerRoles.map((role) => {
            const active = selectedRole === role.label
            return (
              <label key={role.label} className="cursor-pointer">
                <input
                  type="radio"
                  name="interest_area"
                  value={role.label}
                  required
                  checked={active}
                  aria-invalid={Boolean(errors.interest_area)}
                  onChange={() => {
                    setSelectedRole(role.label)
                    clearError('interest_area')
                  }}
                  className="peer sr-only"
                />
                <span className="inline-flex min-h-[44px] items-center rounded-md border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-wash hover:text-heading peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent peer-checked:border-accent peer-checked:bg-accent peer-checked:text-accent-fg">
                  {role.label}
                </span>
              </label>
            )
          })}
        </div>
        {errors.interest_area ? (
          <p id="v-interest-error" className="text-sm font-medium text-red-700 dark:text-red-400">
            {errors.interest_area}
          </p>
        ) : (
          <p aria-live="polite" className="min-h-[1.25rem] text-sm text-ink">
            {activeHint || 'Pick the team that sounds most interesting.'}
          </p>
        )}
      </fieldset>

      <div>
        <label className="field-label" htmlFor="v-skills">
          Skills &amp; experience
        </label>
        <textarea
          id="v-skills"
          name="skills_experience"
          rows={3}
          className="field-input resize-y"
          placeholder="No prior experience required. Just tell us what you enjoy working on."
        />
      </div>

      {status === 'error' && serverError && (
        <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
          {serverError}
        </p>
      )}

      <p className="text-sm leading-relaxed text-ink">
        We only use these details to follow up about volunteering. If you are under 18, feel free
        to add a parent or guardian email. Read our{' '}
        <Link href="/privacy" className="link-accent -my-3 inline-flex min-h-[44px] items-center">
          privacy note
        </Link>
        .
      </p>

      <div>
        <button type="submit" disabled={status === 'sending'} className="btn-primary">
          {status === 'sending' ? 'Sending...' : 'Count me in'}
        </button>
      </div>
    </form>
  )
}
