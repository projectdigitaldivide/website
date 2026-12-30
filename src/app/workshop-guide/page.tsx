import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import WorkshopExplorer from '@/components/work/WorkshopExplorer'
import PrintGuideButton from '@/components/work/PrintGuideButton'

export const metadata: Metadata = {
  title: 'Arduino Workshop Guide',
  description:
    'Printable eight-week Arduino workshop guide from Project Digital Divide in Pearland, Texas.',
  alternates: { canonical: '/workshop-guide' },
}

export default function WorkshopGuidePage() {
  return (
    <div className="bg-canvas py-10 sm:py-14">
      <div className="container-page space-y-10">
        <header className="no-print flex flex-col gap-6 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link href="/work#workshop" className="link-more text-sm">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to Our Work
            </Link>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.025em] text-heading sm:text-5xl">
              Arduino Workshop Guide
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink sm:text-lg">
              Eight 60-minute weekly sessions for pairs sharing one Arduino Uno kit, ending with a
              90-minute Demo Day showcase.
            </p>
          </div>
          <div className="shrink-0">
            <PrintGuideButton />
          </div>
        </header>

        <WorkshopExplorer />
      </div>
    </div>
  )
}
