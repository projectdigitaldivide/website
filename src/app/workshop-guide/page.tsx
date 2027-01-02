import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import WorkshopExplorer from '@/components/work/WorkshopExplorer'

export const metadata: Metadata = {
  title: 'Arduino Workshop Guide',
  description:
    'Printable four- or six-week Arduino workshop guide from Project Digital Divide in Pearland, Texas.',
  alternates: { canonical: '/workshop-guide' },
}

export default function WorkshopGuidePage() {
  return (
    <div className="print-reset-shell bg-canvas py-10 sm:py-14">
      <div className="print-reset-shell container-page space-y-10">
        <header className="no-print space-y-3">
          <Link href="/work#workshop" className="link-more text-sm">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to Our work
          </Link>
          <h1 className="font-display text-3xl font-bold leading-[1.06] tracking-[-0.025em] text-heading sm:text-5xl">
            Arduino Workshop Guide
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink sm:text-[18px]">
            Four- or six-week Arduino workshop guide for pairs sharing one Uno kit. Pick your track
            below to browse online or save a compact color PDF handout.
          </p>
        </header>

        <WorkshopExplorer />
      </div>
    </div>
  )
}
