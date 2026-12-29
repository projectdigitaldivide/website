import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import {
  basisNote,
  batches,
  inventoryCards,
  inventoryTotals,
  inventoryUpdated,
  pilotStatus,
  valueNotes,
  valueTotals,
} from '@/data/inventory'
import { photos } from '@/data/photos'
import BenchInspector from '@/components/work/BenchInspector'
import WorkshopExplorer from '@/components/work/WorkshopExplorer'
import { FadeUp } from '@/components/MotionPrimitives'

export const metadata: Metadata = {
  title: 'Our Work',
  description:
    'Inventory, bench OS testing, and the eight-week Arduino workshop curriculum from Project Digital Divide in Pearland, Texas.',
  alternates: { canonical: '/work' },
}

const formatUsd = (value: number) => `$${value.toLocaleString('en-US')}`

export default function WorkPage() {
  return (
    <>
      <section className="no-print border-b border-line">
        <div className="container-page py-12 sm:py-16">
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.025em] text-heading sm:text-6xl">
            Our Work
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink sm:text-xl">
            200 laptops and 200 chargers collected from Alvin ISD and Klein ISD, plus our separate
            eight-week Arduino workshop curriculum.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#numbers" className="btn-primary">
              Hardware &amp; Numbers
            </a>
            <a href="#workshop" className="btn-secondary">
              Arduino Workshop
            </a>
          </div>
        </div>
      </section>

      <section id="numbers" className="scroll-mt-24 py-16 sm:py-20">
        <div className="container-page space-y-16">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-heading sm:text-4xl">
                Hardware &amp; Numbers
              </h2>
              <p className="text-sm text-muted">Last updated {inventoryUpdated}</p>
            </div>

            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-y-2 border-line py-8 sm:grid-cols-4 sm:gap-0 sm:divide-x-2 sm:divide-line-soft">
              <li className="sm:pr-8">
                <p className="font-display text-4xl font-extrabold text-heading tabular-nums sm:text-5xl">
                  {inventoryTotals.laptops}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">laptops sourced</p>
              </li>
              <li className="sm:px-8">
                <p className="font-display text-4xl font-extrabold text-heading tabular-nums sm:text-5xl">
                  {inventoryTotals.chargers}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">chargers collected</p>
              </li>
              <li className="sm:px-8">
                <p className="font-display text-4xl font-extrabold text-heading tabular-nums sm:text-5xl">
                  {inventoryTotals.districts}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">school districts</p>
              </li>
              <li className="sm:pl-8">
                <p className="font-display text-4xl font-extrabold text-heading tabular-nums sm:text-5xl">
                  {pilotStatus.devicesDeployed}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">placed with students yet</p>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              What we collected
            </h3>
            <div className="mt-8 grid gap-8 lg:grid-cols-3">
              {inventoryCards.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-2xl border-2 border-line bg-surface shadow-[4px_4px_0_0_var(--border)]"
                >
                  {item.photo ? (
                    <div className="overflow-hidden bg-wash">
                      <img
                        src={item.photo}
                        alt={item.photoAlt ?? item.name}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] flex-col justify-between border-b-2 border-line-soft bg-wash p-6 workshop-grid">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-teal-deep dark:text-[#A3E8DE]">
                        Accessories &middot; 200 bricks
                      </span>
                      <p className="font-display text-2xl font-extrabold text-heading">
                        100 Dell 65W + 100 Lenovo 45W USB-C
                      </p>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-sm font-medium text-brand-slate dark:text-brand-teal">
                      {item.district} &middot; {item.count} units
                    </p>
                    <h4 className="mt-2 font-display text-2xl font-bold leading-snug text-heading">
                      {item.name}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink">{item.specs.join(' · ')}</p>
                    <p className="mt-auto border-t border-line pt-4 text-sm font-semibold text-heading">
                      {formatUsd(item.used.value)} used &middot; {formatUsd(item.retail.value)}{' '}
                      retail
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 text-base leading-relaxed text-ink">
              All {inventoryTotals.laptops} laptops and {inventoryTotals.chargers} chargers, low-end
              estimate:{' '}
              <strong className="font-semibold text-heading">
                {formatUsd(inventoryTotals.usedValue)} used value
              </strong>
              . Retail replacement:{' '}
              <strong className="font-semibold text-heading">
                {formatUsd(inventoryTotals.retailValue)}
              </strong>
              .
            </p>
          </div>

          <FadeUp>
            <BenchInspector />
          </FadeUp>

          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              Where it came from
            </h3>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {batches.map((batch) => (
                <article
                  key={batch.district}
                  className="overflow-hidden rounded-2xl border-2 border-line bg-surface shadow-[4px_4px_0_0_var(--border)]"
                >
                  <img
                    src={batch.photo}
                    alt={batch.photoAlt}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-4">
                      <img
                        src={batch.logo}
                        alt={`${batch.district} logo`}
                        width={batch.logoWidth}
                        height={batch.logoHeight}
                        loading="lazy"
                        className="logo-mark"
                      />
                      <span className="text-sm font-medium text-ink">
                        {batch.status} in {batch.date}
                      </span>
                    </div>
                    <h4 className="mt-4 font-display text-2xl font-bold text-heading">
                      {batch.district}
                    </h4>
                    <p className="mt-1 text-base font-medium text-heading">{batch.model}</p>
                    <p className="mt-1.5 text-base leading-relaxed text-ink">{batch.detail}</p>
                  </div>
                </article>
              ))}
            </div>
            <Link href="/updates/klein-isd-pickup" className="link-more mt-6">
              Read the Klein ISD pickup story
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <details className="rounded-2xl border-2 border-line bg-wash p-6 sm:p-8">
            <summary className="cursor-pointer font-display text-2xl font-bold text-heading">
              How we estimated these values
            </summary>
            <div className="mt-6 space-y-6 border-t border-line pt-6">
              <p className="max-w-3xl text-base leading-relaxed text-ink">{basisNote}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                {valueTotals.map((total) => (
                  <div key={total.id} className="rounded-xl border-2 border-line bg-surface shadow-[3px_3px_0_0_var(--border)] p-5">
                    <p className="text-sm font-medium text-muted">{total.basis}</p>
                    <p className="mt-1 font-display text-3xl font-extrabold text-heading">
                      {formatUsd(total.value)}
                    </p>
                    <p className="mt-1 text-sm text-ink">{total.name}</p>
                  </div>
                ))}
              </div>
              <div className="divide-y divide-line border-t border-line">
                {valueNotes.map((note) => (
                  <div key={note.title} className="py-4">
                    <h4 className="text-base font-semibold text-heading">{note.title}</h4>
                    <p className="mt-1 max-w-3xl text-sm leading-relaxed text-ink">{note.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </details>
        </div>
      </section>

      <section
        id="workshop"
        className="scroll-mt-24 border-t border-line bg-wash py-16 workshop-grid sm:py-24"
      >
        <div className="container-page space-y-12">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
            <div>
              <p className="font-mono text-sm font-medium text-brand-slate dark:text-brand-teal">
                Separate program
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.02em] text-heading sm:text-5xl">
                Eight weeks, one Arduino, built in pairs.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
                Our Arduino workshop is a separate program from our laptop work. Eight weekly
                sessions run 60 minutes each for pairs sharing one Arduino Uno kit, ending with Demo
                Day, a 90-minute showcase.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border-2 border-line bg-surface shadow-[4px_4px_0_0_var(--border)] print:hidden">
              <img
                src={photos.laptopStacks.src}
                alt={photos.laptopStacks.alt}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
          </div>

          <WorkshopExplorer />

          <div className="no-print flex flex-col gap-5 rounded-2xl border-2 border-line bg-surface shadow-[4px_4px_0_0_var(--border)] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div>
              <h3 className="font-display text-2xl font-bold text-heading sm:text-3xl">
                Bring this workshop to your school.
              </h3>
              <p className="mt-2 max-w-xl text-base text-ink">
                Volunteer as a mentor or send us a note if you would like to host a session.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/action#volunteer" className="btn-primary">
                Volunteer
              </Link>
              <Link href="/action#donate" className="btn-secondary">
                Talk to us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
