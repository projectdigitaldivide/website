import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { photos } from '@/data/photos'
import { getAllPosts, formatPostDate } from '@/lib/posts'
import BenchPipeline from '@/components/home/BenchPipeline'
import PartsCalculator from '@/components/home/PartsCalculator'
import { FadeUp } from '@/components/MotionPrimitives'

const statusFigures = [
  { value: '200', label: 'laptops collected' },
  { value: '2', label: 'partner districts' },
  { value: '$0', label: 'cost to families' },
]

export default function HomePage() {
  const latestPost = getAllPosts()[0]

  return (
    <>
      <section className="overflow-x-clip bg-canvas">
        <div className="container-page py-12 sm:py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
            <div>
              <p className="text-sm font-medium text-muted">
                Pearland, TX &middot; Student-led
              </p>

              <h1 className="mt-3 max-w-[17ch] font-display text-[clamp(2.25rem,4.7vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.025em] text-heading">
                Free laptops for Houston students, set up by local high schoolers.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
                We pick up retired laptops from local school districts, clean and test every machine
                on our bench, and are preparing them for students at no cost to families.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="/action#request" className="btn-primary">
                  Request a laptop
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/action"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-heading underline-offset-4 transition-colors hover:text-brand-slate hover:underline dark:hover:text-brand-teal"
                >
                  Get involved
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link
                  href="/action#donate"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-ink underline-offset-4 transition-colors hover:text-heading hover:underline"
                >
                  Chip in for parts
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>

            <div className="mx-auto w-full max-w-lg lg:max-w-none">
              <div className="overflow-hidden rounded-xl border border-line bg-wash">
                <img
                  src={photos.alvinLoading.src}
                  alt={photos.alvinLoading.alt}
                  fetchPriority="high"
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-wash py-14 sm:py-18">
        <div className="container-page">
          <FadeUp className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold leading-[1.08] text-heading sm:text-4xl">
              Why this matters
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink sm:text-[17px]">
              <p>
                School districts retire working laptops every three to five years when their
                refresh cycle ends.
              </p>
              <p>
                A few miles away, students without a computer at home are writing essays, turning in
                online homework, and studying for standardized tests on a parent&apos;s phone.
              </p>
              <p>
                Missing basic hardware locks students out of the same practice and testing tools
                their classmates take for granted. People start making unfair assumptions about what
                those students can do, when the real gap is simply not having a computer on the desk.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="border-t border-line bg-canvas py-14 sm:py-20">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
            <div className="overflow-hidden rounded-xl border border-line bg-wash">
              <img
                src={photos.josephStacks.src}
                alt={photos.josephStacks.alt}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>

            <div>
              <h2 className="font-display text-3xl font-extrabold leading-[1.08] text-heading sm:text-4xl">
                Where things stand
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink sm:text-[17px]">
                We have collected 200 retired laptops from Alvin ISD (100 Dell laptops) and Klein
                ISD (100 Chromebooks), along with their chargers.
              </p>

              <div className="mt-7 grid grid-cols-3 divide-x divide-line border-y border-line py-5">
                {statusFigures.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col pl-4 pr-3 first:pl-0 last:pr-0 sm:pl-6 sm:pr-4"
                  >
                    <span className="font-display text-3xl font-extrabold leading-none tracking-[-0.025em] text-heading tabular-nums sm:text-4xl lg:text-5xl">
                      {item.value}
                    </span>
                    <span className="mt-2 text-xs font-medium leading-snug text-ink sm:text-sm">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-5 font-mono text-sm font-medium text-brand-slate dark:text-brand-teal">
                First batch prepping now. 0 placed with students yet.
              </p>

              <Link href="/work" className="link-more mt-4">
                See hardware and bench notes
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-wash py-14 sm:py-20">
        <div className="container-page">
          <BenchPipeline />

          <div className="mt-14 border-t border-line pt-12 sm:mt-16 sm:pt-14">
            <FadeUp className="max-w-2xl">
              <h2 className="font-display text-3xl font-extrabold leading-[1.08] text-heading sm:text-4xl">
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
                  <div className="border-b border-line bg-wash sm:border-b-0 sm:border-r">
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
                      See hardware and OS notes
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>

              <div className="grid gap-5 md:grid-cols-2">
                <article className="card-tactile p-6 sm:p-7">
                  <h3 className="font-display text-xl font-extrabold text-heading sm:text-2xl">
                    Counselor Referrals
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink">
                    School counselors match finished laptops directly with students who need a
                    reliable computer for schoolwork.
                  </p>
                </article>

                <article className="card-tactile p-6 sm:p-7">
                  <h3 className="font-display text-xl font-extrabold text-heading sm:text-2xl">
                    2-Week Lending
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink">
                    Laptops rotate through a local library or community center on two-week loans
                    for families who need short-term access.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PartsCalculator />

      {latestPost && (
        <section className="bg-canvas py-14 sm:py-18">
          <div className="container-page">
            <FadeUp>
              <div className="max-w-4xl">
                <h2 className="font-display text-3xl font-extrabold leading-[1.08] text-heading sm:text-4xl">
                  Latest update
                </h2>

                <Link
                  href={`/updates/${latestPost.slug}`}
                  className="card-tactile-interactive group mt-6 grid overflow-hidden sm:grid-cols-[0.95fr_1.05fr]"
                >
                  <div className="overflow-hidden border-b border-line bg-wash sm:border-b-0 sm:border-r">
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

                <div className="mt-5">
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
