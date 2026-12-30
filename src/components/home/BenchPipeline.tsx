'use client'

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { photos } from '@/data/photos'
import { SPRING_TACTILE } from '@/components/MotionPrimitives'

interface BenchStage {
  id: string
  title: string
  detail: string
  note: string
}

const benchStages: BenchStage[] = [
  {
    id: 'intake',
    title: 'Intake and cleaning',
    detail:
      'Every laptop is unloaded from the district pickup, cleaned inside and out, and cleared of old asset tags.',
    note: '200 laptops and 200 USB-C chargers logged from Alvin ISD and Klein ISD.',
  },
  {
    id: 'hardware',
    title: 'Hardware check',
    detail:
      'Screens, keyboards, trackpads, Wi-Fi cards, audio jacks, and USB-C charging ports are checked one unit at a time.',
    note: 'About one in five machines needs a minor part swapped. The rest need software.',
  },
  {
    id: 'software',
    title: 'Software and speed test',
    detail:
      'On our Dell Latitude 3130s, we time cold boot and check idle memory with eight open browser tabs across Lubuntu, Linux Mint Xfce, ChromeOS Flex, and Raspberry Pi Desktop.',
    note: 'Goal: smooth daily schoolwork on modest 4 GB hardware.',
  },
  {
    id: 'ready',
    title: 'Ready for students',
    detail:
      'Each machine is tracked by serial number, hardware status, and readiness before joining our first planned distribution batch.',
    note: 'First batch is prepping now. 0 placed with students yet.',
  },
]

export default function BenchPipeline() {
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReduced = useReducedMotion()

  return (
    <div className="grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-14">
      <div>
        <h2 className="font-display text-3xl font-extrabold leading-[1.08] text-heading sm:text-4xl">
          How we prep every laptop
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
          Select a step below to see what happens on our bench before a laptop goes to a student.
        </p>

        <div role="tablist" aria-label="Bench checklist steps" className="mt-7 space-y-2.5">
          {benchStages.map((stage, idx) => {
            const isActive = idx === activeIndex
            return (
              <div
                key={stage.id}
                className={`overflow-hidden rounded-xl border border-line transition-colors duration-150 ${
                  isActive ? 'bg-surface' : 'bg-canvas/70 hover:bg-surface/80'
                }`}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className="flex min-h-[52px] w-full items-center gap-3.5 px-5 py-3.5 text-left"
                >
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                      isActive
                        ? 'border-[#1E4959] bg-[#1E4959] text-white dark:border-[#7AB8CA] dark:bg-[#7AB8CA] dark:text-[#0D1117]'
                        : 'border-line bg-surface text-muted'
                    }`}
                  >
                    <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="font-display text-base font-bold text-heading sm:text-lg">
                    {stage.title}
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
                      <div className="border-t border-line-soft px-5 pb-4 pt-3.5">
                        <p className="text-base leading-relaxed text-ink">{stage.detail}</p>
                        <p className="mt-2 font-mono text-xs font-medium text-brand-slate dark:text-brand-teal">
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

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <img
          src={photos.benchJoshua.src}
          alt={photos.benchJoshua.alt}
          loading="lazy"
          className="aspect-[3/2] w-full object-cover"
        />
      </div>
    </div>
  )
}
