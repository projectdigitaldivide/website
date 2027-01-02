import type { Metadata } from 'next'
import Link from 'next/link'
import { FileText } from 'lucide-react'
import {
  batches,
  inventoryCards,
  inventoryTotals,
  inventoryUpdated,
} from '@/data/inventory'
import { photos } from '@/data/photos'
import { getOptimizedImage } from '@/lib/images'
import BenchInspector from '@/components/work/BenchInspector'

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
      <section className="no-print bg-canvas">
        <div className="container-page pt-12 pb-6 sm:pt-16 sm:pb-8">
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-heading sm:text-5xl lg:text-6xl">
            Our work
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink sm:text-xl">
            Alvin ISD and Klein ISD have donated {inventoryTotals.laptops} laptops and{' '}
            {inventoryTotals.chargers} chargers so far. About one in five needs a small replacement
            part ($5 charger, $15 battery, or $25 SSD), and zero have gone out to students yet
            while we finish prepping the first batch.
          </p>
          <p className="mt-3 text-sm text-muted">Last updated {inventoryUpdated}</p>
        </div>
      </section>

      <section id="numbers" className="scroll-mt-24 bg-canvas py-10 sm:py-14">
        <div className="container-page space-y-16">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              What we collected
            </h2>
            <div className="mt-7 grid gap-10 md:grid-cols-2">
              {districtLaptopCards.map((item) => {
                const img = getOptimizedImage(item.photo ?? '')
                const batch = batches.find((b) => b.district === item.district)
                return (
                  <article key={item.id} className="flex flex-col">
                    <div className="overflow-hidden rounded-2xl bg-wash">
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
                      {batch && (
                        <div className="mb-4 flex items-center justify-between gap-4">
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
                      )}
                      <p className="text-sm font-semibold text-seafoam-text">
                        {item.district} &middot; {item.count} units
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-bold leading-snug text-heading">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-ink">
                        {item.specs.join(' · ')}
                      </p>
                      {chargerSummaryById[item.id] && (
                        <p className="mt-3 text-base font-medium text-heading">
                          {chargerSummaryById[item.id]}
                        </p>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
            <p className="mt-6 text-base leading-relaxed text-muted">
              Low-end estimate across all {inventoryTotals.laptops} laptops and{' '}
              {inventoryTotals.chargers} chargers: about {formatUsd(inventoryTotals.usedValue)} used
              resale value, or {formatUsd(inventoryTotals.retailValue)} retail replacement (not an
              appraisal).
            </p>
          </div>

          <BenchInspector />
        </div>
      </section>

      <section id="workshop" className="scroll-mt-24 bg-tint py-14 sm:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
            <div>
              <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-heading sm:text-4xl">
                Student workshop curriculum
              </h2>
              <p className="mt-4 max-w-xl text-base leading-[1.68] text-ink sm:text-[17px]">
                Alongside our laptop pickups, we put together a four- or six-week Arduino workshop
                for pairs sharing one Uno kit. Sessions run 60 minutes each, cover safety, circuits,
                sensors, and basic code, and wrap up with a Demo Day remix. Open the guide below to
                browse online or save a compact color PDF handout.
              </p>
              <div className="mt-7">
                <Link href="/workshop-guide" className="btn-primary">
                  <FileText size={16} aria-hidden="true" />
                  Open printable workshop guide
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl bg-canvas">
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
