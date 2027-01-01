'use client'

import { useState } from 'react'
import { CheckCircle2, RotateCcw } from 'lucide-react'
import { SUBMIT_ENDPOINT } from '@/data/site'

const roles = [
  { label: 'Hardware Bench', hint: 'Test laptops, swap parts, install software.' },
  { label: 'Workshops', hint: 'Mentor at Build It, Keep It sessions.' },
  { label: 'Outreach', hint: 'Talk to districts and schools.' },
  { label: 'Website', hint: 'Help with tracking tools and this site.' },
]

export default function VolunteerForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [selectedRole, setSelectedRole] = useState('')

  const activeHint = roles.find((r) => r.label === selectedRole)?.hint

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const payload = Object.fromEntries(new FormData(form).entries())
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
        setStatus('error')
      }
    } catch {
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
          <label className="field-label" htmlFor="v-name">
            Name
          </label>
          <input id="v-name" name="name" required className="field-input" placeholder="Your name" />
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
            className="field-input"
            placeholder="you@email.com"
          />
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
            className="field-input"
            placeholder="Optional"
          />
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

      <fieldset className="grid gap-2.5">
        <legend className="field-label">Where would you like to help?</legend>
        <div className="flex flex-wrap gap-2.5">
          {roles.map((role) => {
            const active = selectedRole === role.label
            return (
              <label key={role.label} className="cursor-pointer">
                <input
                  type="radio"
                  name="interest_area"
                  value={role.label}
                  required
                  checked={active}
                  onChange={() => setSelectedRole(role.label)}
                  className="peer sr-only"
                />
                <span className="inline-flex min-h-[44px] items-center rounded-md border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-wash hover:text-heading peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#1E4959] peer-checked:border-[#1E4959] peer-checked:bg-[#1E4959] peer-checked:text-white dark:peer-focus-visible:outline-[#7AB8CA] dark:peer-checked:border-[#7AB8CA] dark:peer-checked:bg-[#7AB8CA] dark:peer-checked:text-[#0D1117]">
                  {role.label}
                </span>
              </label>
            )
          })}
        </div>
        <p aria-live="polite" className="min-h-[1.25rem] text-sm text-ink">
          {activeHint || 'Pick the team that sounds most interesting.'}
        </p>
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

      {status === 'error' && (
        <p aria-live="polite" className="text-sm font-medium text-red-700 dark:text-red-400">
          Something went wrong. Please try again.
        </p>
      )}

      <div>
        <button type="submit" disabled={status === 'sending'} className="btn-primary">
          {status === 'sending' ? 'Sending...' : 'Count me in'}
        </button>
      </div>
    </form>
  )
}
