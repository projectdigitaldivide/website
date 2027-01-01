'use client'

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { photos } from '@/data/photos'
import { getOptimizedImage } from '@/lib/images'
import { SPRING_TACTILE } from '@/components/MotionPrimitives'
import { useRovingTabs } from '@/components/Tabs'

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
  const benchImg = getOptimizedImage(photos.benchJoshua.src)
  const { getTabRef, handleKeyDown } = useRovingTabs({
    count: benchStages.length,
    onSelect: setActiveIndex,
    orientation: 'vertical',
  })

  return (
    <div className="grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-14">
      <div>
        <h2 className="font-display text-3xl font-extrabold leading-[1.08] text-heading sm:text-4xl">
          How we prep every laptop
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
          Select a step below to see what happens on our bench before a laptop goes to a student.
        </p>

        <div
          role="tablist"
          aria-label="Bench checklist steps"
          aria-orientation="vertical"
          className="mt-7 divide-y divide-line border-y border-line"
        >
          {benchStages.map((stage, idx) => {
            const isActive = idx === activeIndex
            const tabId = `bench-tab-${stage.id}`
            const panelId = `bench-panel-${stage.id}`
            return (
              <div
                key={stage.id}
                className={`transition-colors duration-150 ${
                  isActive
                    ? 'border-l-[3px] border-l-accent bg-canvas'
                    : 'border-l-[3px] border-l-transparent hover:bg-canvas/50'
                }`}
              >
                <button
                  ref={getTabRef(idx)}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={panelId}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="flex min-h-[54px] w-full items-center gap-3.5 px-4 py-3.5 text-left sm:px-5"
                >
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                      isActive
                        ? 'border-accent bg-accent text-accent-fg'
                        : 'border-line bg-canvas text-muted'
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
                      id={panelId}
                      role="tabpanel"
                      aria-labelledby={tabId}
                      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={prefersReduced ? { duration: 0.12 } : SPRING_TACTILE}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-5 pl-[3.25rem] pt-1 sm:px-5 sm:pl-[3.5rem]">
                        <p className="text-base leading-relaxed text-ink">{stage.detail}</p>
                        <p className="mt-2 font-mono text-sm font-medium text-teal-mid">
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

      <div className="overflow-hidden rounded-xl bg-canvas">
        <img
          src={benchImg.src}
          srcSet={benchImg.srcSet}
          sizes="(min-width: 1024px) 45vw, 100vw"
          width={benchImg.width}
          height={benchImg.height}
          alt={photos.benchJoshua.alt}
          loading="lazy"
          className="aspect-[3/2] w-full object-cover"
        />
      </div>
    </div>
  )
}
