import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { photos } from '@/data/photos'
import { getAllPosts, formatPostDate } from '@/lib/posts'
import BenchPipeline from '@/components/home/BenchPipeline'
import PartsCalculator from '@/components/home/PartsCalculator'
import { FadeUp } from '@/components/MotionPrimitives'

const ledgerCards = [
  { value: '200', label: 'laptops collected', href: '/work#numbers' },
  { value: '2', label: 'partner districts', href: '/work#numbers' },
  { value: '$0', label: 'cost to students', href: '/work#numbers' },
]

const packingRows = [
  {
    district: 'ALVIN ISD',
    model: 'Dell Latitude 3130',
    units: '100 laptops',
    chargers: '100× 65W USB-C',
    specs: 'Pentium Silver · 4 GB RAM · 128 GB SSD',
  },
  {
    district: 'KLEIN ISD',
    model: 'Lenovo 500e Gen 3',
    units: '100 Chromebooks',
    chargers: '100× 45W USB-C',
    specs: 'ChromeOS · USB-C charging',
  },
]

export default function HomePage() {
  const latestPost = getAllPosts()[0]

  return (
    <>
      <section className="overflow-x-clip bg-[#0F172A] text-white">
        <div className="container-page py-12 sm:py-16 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[1.28fr_0.72fr] lg:items-center lg:gap-12">
            <div>
              <p className="font-mono text-sm font-medium text-[#A3E8DE]">
                Pearland, TX &middot; Student-led
              </p>

              <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(2.35rem,4.9vw,4.35rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
                Free laptops for Houston students, fixed up by three high schoolers.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                We pick up retired laptops from local school districts, clean and test every machine
                on our bench, and are preparing them for students at no cost to families.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/action#request"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border-2 border-[#0F172A] bg-[#46C0A9] px-5 py-3 text-[15px] font-bold text-[#0F172A] shadow-[3px_3px_0_0_#A3E8DE] transition-transform duration-150 hover:-translate-y-[3px] hover:bg-[#A3E8DE] active:scale-[0.98]"
                >
                  Request a laptop
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link
                  href="/action"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border-2 border-white/85 bg-transparent px-5 py-3 text-[15px] font-bold text-white transition-transform duration-150 hover:-translate-y-[3px] hover:bg-white/10 active:scale-[0.98]"
                >
                  Get involved
                </Link>
              </div>

              <div className="mt-4">
                <Link
                  href="/action#donate"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#A3E8DE] underline decoration-[#A3E8DE]/60 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                >
                  Or chip in for parts &rarr;
                </Link>
              </div>
            </div>

            <div className="mx-auto w-full max-w-md lg:max-w-none">
              <div className="rotate-[1.5deg] rounded-xl border-2 border-[#0F172A] bg-white p-2.5 shadow-[6px_6px_0_0_#46C0A9] sm:p-3">
                <img
                  src={photos.alvinLoading.src}
                  alt={photos.alvinLoading.alt}
                  fetchPriority="high"
                  className="aspect-[3/2] w-full rounded-md object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/15 bg-[#0F172A] pb-16 pt-6 text-white sm:pb-24 sm:pt-10">
        <div className="container-page">
          <div className="grid items-center gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-0">
            <div className="overflow-hidden rounded-xl border-2 border-white/25 bg-[#152033]">
              <img
                src={photos.josephStacks.src}
                alt={photos.josephStacks.alt}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>

            <div className="relative z-10 lg:-ml-16">
              <div className="grid gap-3.5 sm:grid-cols-3">
                {ledgerCards.map((card) => (
                  <Link
                    key={card.label}
                    href={card.href}
                    className="flex min-h-[112px] flex-col justify-between rounded-xl border-2 border-[#0F172A] bg-[#FAF8F3] p-5 text-[#0F172A] shadow-[4px_4px_0_0_#46C0A9] transition-transform duration-150 hover:-translate-y-[3px] hover:shadow-[6px_6px_0_0_#A3E8DE] active:scale-[0.98]"
                  >
                    <span className="font-display text-4xl font-extrabold leading-none tracking-[-0.03em] text-[#0F172A] tabular-nums sm:text-[2.65rem]">
                      {card.value}
                    </span>
                    <span className="mt-3 text-sm font-semibold text-[#334155]">{card.label}</span>
                  </Link>
                ))}
              </div>
              <p className="mt-4 font-mono text-sm font-medium text-[#A3E8DE] lg:pl-2">
                First batch prepping now (0 placed yet)
              </p>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-xl border-2 border-white/25 bg-[#0B1220]">
            <div className="border-b border-white/15 px-4 py-2.5 sm:px-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A3E8DE]">
                Packing slip &middot; 2 collected batches
              </p>
            </div>
            <div className="divide-y divide-white/15">
              {packingRows.map((row) => (
                <div
                  key={row.district}
                  className="grid gap-2 px-4 py-4 font-mono text-sm sm:px-6 md:grid-cols-[7rem_12rem_9.5rem_9.5rem_1fr] md:items-center md:gap-4"
                >
                  <span className="font-bold text-[#46C0A9]">{row.district}</span>
                  <span className="font-semibold text-white">{row.model}</span>
                  <span className="text-slate-200 tabular-nums">{row.units}</span>
                  <span className="text-slate-200 tabular-nums">{row.chargers}</span>
                  <span className="text-slate-400">{row.specs}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t-2 border-line bg-canvas py-16 workshop-grid sm:py-24">
        <div className="container-page space-y-20">
          <BenchPipeline />

          <div className="border-t-2 border-line-soft pt-16">
            <FadeUp className="max-w-2xl">
              <h2 className="font-display text-3xl font-extrabold leading-[1.06] text-heading sm:text-4xl">
                Three ways laptops will reach students
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink sm:text-lg">
                None of the three has started yet. We are finishing bench checks and logging every
                device first.
              </p>
            </FadeUp>

            <div className="mt-8 space-y-5">
              <article className="card-tactile overflow-hidden">
                <div className="grid sm:grid-cols-[0.9fr_1.1fr] sm:items-center">
                  <div className="border-b-2 border-line bg-wash sm:border-b-0 sm:border-r-2">
                    <img
                      src={photos.michelleLaptops.src}
                      alt={photos.michelleLaptops.alt}
                      loading="lazy"
                      className="aspect-[3/2] h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <h3 className="font-display text-2xl font-extrabold text-heading sm:text-3xl">
                      Build It, Keep It Workshops
                    </h3>
                    <p className="mt-3 max-w-lg text-base leading-relaxed text-ink sm:text-[17px]">
                      Three-hour weekend workshops where students open the case, install the drive,
                      and set up their own operating system with our help before taking the laptop
                      home.
                    </p>
                    <Link href="/work#numbers" className="link-more mt-5">
                      See hardware &amp; OS notes
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>

              <div className="grid gap-5 md:grid-cols-2">
                <article className="card-tactile flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-heading sm:text-2xl">
                      Counselor Referrals
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-ink">
                      School counselors match finished laptops directly with students who need a
                      reliable computer for schoolwork.
                    </p>
                  </div>
                </article>

                <article className="card-tactile flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-heading sm:text-2xl">
                      2-Week Lending
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-ink">
                      Laptops rotate through a local library or community center on two-week loans
                      for families who need short-term access.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PartsCalculator />

      {latestPost && (
        <section className="bg-canvas py-16 sm:py-24">
          <div className="container-page">
            <FadeUp>
              <div className="max-w-4xl">
                <h2 className="font-display text-3xl font-extrabold leading-[1.08] text-heading sm:text-4xl">
                  Latest update
                </h2>

                <Link
                  href={`/updates/${latestPost.slug}`}
                  className="card-tactile-interactive group mt-7 grid overflow-hidden sm:grid-cols-[0.95fr_1.05fr]"
                >
                  <div className="overflow-hidden border-b-2 border-line bg-wash sm:border-b-0 sm:border-r-2">
                    <img
                      src={latestPost.image}
                      alt={latestPost.imageAlt}
                      loading="lazy"
                      className="photo-hover aspect-[3/2] h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs font-medium text-muted">
                      <time dateTime={latestPost.date}>{formatPostDate(latestPost.date)}</time>
                      {latestPost.status && (
                        <>
                          <span aria-hidden="true">&middot;</span>
                          <span className="font-semibold text-heading">{latestPost.status}</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-extrabold leading-snug text-heading sm:text-3xl">
                      {latestPost.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-ink">{latestPost.excerpt}</p>
                    <span className="link-more mt-5">
                      Read update
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>

                <div className="mt-6">
                  <Link href="/updates" className="link-more">
                    All updates
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </FadeUp>
          </div>
        </section>
      )}
    </>
  )
}
