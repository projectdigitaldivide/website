'use client'

import { useEffect, useRef, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { donate } from '@/data/site'
import DistrictDrawer from '@/components/home/DistrictDrawer'

const presets = [5, 15, 25, 50]

function plural(count: number, singular: string, pluralWord: string) {
  return count === 1 ? singular : pluralWord
}

function RollingNumber({ value }: { value: number }) {
  const prefersReduced = useReducedMotion()
  const [display, setDisplay] = useState(value)
  const fromRef = useRef(value)

  useEffect(() => {
    const startVal = fromRef.current
    if (startVal === value) return

    if (prefersReduced) {
      fromRef.current = value
      setDisplay(value)
      return
    }

    const duration = 260
    const startTime = performance.now()
    let frame = 0

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const next = Math.round(startVal + (value - startVal) * eased)
      setDisplay(next)
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        fromRef.current = value
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, prefersReduced])

  return <>{display.toLocaleString('en-US')}</>
}

export default function PartsCalculator() {
  const [rawValue, setRawValue] = useState('25')

  function handleAmountChange(raw: string) {
    const digits = raw.replace(/\D/g, '')
    if (digits === '') {
      setRawValue('')
      return
    }
    const next = Number.parseInt(digits, 10)
    setRawValue(next > 10000 ? '10000' : String(next))
  }

  const parsed = Number.parseInt(rawValue, 10)
  const amount = Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 10000) : 0

  const chargers = Math.floor(amount / 5)
  const batteries = Math.floor(amount / 15)
  const ssds = Math.floor(amount / 25)

  const columns = [
    { value: chargers, label: plural(chargers, 'charger', 'chargers'), unit: '$5 each' },
    { value: batteries, label: plural(batteries, 'battery', 'batteries'), unit: '$15 each' },
    { value: ssds, label: plural(ssds, 'SSD', 'SSDs'), unit: '$25 each' },
  ]

  const announcement =
    amount >= 5
      ? `$${amount} covers ${chargers} ${plural(chargers, 'charger', 'chargers')}, or ${batteries} ${plural(batteries, 'battery', 'batteries')}, or ${ssds} ${plural(ssds, 'SSD', 'SSDs')}.`
      : 'Every dollar goes toward parts through HCB.'

  const hcbHref = amount > 0 ? `${donate.hcbUrl}?amount=${amount * 100}` : donate.hcbUrl
  const hcbLabel = amount > 0 ? `Donate $${amount.toLocaleString('en-US')} via HCB` : 'Donate via HCB'

  return (
    <section className="border-y border-line bg-petrol py-14 text-white [--focus:var(--petrol-tint)] sm:py-18">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
          <div>
            <h2 className="font-display text-3xl font-extrabold leading-[1.06] text-white sm:text-5xl">
              We need chargers and SSDs.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
              Districts donate the laptops. Small replacement parts keep the bench moving. Enter any
              amount to see what it covers through HCB, our fiscal sponsor.
            </p>
            <a
              href={donate.hcbTransparencyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-white underline decoration-petrol-tint decoration-2 underline-offset-4 transition-colors hover:decoration-white"
            >
              <span>Every dollar is public on HCB</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
            <DistrictDrawer />
          </div>

          <div className="rounded-xl border border-white/15 bg-inset p-6 text-inset-ink shadow-sm [--focus:var(--accent)] sm:p-8">
            <div>
              <label htmlFor="hcb-amount" className="block text-sm font-semibold text-inset-ink">
                Your donation (USD)
              </label>
              <div className="relative mt-2">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-display text-3xl font-extrabold text-inset-muted sm:text-4xl"
                >
                  $
                </span>
                <input
                  id="hcb-amount"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={10000}
                  step={1}
                  value={rawValue}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  className="min-h-[60px] w-full rounded-lg border border-inset-border-strong bg-inset pl-11 pr-4 font-display text-3xl font-extrabold tabular-nums text-inset-ink focus:outline focus:outline-[3px] focus:outline-offset-2 focus:outline-accent sm:text-4xl"
                />
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2" role="group" aria-label="Quick donation amounts">
                {presets.map((preset) => {
                  const active = amount === preset
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setRawValue(String(preset))}
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-md border px-2 py-2 font-mono text-sm font-semibold tabular-nums transition-[background-color,border-color,transform] duration-150 active:scale-[0.985] ${
                        active
                          ? 'border-accent bg-accent text-accent-fg'
                          : 'border-inset-border bg-inset-wash text-inset-ink hover:border-inset-border-strong hover:bg-inset-wash-hover'
                      }`}
                    >
                      ${preset}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-medium text-inset-muted">
                {amount >= 5
                  ? 'Covers any one of these on the bench'
                  : 'Every dollar goes toward parts through HCB.'}
              </p>

              <div className="mt-3 grid grid-cols-3 divide-x divide-inset-border border-y border-inset-border py-4">
                {columns.map((col) => (
                  <div
                    key={col.unit}
                    className="flex flex-col px-2.5 first:pl-0 last:pr-0 sm:px-4"
                  >
                    <span
                      className={`font-display text-3xl font-extrabold leading-none tabular-nums sm:text-4xl ${
                        col.value > 0 ? 'text-teal-mid' : 'text-inset-muted'
                      }`}
                    >
                      <RollingNumber value={col.value} />
                    </span>
                    <span className="mt-1.5 text-sm font-semibold text-inset-ink">{col.label}</span>
                    <span className="mt-0.5 font-mono text-sm text-inset-muted">{col.unit}</span>
                  </div>
                ))}
              </div>

              <p aria-live="polite" className="sr-only">
                {announcement}
              </p>
            </div>

            <div className="mt-6">
              <a
                href={hcbHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-md bg-accent px-6 py-3 text-[15px] font-semibold text-accent-fg transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.985] sm:w-auto"
              >
                <span>{hcbLabel}</span>
                <ExternalLink size={16} aria-hidden="true" className="shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
