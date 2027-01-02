'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { bench } from '@/data/inventory'
import { useRovingTabs } from '@/components/Tabs'

const osNotes: Record<string, string> = {
  Lubuntu:
    'Fast, light Linux that starts up quickly and stays snappy with several tabs open.',
  'Linux Mint Xfce':
    'Feels close to Windows, so students already know where things are, without slowing down older hardware.',
  'ChromeOS Flex':
    'Runs like a Chromebook, with fast startup and straight into Google Docs and school portals.',
  'Raspberry Pi Desktop':
    'Simple, light desktop we are testing alongside Lubuntu for everyday homework and browsing.',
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
    <div>
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
          Operating systems in testing
        </h2>
        <p className="mt-2 text-base text-ink">
          {bench.machine} &middot; {bench.specs.join(', ')}
        </p>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-10">
        <div>
          <div role="tablist" aria-label="Operating systems in testing" className="grid gap-2.5 sm:grid-cols-2">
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
                  className={`relative min-h-[48px] rounded-lg border px-4 py-3 text-left text-base font-semibold transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] ${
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

          <motion.div
            key={selectedOs}
            id={`os-panel-${selectedIndex}`}
            role="tabpanel"
            aria-labelledby={`os-tab-${selectedIndex}`}
            initial={{ opacity: 0.7, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.14 }}
            className="mt-5 rounded-2xl bg-tint p-5 sm:p-6"
          >
            <p className="font-display text-xl font-bold text-heading">{selectedOs}</p>
            <p className="mt-2 text-base leading-relaxed text-ink">{osNotes[selectedOs]}</p>
          </motion.div>
        </div>

        <div className="rounded-2xl bg-wash p-6 sm:p-7">
          <h3 className="font-display text-xl font-bold text-heading">What we check on every laptop</h3>
          <ul className="mt-4 space-y-3">
            {bench.checks.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base text-ink">
                <Check
                  size={18}
                  className="mt-1 shrink-0 text-seafoam-text"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-base font-medium leading-relaxed text-heading">
            {bench.note}
          </p>
        </div>
      </div>
    </div>
  )
}
