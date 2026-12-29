'use client'

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { photos } from '@/data/photos'
import { SPRING_TACTILE } from '@/components/MotionPrimitives'

interface BenchStage {
  id: string
  code: string
  title: string
  detail: string
  note: string
}

const benchStages: BenchStage[] = [
  {
    id: 'intake',
    code: 'CHECK 01',
    title: 'Intake & de-sticker',
    detail:
      'Every laptop is unloaded from the district pickup, cleaned inside and out, and cleared of old asset tags.',
    note: '200 laptops and 200 USB-C chargers logged from Alvin ISD and Klein ISD.',
  },
  {
    id: 'triage',
    code: 'CHECK 02',
    title: 'Hardware triage',
    detail:
      'Screens, keyboards, trackpads, Wi-Fi cards, audio jacks, and USB-C charging ports are checked one unit at a time.',
    note: 'About one in five machines needs a minor part swapped. The rest need software.',
  },
  {
    id: 'os-test',
    code: 'CHECK 03',
    title: 'OS & 8-tab test',
    detail:
      'On our Dell Latitude 3130s (4 GB RAM), we time cold boot and check idle memory with eight open browser tabs across Lubuntu, Linux Mint Xfce, ChromeOS Flex, and Raspberry Pi Desktop.',
    note: 'Goal: smooth daily schoolwork on modest 4 GB hardware.',
  },
  {
    id: 'logging',
    code: 'CHECK 04',
    title: 'Serial logging & sorting',
    detail:
      'Each device is tracked by serial number, hardware status, and readiness before joining our first planned distribution batch.',
    note: 'First batch is prepping now — 0 placed with students yet.',
  },
]

export default function BenchPipeline() {
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReduced = useReducedMotion()
  const active = benchStages[activeIndex]

  return (
    <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-14">
      <div>
        <h2 className="font-display text-3xl font-extrabold leading-[1.06] text-heading sm:text-5xl">
          How a retired school laptop gets bench-ready.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
          Tap any step below to see what we check on our table before a laptop is ready for a
          student.
        </p>

        <div
          role="tablist"
          aria-label="Bench checklist steps"
          className="mt-8 space-y-3"
        >
          {benchStages.map((stage, idx) => {
            const isActive = idx === activeIndex
            return (
              <div
                key={stage.id}
                className={`overflow-hidden rounded-xl border-2 border-line transition-transform duration-150 ${
                  isActive
                    ? 'bg-surface shadow-[4px_4px_0_0_var(--border)]'
                    : 'bg-wash hover:-translate-y-[3px] active:scale-[0.98]'
                }`}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 border-line ${
                        isActive
                          ? 'bg-[#46C0A9] text-[#0F172A]'
                          : 'bg-surface text-heading'
                      }`}
                    >
                      <Check size={15} strokeWidth={2.75} aria-hidden="true" />
                    </span>
                    <span className="font-display text-lg font-bold text-heading">
                      {stage.title}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-xs font-semibold text-muted">
                    {stage.code}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={prefersReduced ? { duration: 0.12 } : SPRING_TACTILE}
                      className="overflow-hidden"
                    >
                      <div className="border-t-2 border-line-soft px-5 pb-4 pt-3.5">
                        <p className="text-base leading-relaxed text-ink">{stage.detail}</p>
                        <p className="mt-2 font-mono text-xs font-medium text-brand-teal-deep dark:text-[#A3E8DE]">
                          {stage.note}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>

      <div className="relative">
        <div className="card-tactile relative overflow-hidden p-2.5 sm:p-3">
          <img
            src={photos.benchJoshua.src}
            alt={photos.benchJoshua.alt}
            loading="lazy"
            className="aspect-[3/2] w-full rounded-lg object-cover"
          />
        </div>
        <span className="absolute -top-3.5 right-4 inline-flex -rotate-2 items-center rounded-md border-2 border-[#0F172A] bg-[#46C0A9] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0F172A] shadow-[2px_2px_0_0_#0F172A]">
          Bench proof
        </span>
        <p className="mt-4 font-mono text-sm text-ink">
          Active step: <span className="font-semibold text-heading">{active.title}</span>
        </p>
      </div>
    </div>
  )
}
