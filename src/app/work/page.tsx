import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, FileText } from 'lucide-react'
import {
  batches,
  inventoryCards,
  inventoryTotals,
  inventoryUpdated,
  pilotStatus,
} from '@/data/inventory'
import { photos } from '@/data/photos'
import { getOptimizedImage } from '@/lib/images'
import BenchInspector from '@/components/work/BenchInspector'
import { FadeUp } from '@/components/MotionPrimitives'

export const metadata: Metadata = {
  title: 'Our Work',
  description:
    'Inventory, bench OS testing, and the student workshop guide from Project Digital Divide in Pearland, Texas.',
  alternates: { canonical: '/work' },
}

const formatUsd = (value: number) => `$${value.toLocaleString('en-US')}`

const chargerSummaryById: Record<string, string> = {
  'dell-3130': '100 Dell 65W USB-C chargers included',
  'lenovo-500e': '100 Lenovo 45W USB-C chargers included',
}

export default function WorkPage() {
  const districtLaptopCards = inventoryCards.filter((item) => item.photo !== null)
  const workshopImg = getOptimizedImage(photos.joshuaWorking.src)

  return (
    <>
      <section className="no-print border-b border-line bg-canvas">
        <div className="container-page py-12 sm:py-16">
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.025em] text-heading sm:text-5xl lg:text-6xl">
            Our work
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink sm:text-xl">
            200 laptops and 200 chargers collected from Alvin ISD and Klein ISD, plus our separate
            eight-week Arduino workshop guide.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#numbers" className="btn-primary">
              Hardware and numbers
            </a>
            <a href="#workshop" className="btn-secondary">
              Workshop guide
            </a>
          </div>
        </div>
      </section>

      <section id="numbers" className="scroll-mt-24 bg-canvas py-14 sm:py-18">
        <div className="container-page space-y-14">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-heading sm:text-4xl">
                Hardware and numbers
              </h2>
              <p className="text-sm text-muted">Last updated {inventoryUpdated}</p>
            </div>

            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-line py-7 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-line">
              <li className="lg:pr-6">
                <p className="font-display text-4xl font-extrabold text-heading tabular-nums">
                  {inventoryTotals.laptops}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">laptops collected</p>
              </li>
              <li className="lg:px-6">
                <p className="font-display text-4xl font-extrabold text-heading tabular-nums">
                  {inventoryTotals.chargers}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">chargers collected</p>
              </li>
              <li className="lg:px-6">
                <p className="font-display text-4xl font-extrabold text-heading tabular-nums">
                  {inventoryTotals.districts}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">partner districts</p>
              </li>
              <li className="lg:px-6">
                <p className="font-display text-4xl font-extrabold text-heading tabular-nums">
                  ~1 in 5
                </p>
                <p className="mt-2 text-sm font-medium text-ink">need a minor part</p>
              </li>
              <li className="lg:pl-6">
                <p className="font-display text-4xl font-extrabold text-heading tabular-nums">
                  {pilotStatus.devicesDeployed}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">placed with students yet</p>
              </li>
            </ul>
            <p className="mt-4 text-sm text-muted">
              Typical replacement part costs: $5 charger, $15 battery, $25 SSD. First batch is
              prepping now.
            </p>
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              What we collected
            </h3>
            <div className="mt-7 grid gap-10 border-t border-line pt-8 md:grid-cols-2">
              {districtLaptopCards.map((item) => {
                const img = getOptimizedImage(item.photo ?? '')
                return (
                <article key={item.id} className="flex flex-col">
                  <div className="overflow-hidden rounded-xl bg-wash">
                    <img
                      src={img.src}
                      srcSet={img.srcSet}
                      sizes="(min-width: 768px) 48vw, 100vw"
                      width={img.width}
                      height={img.height}
                      alt={item.photoAlt ?? item.name}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover"
                    />
                  </div>
                  <div className="mt-5 flex flex-1 flex-col">
                    <p className="font-mono text-sm font-medium text-brand-slate dark:text-brand-teal">
                      {item.district} &middot; {item.count} units
                    </p>
                    <h4 className="mt-2 font-display text-2xl font-bold leading-snug text-heading">
                      {item.name}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink">
                      {item.specs.join(' · ')}
                    </p>
                    {chargerSummaryById[item.id] && (
                      <p className="mt-4 border-t border-line pt-4 text-sm font-medium text-heading">
                        {chargerSummaryById[item.id]}
                      </p>
                    )}
                  </div>
                </article>
                )
              })}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Low-end estimate across all {inventoryTotals.laptops} laptops and{' '}
              {inventoryTotals.chargers} chargers: about {formatUsd(inventoryTotals.usedValue)} used
              resale value, or {formatUsd(inventoryTotals.retailValue)} retail replacement (not an
              appraisal).
            </p>
          </div>

          <FadeUp>
            <BenchInspector />
          </FadeUp>

          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              Where it came from
            </h3>
            <div className="mt-7 grid gap-10 border-t border-line pt-8 md:grid-cols-2">
              {batches.map((batch) => {
                const batchImg = getOptimizedImage(batch.photo)
                return (
                <article key={batch.district}>
                  <img
                    src={batchImg.src}
                    srcSet={batchImg.srcSet}
                    sizes="(min-width: 768px) 48vw, 100vw"
                    width={batchImg.width}
                    height={batchImg.height}
                    alt={batch.photoAlt}
                    loading="lazy"
                    className="aspect-[3/2] w-full rounded-xl object-cover object-center"
                  />
                  <div className="mt-5">
                    <div className="flex items-center justify-between gap-4">
                      <img
                        src={batch.logo}
                        alt={`${batch.district} logo`}
                        width={batch.logoWidth}
                        height={batch.logoHeight}
                        loading="lazy"
                        className="logo-mark"
                      />
                      <span className="text-sm font-medium text-muted">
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
                )
              })}
            </div>
            <Link href="/updates/klein-isd-pickup" className="link-more mt-6">
              Read the Klein ISD pickup story
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section id="workshop" className="scroll-mt-24 border-t border-line bg-tint py-14 sm:py-18">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
            <div>
              <h2 className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-heading sm:text-4xl">
                Student workshop curriculum
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink sm:text-[17px]">
                Alongside our laptop pickups, we put together an eight-week Arduino workshop for
                pairs sharing one Uno kit. Sessions run 60 minutes each, cover safety, circuits,
                sensors, and basic code, and wrap up with a 90-minute Demo Day. Open the guide below
                to browse online or save a clean PDF handout for class.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/workshop-guide" className="btn-primary">
                  <FileText size={16} aria-hidden="true" />
                  Open workshop guide (print / PDF)
                </Link>
                <Link href="/action#volunteer" className="btn-secondary">
                  Volunteer as a mentor
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl bg-canvas">
              <img
                src={workshopImg.src}
                srcSet={workshopImg.srcSet}
                sizes="(min-width: 1024px) 40vw, 100vw"
                width={workshopImg.width}
                height={workshopImg.height}
                alt={photos.joshuaWorking.alt}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
