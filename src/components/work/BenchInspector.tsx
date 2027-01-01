'use client'

import { useState } from 'react'
import { Check, Laptop } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { bench } from '@/data/inventory'
import { useRovingTabs } from '@/components/Tabs'

const osNotes: Record<string, string> = {
  Lubuntu:
    'Lightweight LXQt desktop tested on the Dell Latitude 3130 with 4 GB of RAM for cold boot and browser responsiveness.',
  'Linux Mint Xfce':
    'Familiar Windows-like layout paired with the Xfce desktop environment to keep memory use low on older Intel Pentium Silver chips.',
  'ChromeOS Flex':
    'Browser-first operating system tested for simple schoolwork workflows and quick startup on 4 GB machines.',
  'Raspberry Pi Desktop':
    'Debian-based lightweight desktop tested as another low-memory option for daily student browsing and docs.',
}

export default function BenchInspector() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const selectedOs = bench.operatingSystems[selectedIndex]
  const { getTabRef, handleKeyDown } = useRovingTabs({
    count: bench.operatingSystems.length,
    onSelect: setSelectedIndex,
    orientation: 'both',
  })

  return (
    <div className="border-t border-line pt-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-sm font-medium text-teal-mid">
            <Laptop size={16} aria-hidden="true" />
            {bench.machine}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
            Operating systems in testing
          </h3>
        </div>
        <p className="text-sm text-muted">{bench.specs.join(' · ')}</p>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <div role="tablist" aria-label="Operating systems in testing" className="grid gap-2 sm:grid-cols-2">
            {bench.operatingSystems.map((os, idx) => {
              const active = idx === selectedIndex
              return (
                <button
                  key={os}
                  ref={getTabRef(idx)}
                  id={`os-tab-${idx}`}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-controls={`os-panel-${idx}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelectedIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`relative min-h-[48px] rounded-lg border px-4 py-3 text-left text-base font-semibold transition-colors ${
                    active
                      ? 'border-accent bg-accent text-accent-fg'
                      : 'border-line bg-canvas text-heading hover:bg-wash'
                  }`}
                >
                  {os}
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selectedOs}
              id={`os-panel-${selectedIndex}`}
              role="tabpanel"
              aria-labelledby={`os-tab-${selectedIndex}`}
              initial={{ opacity: 0.7, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.7, y: -4 }}
              transition={{ duration: 0.14 }}
              className="mt-5 rounded-xl bg-tint p-5 sm:p-6"
            >
              <p className="font-display text-xl font-bold text-heading">{selectedOs}</p>
              <p className="mt-2 text-base leading-relaxed text-ink">{osNotes[selectedOs]}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <h4 className="font-display text-xl font-bold text-heading">What we check on each unit</h4>
          <ul className="mt-4 space-y-3">
            {bench.checks.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base text-ink">
                <Check
                  size={18}
                  className="mt-0.5 shrink-0 text-brand-slate dark:text-brand-teal"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-line pt-4 text-sm font-medium leading-relaxed text-heading">
            {bench.note}
          </p>
        </div>
      </div>
    </div>
  )
}
