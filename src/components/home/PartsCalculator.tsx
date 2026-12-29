'use client'

import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { donate } from '@/data/site'

const presets = [
  { label: '1 charger · $5', amount: 5 },
  { label: '1 battery · $15', amount: 15 },
  { label: '1 SSD · $25', amount: 25 },
  { label: '2 SSDs · $50', amount: 50 },
]

function plural(count: number, singular: string, pluralWord: string) {
  return `${count} ${count === 1 ? singular : pluralWord}`
}

export default function PartsCalculator() {
  const [rawValue, setRawValue] = useState('25')

  const parsed = Number.parseInt(rawValue, 10)
  const amount = Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 10000) : 0
  const safeAmount = amount > 0 ? amount : 5

  const chargers = Math.floor(amount / 5)
  const batteries = Math.floor(amount / 15)
  const ssds = Math.floor(amount / 25)

  const alternatives: string[] = []
  if (chargers > 0) alternatives.push(plural(chargers, 'charger', 'chargers'))
  if (batteries > 0) alternatives.push(plural(batteries, 'battery', 'batteries'))
  if (ssds > 0) alternatives.push(plural(ssds, 'SSD', 'SSDs'))

  const hcbHref = `${donate.hcbUrl}?amount=${safeAmount * 100}`

  return (
    <section className="border-y border-[#0F172A]/10 bg-[#46C0A9] py-14 text-[#0F172A] sm:py-18">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
          <div>
            <h2 className="font-display text-3xl font-extrabold leading-[1.05] text-[#0F172A] sm:text-5xl">
              We need chargers and SSDs.
            </h2>
            <p className="mt-4 max-w-lg text-base font-medium leading-relaxed text-[#0F172A]/85 sm:text-lg">
              Districts donate the laptops. Small replacement parts keep the bench moving. Pick an
              amount or type your own to cover parts through HCB, our fiscal sponsor.
            </p>
            <p className="mt-4 font-mono text-sm font-semibold text-[#0F172A]">
              Approx. unit costs: $5 charger · $15 battery · $25 SSD
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 text-[#0F172A] shadow-sm sm:p-8">
            <div className="grid grid-cols-2 gap-2.5" role="group" aria-label="Quick donation amounts">
              {presets.map((preset) => {
                const active = amount === preset.amount
                return (
                  <button
                    key={preset.amount}
                    type="button"
                    onClick={() => setRawValue(String(preset.amount))}
                    aria-pressed={active}
                    className={`min-h-[44px] rounded-md border px-3.5 py-2 font-mono text-sm font-semibold transition-colors ${
                      active
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-slate-200 bg-[#F4F6F8] text-[#0F172A] hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {preset.label}
                  </button>
                )
              })}
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-[12rem_1fr] sm:items-end">
              <div>
                <label htmlFor="hcb-amount" className="mb-1.5 block text-sm font-semibold text-[#0F172A]">
                  Your donation (USD)
                </label>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-base font-semibold text-[#0F172A]"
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
                    onChange={(e) => setRawValue(e.target.value)}
                    className="min-h-[48px] w-full rounded-md border border-slate-300 bg-white pl-8 pr-3 font-mono text-lg font-semibold text-[#0F172A] focus:outline focus:outline-[3px] focus:outline-offset-2 focus:outline-[#0D9488]"
                  />
                </div>
              </div>

              <div className="min-h-[48px] rounded-md border border-slate-200 bg-[#F4F6F8] px-4 py-2.5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Parts equivalent (pick one)
                </p>
                <p aria-live="polite" className="mt-1 font-mono text-sm font-semibold text-[#0F172A] sm:text-base">
                  {alternatives.length > 0
                    ? alternatives.join(' · or ')
                    : 'Every dollar goes toward parts through HCB.'}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={hcbHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] sm:w-auto sm:px-6 sm:text-[15px]"
              >
                <span>Donate ${safeAmount} via HCB</span>
                <ExternalLink size={16} aria-hidden="true" className="shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
