import type { Metadata } from 'next'
import ActionHub from '@/components/action/ActionHub'

export const metadata: Metadata = {
  title: 'Take Action',
  description:
    'Request a laptop, donate parts or retired devices through HCB, or volunteer with Project Digital Divide in Pearland, Texas.',
  alternates: { canonical: '/action' },
}

export default function ActionPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page py-12 sm:py-16">
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.025em] text-heading sm:text-6xl">
            Take action
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink sm:text-xl">
            Request a laptop for a student, donate parts or retired hardware, or join us on the
            bench.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-page">
          <ActionHub />
        </div>
      </section>
    </>
  )
}
