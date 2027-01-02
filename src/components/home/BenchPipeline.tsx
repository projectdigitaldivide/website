'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { photos } from '@/data/photos'
import { getOptimizedImage } from '@/lib/images'
import { useRovingTabs } from '@/components/Tabs'

const benchStages = [
  {
    id: 'intake',
    title: 'Intake & cleaning',
    detail:
      'We unload each district pickup, wipe down every laptop, and peel off old asset tags.',
    photo: photos.alvinTrunk,
  },
  {
    id: 'hardware',
    title: 'Hardware check',
    detail:
      'We check screens, keyboards, trackpads, Wi-Fi, and USB-C ports. About one in five needs a small part.',
    photo: photos.josephStacks,
  },
  {
    id: 'software',
    title: 'Software & speed',
    detail:
      'We test light operating systems to find one that boots fast and handles schoolwork tabs smoothly.',
    photo: photos.joshuaCouchLaptops,
  },
  {
    id: 'ready',
    title: 'Logged & ready',
    detail:
      'Each machine is logged by serial number and hardware status before we pack it for students.',
    photo: photos.benchJoshua,
  },
]

export default function BenchPipeline() {
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReduced = useReducedMotion()
  const activeStage = benchStages[activeIndex]
  const activeImg = getOptimizedImage(activeStage.photo.src)

  const { getTabRef, handleKeyDown } = useRovingTabs({
    count: benchStages.length,
    onSelect: setActiveIndex,
    orientation: 'vertical',
  })

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
      <div>
        <h2 className="font-display text-3xl font-bold leading-[1.08] text-heading sm:text-4xl">
          How we prep every laptop
        </h2>
        <p className="mt-2.5 text-base leading-relaxed text-ink sm:text-[17px]">
          Tap a step to see it on our bench.
        </p>

        <div
          role="tablist"
          aria-label="Laptop prep steps"
          className="mt-6 space-y-2"
        >
          {benchStages.map((stage, idx) => {
            const active = idx === activeIndex
            return (
              <button
                key={stage.id}
                ref={getTabRef(idx)}
                id={`bench-tab-${stage.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`bench-panel-${stage.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`block min-h-[44px] w-full rounded-xl px-4 py-3.5 text-left transition-[background-color,transform] duration-150 active:scale-[0.985] ${
                  active ? 'bg-tint' : 'bg-transparent hover:bg-wash'
                }`}
              >
                <span
                  className={`block font-display text-lg font-semibold leading-snug ${
                    active ? 'text-seafoam-text' : 'text-heading'
                  }`}
                >
                  {stage.title}
                </span>
                <span className="mt-1 block text-base leading-relaxed text-ink">
                  {stage.detail}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div
        id={`bench-panel-${activeStage.id}`}
        role="tabpanel"
        aria-labelledby={`bench-tab-${activeStage.id}`}
        className="overflow-hidden rounded-2xl bg-wash"
      >
        <motion.img
          key={activeStage.id}
          src={activeImg.src}
          srcSet={activeImg.srcSet}
          sizes="(min-width: 1024px) 52vw, 100vw"
          width={activeImg.width}
          height={activeImg.height}
          alt={activeStage.photo.alt}
          initial={prefersReduced ? false : { opacity: 0.72 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="aspect-[3/2] w-full object-cover"
        />
      </div>
    </div>
  )
}
