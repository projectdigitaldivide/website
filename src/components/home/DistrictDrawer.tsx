'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { SPRING_TACTILE } from '@/components/MotionPrimitives'

const items = [
  {
    q: 'Who else has done this?',
    a: 'Alvin ISD donated 100 Dell Latitude 3130 laptops and chargers, and Klein ISD donated 100 Lenovo 500e Gen 3 Chromebooks and chargers.',
  },
  {
    q: 'What happens to old data and district stickers?',
    a: 'We peel off old district asset tags, clean every laptop, and do a fresh operating system install before a student ever sees it.',
  },
  {
    q: 'Is it extra work for our staff?',
    a: 'No. We coordinate around your warehouse schedule, sign the transfer paperwork, and load the devices ourselves.',
  },
]

export default function DistrictDrawer() {
  const [open, setOpen] = useState(false)
  const prefersReduced = useReducedMotion()

  return (
    <div className="mt-6 border-t border-white/15 pt-4">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="district-qa-panel"
        className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-white transition-colors hover:text-band-accent"
      >
        <span>Work at a school district?</span>
        <ChevronDown
          size={18}
          aria-hidden="true"
          className={`text-band-accent transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="district-qa-panel"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={prefersReduced ? { duration: 0.12 } : SPRING_TACTILE}
            className="overflow-hidden"
          >
            <div className="mt-3 space-y-4 rounded-xl border border-white/12 bg-band-surface p-5 sm:p-6">
              {items.map((item) => (
                <div key={item.q}>
                  <p className="text-base font-semibold text-white">{item.q}</p>
                  <p className="mt-1 text-base leading-relaxed text-band-muted">{item.a}</p>
                </div>
              ))}
              <div className="border-t border-white/12 pt-3">
                <Link
                  href="/action#donate"
                  className="inline-flex min-h-[44px] items-center font-semibold text-white underline decoration-band-accent decoration-2 underline-offset-4 transition-colors hover:decoration-white"
                >
                  Offer retired laptops
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
