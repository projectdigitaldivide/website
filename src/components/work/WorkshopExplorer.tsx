'use client'

import { useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Copy, Printer } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  capstone,
  pitchFrame,
  pitchNote,
  safetyRules,
  weeks,
  type AgendaItem,
  type CodeSnippet,
} from '@/data/curriculum'
import { SafetyIcon } from './CurriculumIcons'

const barTones = [
  'bg-brand-slate dark:bg-brand-teal',
  'bg-brand-mid dark:bg-brand-cyan',
  'bg-heading/55',
  'bg-heading/30',
]

function CodeBlock({ code }: { code: CodeSnippet }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code.source)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <figure className="code-block-print mt-4 overflow-hidden rounded-xl border border-line bg-[#111E24] text-[#F1F5F7]">
      <figcaption className="flex items-center justify-between gap-4 border-b border-white/15 px-4 py-2.5 text-sm">
        <span className="font-mono text-[#A3E8DE]">{code.label}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="no-print inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
        >
          {copied ? (
            <>
              <Check size={14} aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy size={14} aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </figcaption>
      <div className="overflow-x-auto p-4">
        <pre className="font-mono text-[13px] leading-relaxed">
          <code>{code.source}</code>
        </pre>
      </div>
    </figure>
  )
}

function AgendaBar({ agenda }: { agenda: AgendaItem[] }) {
  const total = agenda.reduce((sum, item) => sum + item.minutes, 0)

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <h4 className="font-display text-xl font-bold text-heading">Session agenda</h4>
        <span className="font-mono text-sm text-muted">{total} min total</span>
      </div>
      <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-wash" aria-hidden="true">
        {agenda.map((item, idx) => (
          <div
            key={item.title}
            style={{ width: `${(item.minutes / total) * 100}%` }}
            className={`${barTones[idx % barTones.length]} border-r border-canvas last:border-r-0`}
          />
        ))}
      </div>
      <ul className="mt-4 divide-y divide-line border-t border-line">
        {agenda.map((item, idx) => (
          <li key={item.title} className="grid gap-1 py-3 sm:grid-cols-[5rem_1fr] sm:gap-4">
            <span className="inline-flex items-center gap-2 font-mono text-sm font-medium text-heading">
              <span
                className={`inline-block h-2.5 w-2.5 rounded-full ${barTones[idx % barTones.length]}`}
                aria-hidden="true"
              />
              {item.minutes} min
            </span>
            <div>
              <p className="text-base font-semibold text-heading">{item.title}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-ink">{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PitchBlock() {
  return (
    <div className="rounded-xl border-2 border-line-soft bg-wash p-5 sm:p-6">
      <h4 className="font-display text-xl font-bold text-heading">60-second pitch frame</h4>
      <ul className="mt-3 space-y-2 text-base leading-relaxed text-ink">
        {pitchFrame.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <p className="mt-4 border-t border-line pt-3 text-sm text-muted">{pitchNote}</p>
    </div>
  )
}

export default function WorkshopExplorer() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const current = weeks[selectedIndex]

  function go(index: number) {
    const clamped = (index + weeks.length) % weeks.length
    setSelectedIndex(clamped)
  }

  return (
    <div className="space-y-16">
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line bg-wash px-5 py-4 rounded-xl no-print">
        <p className="text-sm font-medium text-heading">
          Need paper handouts for class? Prints all 8 weeks plus Demo Day cleanly.
        </p>
        <button type="button" onClick={() => window.print()} className="btn-secondary px-4 py-2 text-sm">
          <Printer size={16} aria-hidden="true" />
          Print handout
        </button>
      </div>

      <section id="safety">
        <h3 className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
          Four rules before you plug in
        </h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {safetyRules.map((rule) => (
            <div key={rule.id} className="rounded-2xl border-2 border-line bg-surface shadow-[4px_4px_0_0_var(--border)] p-5">
              <SafetyIcon name={rule.id} className="h-12 w-12 text-heading" />
              <h4 className="mt-4 font-display text-xl font-bold text-heading">{rule.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">{rule.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="weeks" className="grid gap-8 lg:grid-cols-[17.5rem_1fr] lg:items-start lg:gap-10">
        <div
          role="tablist"
          aria-label="Workshop weeks"
          className="no-print flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-24 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {weeks.map((week, idx) => {
            const active = idx === selectedIndex
            return (
              <button
                key={week.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIndex(idx)}
                className={`flex min-h-[48px] min-w-[13rem] flex-col rounded-xl border-2 px-4 py-3 text-left transition-transform duration-150 hover:-translate-y-[2px] active:scale-[0.98] lg:min-w-0 ${
                  active
                    ? 'border-[#0F172A] bg-[#46C0A9] text-[#0F172A] shadow-[3px_3px_0_0_#0F172A]'
                    : 'border-line bg-surface text-heading hover:bg-wash'
                }`}
              >
                <span
                  className={`font-mono text-xs font-semibold ${
                    active ? 'text-[#0F172A]/80' : 'text-brand-teal-deep dark:text-[#A3E8DE]'
                  }`}
                >
                  Week {week.number} &middot; {week.minutes} min
                </span>
                <span className="mt-0.5 text-sm font-semibold leading-snug">{week.title}</span>
              </button>
            )
          })}
        </div>

        <div className="min-w-0">
          <div className="no-print">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border-2 border-line bg-surface shadow-[4px_4px_0_0_var(--border)] p-6 sm:p-8 lg:p-10"
              >
                <WeekContent week={current} />
                <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
                  <button type="button" onClick={() => go(selectedIndex - 1)} className="btn-secondary">
                    <ChevronLeft size={16} aria-hidden="true" />
                    Prev week
                  </button>
                  <span className="font-mono text-sm text-muted">
                    {current.number} / {weeks.length}
                  </span>
                  <button type="button" onClick={() => go(selectedIndex + 1)} className="btn-secondary">
                    Next week
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="hidden print:block">
            {weeks.map((week) => (
              <article key={week.slug} className="workshop-week-panel">
                <WeekContent week={week} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="capstone" className="rounded-2xl border-2 border-line bg-wash p-6 sm:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-12">
          <div className="space-y-6">
            <div>
              <p className="font-mono text-sm font-medium text-brand-slate dark:text-brand-teal">
                {capstone.minutes}-minute showcase finale
              </p>
              <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-heading sm:text-4xl">
                {capstone.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink sm:text-lg">{capstone.bigIdea}</p>
            </div>

            <div>
              <h4 className="font-display text-xl font-bold text-heading">Materials</h4>
              <p className="mt-2 text-base leading-relaxed text-ink">{capstone.materials.join(' · ')}</p>
            </div>

            <AgendaBar agenda={capstone.agenda} />
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-xl border-2 border-line bg-surface shadow-[3px_3px_0_0_var(--border)] print:hidden">
              <img
                src="/photos/michelle-laughing.jpg"
                alt="Michelle laughing beside an open laptop during a build session"
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <PitchBlock />
          </div>
        </div>
      </section>
    </div>
  )
}

function WeekContent({ week }: { week: (typeof weeks)[number] }) {
  return (
    <div className="space-y-8">
      <header className="border-b border-line pb-6">
        <div className="flex flex-wrap items-center gap-3 font-mono text-sm font-medium text-brand-slate dark:text-brand-teal">
          <span>Week {week.number}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{week.minutes} minutes</span>
        </div>
        <h3 className="mt-2 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-heading sm:text-4xl">
          {week.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-ink sm:text-lg">{week.bigIdea}</p>
      </header>

      <div>
        <h4 className="font-display text-xl font-bold text-heading">Materials (per pair)</h4>
        <p className="mt-2 text-base leading-relaxed text-ink">{week.materials.join(' · ')}</p>
        {week.materialsNote && <p className="mt-2 text-sm text-muted">{week.materialsNote}</p>}
      </div>

      <AgendaBar agenda={week.agenda} />

      <div>
        <h4 className="font-display text-xl font-bold text-heading">Step by step</h4>
        <ol className="mt-4 space-y-6">
          {week.steps.map((step, idx) => (
            <li key={idx} className="grid grid-cols-[2rem_1fr] gap-3">
              <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-lg bg-wash font-mono text-sm font-semibold text-heading">
                {idx + 1}
              </span>
              <div className="min-w-0">
                <p className="text-base leading-relaxed text-ink">{step.text}</p>
                {step.code && <CodeBlock code={step.code} />}
              </div>
            </li>
          ))}
        </ol>
      </div>

      {week.tracks && week.tracks.length > 0 && (
        <div>
          <h4 className="font-display text-xl font-bold text-heading">Pick a track</h4>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {week.tracks.map((track) => (
              <div key={track.name} className="rounded-xl border-2 border-line-soft bg-wash p-5">
                <p className="font-display text-lg font-bold text-heading">{track.name}</p>
                {track.detail && <p className="mt-1.5 text-sm leading-relaxed text-ink">{track.detail}</p>}
                {track.goal && <p className="mt-1.5 text-sm leading-relaxed text-ink">{track.goal}</p>}
                {track.description && (
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">{track.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {week.missionCards && week.missionCards.length > 0 && (
        <div>
          <h4 className="font-display text-xl font-bold text-heading">Mission cards</h4>
          {week.v1Rule && <p className="mt-2 text-sm font-medium text-ink">{week.v1Rule}</p>}
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {week.missionCards.map((card) => (
              <div key={card.id} className="rounded-xl border-2 border-line-soft bg-wash p-5">
                <p className="font-display text-lg font-bold text-heading">{card.name}</p>
                <p className="mt-1 font-mono text-sm text-brand-slate dark:text-brand-teal">
                  {card.concept}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink">{card.objective}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {week.pitchFrame && <PitchBlock />}

      {week.watchOuts && week.watchOuts.length > 0 && (
        <div className="border-t border-line pt-6">
          <h4 className="font-display text-xl font-bold text-heading">Instructor notes</h4>
          <ul className="mt-3 space-y-2 text-base leading-relaxed text-ink">
            {week.watchOuts.map((note) => (
              <li key={note} className="flex items-start gap-2.5">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-teal" aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
