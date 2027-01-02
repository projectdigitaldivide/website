'use client'

import { useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Copy, Printer } from 'lucide-react'
import {
  getTrackWeeks,
  pitchFrame,
  pitchNote,
  safetyRules,
  trackSummaries,
  type AgendaItem,
  type CodeSnippet,
  type TrackLength,
  type WeekItem,
} from '@/data/curriculum'
import { SafetyIcon } from './CurriculumIcons'
import { useRovingTabs } from '@/components/Tabs'

const barTones = ['bg-accent', 'bg-seafoam', 'bg-heading/60', 'bg-heading/30']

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
    <figure className="mt-4 overflow-hidden rounded-xl bg-media text-code-fg">
      <figcaption className="flex items-center justify-between gap-4 border-b border-white/12 px-4 py-2 text-sm">
        <span className="font-mono text-code-accent">{code.label}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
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
        <pre className="font-mono text-sm leading-relaxed">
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
        <h3 className="font-display text-xl font-bold text-heading">Session agenda</h3>
        <span className="text-sm font-medium tabular-nums text-muted">{total} min total</span>
      </div>
      <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-wash" aria-hidden="true">
        {agenda.map((item, idx) => (
          <div
            key={item.title}
            style={{ width: `${(item.minutes / total) * 100}%` }}
            className={`${barTones[idx % barTones.length]} border-r-2 border-canvas last:border-r-0`}
          />
        ))}
      </div>
      <ul className="mt-4 space-y-3">
        {agenda.map((item, idx) => (
          <li
            key={item.title}
            className="grid gap-1 rounded-xl bg-wash/75 px-4 py-3 sm:grid-cols-[5.5rem_1fr] sm:items-baseline sm:gap-4"
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold tabular-nums text-heading">
              <span
                className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${barTones[idx % barTones.length]}`}
                aria-hidden="true"
              />
              {item.minutes} min
            </span>
            <div>
              <p className="text-base font-semibold text-heading">{item.title}</p>
              <p className="mt-0.5 text-base leading-relaxed text-ink">{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PitchBlock() {
  return (
    <div className="rounded-xl bg-wash p-5 sm:p-6">
      <h3 className="font-display text-xl font-bold text-heading">60-second pitch frame</h3>
      <ul className="mt-3 space-y-2 text-base leading-relaxed text-ink">
        {pitchFrame.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">{pitchNote}</p>
    </div>
  )
}

function PrintHandoutSheet({ track, weeks }: { track: TrackLength; weeks: WeekItem[] }) {
  const summary = trackSummaries.find((t) => t.id === track) ?? trackSummaries[0]

  return (
    <div className="print-sheet hidden print:block">
      {/* Page 1: Cover, Safety Rules & Track At-a-Glance */}
      <section className="print-page">
        <div
          className="rounded-2xl px-6 py-5 text-white"
          style={{ backgroundColor: '#1D5B79' }}
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/brand-mark-dark.webp"
                alt=""
                width={266}
                height={240}
                className="h-9 w-auto object-contain"
              />
              <span className="font-display text-lg font-semibold tracking-[-0.02em]">
                Project Digital Divide
              </span>
            </div>
            <span
              className="rounded-full px-3.5 py-1 text-[10pt] font-semibold"
              style={{ backgroundColor: '#2EBFA9', color: '#0A1A21' }}
            >
              {summary.badge}
            </span>
          </div>

          <h1 className="mt-4 font-display text-[26pt] font-bold leading-[1.06] tracking-[-0.03em] text-white">
            Arduino Workshop Guide
          </h1>
          <p className="mt-1.5 max-w-[46ch] text-[11.2pt] leading-relaxed text-[#E4F6F2]">
            {summary.summary} Designed for student pairs sharing one Arduino Uno kit.
          </p>
        </div>

        <div className="mt-5">
          <h2 className="font-display text-[14pt] font-bold text-[#12232E]">
            Four rules before you plug in
          </h2>
          <div className="mt-2.5 grid grid-cols-2 gap-3">
            {safetyRules.map((rule) => (
              <div
                key={rule.id}
                className="print-avoid-break flex items-start gap-3 rounded-xl px-3.5 py-3"
                style={{ backgroundColor: '#E4F6F2' }}
              >
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#1D5B79]"
                >
                  <SafetyIcon name={rule.id} className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-display text-[10.5pt] font-bold leading-snug text-[#12232E]">
                    {rule.title}
                  </p>
                  <p className="mt-0.5 text-[9pt] leading-snug text-[#334B59]">
                    {rule.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <h2 className="font-display text-[14pt] font-bold text-[#12232E]">
            {summary.label === '4-week core' ? 'Four weeks at a glance' : 'Six weeks at a glance'}
          </h2>
          <div className="mt-2.5 space-y-2">
            {weeks.map((week, idx) => (
              <div
                key={week.id}
                className="print-avoid-break grid grid-cols-[5.2rem_1fr_auto] items-center gap-4 rounded-xl px-4 py-2.5"
                style={{ backgroundColor: idx % 2 === 0 ? '#F1F6F8' : '#E4F6F2' }}
              >
                <span className="font-display text-[10.2pt] font-bold tabular-nums text-[#1D5B79]">
                  Week {week.number}
                </span>
                <div>
                  <p className="font-display text-[11pt] font-bold leading-tight text-[#12232E]">
                    {week.title}
                  </p>
                  <p className="mt-0.5 text-[9.2pt] leading-snug text-[#334B59]">
                    {week.takeaway}
                  </p>
                </div>
                <span className="text-[9.2pt] font-semibold tabular-nums text-[#0F7A6D]">
                  {week.minutes} min
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-5 text-[9pt] text-[#4E6877]">
          Project Digital Divide · Pearland, Texas · projectdigitaldivide.org
        </p>
      </section>

      {/* Pages 2..N: Exactly 1 compact colorful handout page per week */}
      {weeks.map((week) => {
        const total = week.agenda.reduce((s, a) => s + a.minutes, 0)
        return (
          <section key={week.id} className="print-page">
            <div
              className="flex items-center justify-between gap-4 rounded-2xl px-5 py-4 text-white"
              style={{ backgroundColor: '#1D5B79' }}
            >
              <div>
                <p
                  className="text-[9.5pt] font-semibold"
                  style={{ color: '#6FE6D4' }}
                >
                  Week {week.number} of {weeks.length} · {week.coreConcept}
                </p>
                <h2 className="mt-0.5 font-display text-[20pt] font-bold leading-tight text-white">
                  {week.title}
                </h2>
              </div>
              <span
                className="shrink-0 rounded-full px-3 py-1 text-[9.5pt] font-bold tabular-nums"
                style={{ backgroundColor: '#2EBFA9', color: '#0A1A21' }}
              >
                {week.minutes} min
              </span>
            </div>

            <p className="mt-3.5 text-[10.5pt] leading-[1.48] text-[#12232E]">
              <strong className="font-semibold text-[#0F7A6D]">Big idea: </strong>
              {week.bigIdea}
            </p>

            <div className="mt-4 grid grid-cols-[0.36fr_0.64fr] items-start gap-4">
              {/* Left Column */}
              <div className="space-y-3.5">
                <div
                  className="print-avoid-break rounded-xl px-4 py-3.5"
                  style={{ backgroundColor: '#E4F6F2' }}
                >
                  <h3 className="font-display text-[10.5pt] font-bold text-[#0F7A6D]">
                    Materials (per pair)
                  </h3>
                  <ul className="mt-2 space-y-1 text-[9.2pt] leading-[1.38] text-[#12232E]">
                    {week.materials.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: '#1D5B79' }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="print-avoid-break rounded-xl px-4 py-3.5"
                  style={{ backgroundColor: '#F1F6F8' }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-[10.5pt] font-bold text-[#1D5B79]">
                      Agenda
                    </h3>
                    <span className="text-[8.5pt] font-semibold tabular-nums text-[#4E6877]">
                      {total} min
                    </span>
                  </div>
                  <div className="mt-2 space-y-2">
                    {week.agenda.map((item) => (
                      <div key={item.title} className="flex items-start gap-2">
                        <span
                          className="mt-0.5 shrink-0 rounded px-1.5 py-0.5 text-[7.8pt] font-bold tabular-nums text-white"
                          style={{ backgroundColor: '#1D5B79' }}
                        >
                          {item.minutes}m
                        </span>
                        <div className="min-w-0">
                          <p className="text-[9pt] font-bold leading-tight text-[#12232E]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-[8.4pt] leading-[1.32] text-[#334B59]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="print-avoid-break rounded-xl px-4 py-3"
                  style={{ backgroundColor: '#152834' }}
                >
                  <p
                    className="font-display text-[9pt] font-bold"
                    style={{ color: '#6FE6D4' }}
                  >
                    Mentor tip
                  </p>
                  <p className="mt-1 text-[8.6pt] leading-[1.38] text-[#F0F7FA]">
                    {week.mentorTip}
                  </p>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-3.5">
                {week.steps.length > 0 && (
                  <div className="space-y-2.5">
                    <h3 className="font-display text-[11pt] font-bold text-[#12232E]">
                      Build steps
                    </h3>
                    {week.steps.map((step, idx) => (
                      <div key={idx} className="print-avoid-break">
                        <div className="flex items-start gap-2.5">
                          <span
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[8.5pt] font-bold text-white"
                            style={{ backgroundColor: '#1D5B79' }}
                          >
                            {idx + 1}
                          </span>
                          <p className="text-[9.4pt] leading-[1.42] text-[#12232E]">
                            {step.text}
                          </p>
                        </div>

                        {step.code && (
                          <div
                            className="print-code mt-2 overflow-hidden rounded-xl"
                            style={{ backgroundColor: '#F1F6F8' }}
                          >
                            <div
                              className="px-3.5 py-1.5 font-mono text-[8pt] font-semibold"
                              style={{ backgroundColor: '#152834', color: '#6FE6D4' }}
                            >
                              {step.code.label}
                            </div>
                            <pre className="p-3 font-mono text-[7.6pt] leading-[1.38] text-[#12232E]">
                              <code>{step.code.source}</code>
                            </pre>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {week.tracks && week.tracks.length > 0 && (
                  <div className="print-avoid-break grid grid-cols-2 gap-3 pt-1">
                    {week.tracks.map((tr) => (
                      <div
                        key={tr.name}
                        className="rounded-xl px-3.5 py-3"
                        style={{ backgroundColor: '#E4F6F2' }}
                      >
                        <p className="font-display text-[9.5pt] font-bold text-[#0F7A6D]">
                          {tr.name}
                        </p>
                        <p className="mt-1 text-[8.6pt] leading-[1.36] text-[#12232E]">
                          {tr.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {week.missionCards && week.missionCards.length > 0 && (
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-display text-[11pt] font-bold text-[#12232E]">
                        Pick one Mission Card
                      </h3>
                      {week.v1Rule && (
                        <p className="mt-1 text-[9pt] leading-snug text-[#0F7A6D] font-semibold">
                          V1 rule: {week.v1Rule}
                        </p>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {week.missionCards.map((card) => (
                        <div
                          key={card.id}
                          className="print-avoid-break rounded-xl px-3.5 py-3"
                          style={{ backgroundColor: '#E4F6F2' }}
                        >
                          <p className="font-display text-[10pt] font-bold text-[#12232E]">
                            {card.name}
                          </p>
                          <p className="mt-0.5 text-[8.2pt] font-semibold text-[#0F7A6D]">
                            {card.concept}
                          </p>
                          <p className="mt-1.5 text-[8.6pt] leading-[1.36] text-[#334B59]">
                            {card.objective}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {week.pitchFrame && (
                  <div
                    className="print-avoid-break rounded-xl px-4 py-3.5"
                    style={{ backgroundColor: '#F1F6F8' }}
                  >
                    <h3 className="font-display text-[10.5pt] font-bold text-[#1D5B79]">
                      60-second pitch frame
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-[9.2pt] leading-[1.4] text-[#12232E]">
                      {pitchFrame.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    <p className="mt-2.5 text-[8.4pt] text-[#4E6877]">{pitchNote}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between text-[8.2pt] text-[#4E6877]">
              <span>Project Digital Divide · Arduino Workshop Guide ({summary.label})</span>
              <span className="font-semibold tabular-nums text-[#1D5B79]">
                Page {week.number + 1} of {weeks.length + 1}
              </span>
            </div>
          </section>
        )
      })}
    </div>
  )
}

export default function WorkshopExplorer() {
  const [track, setTrack] = useState<TrackLength>('4-week')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const weeks = getTrackWeeks(track)
  const safeIndex = Math.min(selectedIndex, weeks.length - 1)
  const current = weeks[safeIndex]

  const { getTabRef, handleKeyDown } = useRovingTabs({
    count: weeks.length,
    onSelect: setSelectedIndex,
    orientation: 'both',
  })

  function switchTrack(nextTrack: TrackLength) {
    setTrack(nextTrack)
    setSelectedIndex(0)
  }

  function go(index: number) {
    const clamped = (index + weeks.length) % weeks.length
    setSelectedIndex(clamped)
  }

  return (
    <div className="print-reset-shell">
      <div className="no-print space-y-12">
        <div className="flex flex-col gap-4 rounded-2xl bg-wash p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div role="group" aria-label="Choose workshop length" className="flex flex-wrap gap-2">
            {trackSummaries.map((item) => {
              const active = track === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => switchTrack(item.id)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-[background-color,color,transform] duration-150 active:scale-[0.975] sm:text-[15px] ${
                    active
                      ? 'bg-accent text-accent-fg'
                      : 'bg-surface text-heading hover:bg-tint'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`text-sm font-medium tabular-nums ${
                      active ? 'text-accent-tint' : 'text-muted'
                    }`}
                  >
                    ({item.pages} pages)
                  </span>
                </button>
              )
            })}
          </div>

          <button type="button" onClick={() => window.print()} className="btn-primary shrink-0">
            <Printer size={16} aria-hidden="true" />
            Print / Save as PDF
          </button>
        </div>

        <section id="safety">
          <h2 className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
            Four rules before you plug in
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {safetyRules.map((rule) => (
              <div key={rule.id} className="rounded-2xl bg-tint p-5">
                <SafetyIcon name={rule.id} className="h-11 w-11 text-accent" />
                <h3 className="mt-3 font-display text-xl font-bold text-heading">{rule.title}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-ink">{rule.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="weeks" className="grid gap-8 lg:grid-cols-[17.5rem_1fr] lg:items-start lg:gap-10">
          <div
            role="tablist"
            aria-label="Workshop weeks"
            className="flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-24 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {weeks.map((week, idx) => {
              const active = idx === safeIndex
              return (
                <button
                  key={week.id}
                  ref={getTabRef(idx)}
                  id={`week-tab-${week.slug}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`week-panel-${week.slug}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelectedIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`flex min-h-[52px] min-w-[13.5rem] flex-col rounded-xl px-4 py-3 text-left transition-[background-color,color,transform] duration-150 active:scale-[0.98] lg:min-w-0 ${
                    active
                      ? 'bg-accent text-accent-fg'
                      : 'bg-wash text-heading hover:bg-tint'
                  }`}
                >
                  <span
                    className={`text-sm font-semibold tabular-nums ${
                      active ? 'text-accent-tint' : 'text-seafoam-text'
                    }`}
                  >
                    Week {week.number} &middot; {week.minutes} min
                  </span>
                  <span className="mt-0.5 text-base font-semibold leading-snug">{week.title}</span>
                </button>
              )
            })}
          </div>

          <article
            key={`${track}-${current.id}`}
            id={`week-panel-${current.slug}`}
            role="tabpanel"
            aria-labelledby={`week-tab-${current.slug}`}
            className="min-w-0 space-y-8 rounded-2xl bg-surface p-6 shadow-sm sm:p-8 lg:p-10"
          >
            <header className="space-y-2">
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold tabular-nums text-seafoam-text">
                <span>Week {current.number}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{current.minutes} minutes</span>
              </div>
              <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-heading sm:text-4xl">
                {current.title}
              </h2>
              <p className="max-w-2xl text-base leading-[1.68] text-ink sm:text-[17px]">
                {current.bigIdea}
              </p>
            </header>

            <div className="rounded-xl bg-tint p-5">
              <h3 className="font-display text-lg font-bold text-heading">Materials (per pair)</h3>
              <p className="mt-1.5 text-base leading-relaxed text-ink">
                {current.materials.join(' · ')}
              </p>
            </div>

            <AgendaBar agenda={current.agenda} />

            {current.steps.length > 0 && (
              <div>
                <h3 className="font-display text-xl font-bold text-heading">Step by step</h3>
                <ol className="mt-4 space-y-5">
                  {current.steps.map((step, idx) => (
                    <li key={idx} className="grid grid-cols-[2rem_1fr] gap-3">
                      <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-sm font-semibold tabular-nums text-accent-fg">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-base leading-[1.68] text-ink">{step.text}</p>
                        {step.code && <CodeBlock code={step.code} />}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {current.tracks && current.tracks.length > 0 && (
              <div>
                <h3 className="font-display text-xl font-bold text-heading">Pick a track</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {current.tracks.map((item) => (
                    <div key={item.name} className="rounded-xl bg-tint p-5">
                      <p className="font-display text-lg font-bold text-heading">{item.name}</p>
                      <p className="mt-1.5 text-base leading-relaxed text-ink">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {current.missionCards && current.missionCards.length > 0 && (
              <div>
                <h3 className="font-display text-xl font-bold text-heading">Mission cards</h3>
                {current.v1Rule && (
                  <p className="mt-2 text-base font-medium text-seafoam-text">{current.v1Rule}</p>
                )}
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {current.missionCards.map((card) => (
                    <div key={card.id} className="rounded-xl bg-tint p-5">
                      <p className="font-display text-lg font-bold text-heading">{card.name}</p>
                      <p className="mt-1 text-sm font-semibold text-seafoam-text">{card.concept}</p>
                      <p className="mt-2 text-base leading-relaxed text-ink">{card.objective}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {current.pitchFrame && <PitchBlock />}

            <div className="rounded-xl bg-wash p-5">
              <h3 className="font-display text-lg font-bold text-heading">Mentor tip</h3>
              <p className="mt-1 text-base leading-relaxed text-ink">{current.mentorTip}</p>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2">
              <button type="button" onClick={() => go(safeIndex - 1)} className="btn-secondary">
                <ChevronLeft size={16} aria-hidden="true" />
                Prev week
              </button>
              <span className="text-sm font-semibold tabular-nums text-muted">
                {current.number} / {weeks.length}
              </span>
              <button type="button" onClick={() => go(safeIndex + 1)} className="btn-secondary">
                Next week
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </article>
        </section>
      </div>

      <PrintHandoutSheet track={track} weeks={weeks} />
    </div>
  )
}
