import type { Metadata } from 'next'
import ActionHub from '@/components/action/ActionHub'

export const metadata: Metadata = {
  title: 'Get Involved',
  description:
    'Donate parts or retired laptops through HCB, volunteer on the bench, or request a laptop with Project Digital Divide in Pearland, Texas.',
  alternates: { canonical: '/action' },
}

export default function ActionPage() {
  return (
    <>
      <section className="bg-canvas pt-12 pb-6 sm:pt-16 sm:pb-8">
        <div className="container-page">
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-heading sm:text-6xl">
            Get involved
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink sm:text-xl">
            Support the bench with parts or retired laptops, join us as a volunteer, or send a
            laptop request for a student.
          </p>
        </div>
      </section>

      <ActionHub />
    </>
  )
}
