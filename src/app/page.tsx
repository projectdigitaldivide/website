import Link from 'next/link'
import { photos } from '@/data/photos'
import { aboutTestimonials } from '@/data/testimonials'
import { getOptimizedImage } from '@/lib/images'
import { getAllPosts, formatPostDate } from '@/lib/posts'
import BenchPipeline from '@/components/home/BenchPipeline'
import PartsCalculator from '@/components/home/PartsCalculator'

const proofFigures = [
  {
    value: '200',
    label: 'retired laptops collected',
    detail: 'Alvin ISD & Klein ISD, with chargers',
    highlight: false,
  },
  {
    value: '2',
    label: 'partner school districts',
    detail: '100 Dell laptops and 100 Chromebooks',
    highlight: false,
  },
  {
    value: '$0',
    label: 'cost to families',
    detail: 'Cleaned and tested on our bench',
    highlight: true,
  },
]

const plannedRoutes = [
  {
    title: 'Build It, Keep It workshops',
    detail:
      'Three-hour weekend workshops where students open the case, install the drive, and set up their own operating system with our help before taking the laptop home.',
  },
  {
    title: 'Counselor referrals',
    detail:
      'School counselors match finished laptops directly with students who need a reliable computer for schoolwork.',
  },
  {
    title: '2-week lending',
    detail:
      'Laptops rotate through a local library or community center on two-week loans for families who need short-term access.',
  },
]

export default function HomePage() {
  const latestPost = getAllPosts()[0]
  const quote = aboutTestimonials[0]
  const heroImg = getOptimizedImage(photos.alvinLoading.src)
  const latestImg = latestPost ? getOptimizedImage(latestPost.image) : null

  return (
    <>
      <section className="overflow-x-clip bg-canvas">
        <div className="container-page py-10 sm:py-14 lg:py-18">
          <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-12">
            <div>
              <h1 className="max-w-[20ch] font-display text-[clamp(2.2rem,4vw,3.55rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-heading">
                Getting retired school laptops ready for Houston students.
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-ink sm:text-lg">
                We pick up retired laptops from local school districts, clean and test every machine
                on our bench, and are preparing them for students at no cost to families.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
                <Link href="/action#request" className="btn-primary w-full sm:w-auto">
                  Request a laptop
                </Link>
                <Link
                  href="/action#donate"
                  className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-teal-mid underline-offset-4 transition-colors hover:text-heading hover:underline"
                >
                  Donate parts
                </Link>
              </div>
            </div>

            <div className="w-full">
              <div className="overflow-hidden rounded-xl bg-tint">
                <img
                  src={heroImg.src}
                  srcSet={heroImg.srcSet}
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  width={heroImg.width}
                  height={heroImg.height}
                  alt={photos.alvinLoading.alt}
                  fetchPriority="high"
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-tint py-12 sm:py-16">
        <div className="container-page">
          <div className="grid gap-8 sm:grid-cols-3 sm:divide-x sm:divide-line">
            {proofFigures.map((item) => (
              <div
                key={item.label}
                className="flex flex-col sm:px-8 sm:first:pl-0 sm:last:pr-0"
              >
                <span
                  className={`font-display text-5xl font-extrabold leading-none tracking-[-0.03em] tabular-nums sm:text-6xl ${
                    item.highlight ? 'text-teal-mid' : 'text-heading'
                  }`}
                >
                  {item.value}
                </span>
                <span className="mt-3 text-base font-semibold text-heading">
                  {item.label}
                </span>
                <span className="mt-1 text-sm text-ink">{item.detail}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <p className="font-mono text-sm font-medium text-teal-mid">
              First batch prepping now. 0 placed with students yet.
            </p>
            <Link href="/work" className="link-more">
              See hardware and bench notes
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-16 sm:py-22">
        <div className="container-page">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold leading-[1.08] text-heading sm:text-4xl">
              Why this matters
            </h2>
            <div className="mt-6 space-y-5 text-base leading-[1.75] text-ink sm:text-[18px]">
              <p>
                School districts retire working laptops every three to five years when their refresh
                cycle ends.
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
          </div>
        </div>
      </section>

      {quote && (
        <section className="border-y border-line bg-tint py-14 sm:py-20">
          <div className="container-page">
            <figure className="mx-auto max-w-3xl text-center">
              <blockquote className="font-display text-2xl font-bold leading-[1.32] tracking-[-0.02em] text-heading sm:text-3xl">
                &ldquo;{quote.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm leading-relaxed text-ink sm:text-base">
                <span className="font-semibold text-heading">{quote.name}</span>, {quote.role}
                {quote.about ? `, on ${quote.about}` : ''}
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      <section className="bg-canvas py-16 sm:py-20">
        <div className="container-page">
          <BenchPipeline />
        </div>
      </section>

      <section className="border-t border-line bg-tint py-14 sm:py-18">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-extrabold leading-[1.08] text-heading sm:text-4xl">
                How laptops will reach students
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink sm:text-lg">
                Three planned routes once our first batch finishes bench checks.
              </p>
            </div>
            <Link href="/work#numbers" className="link-more shrink-0">
              See hardware and OS notes
            </Link>
          </div>

          <div className="mt-8 grid gap-8 border-t border-line pt-8 md:grid-cols-3">
            {plannedRoutes.map((route) => (
              <article key={route.title}>
                <h3 className="font-display text-xl font-extrabold text-heading">
                  {route.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-ink">
                  {route.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PartsCalculator />

      {latestPost && (
        <section className="bg-canvas py-10 sm:py-12">
          <div className="container-page">
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
              <h2 className="font-display text-xl font-extrabold text-heading sm:text-2xl">
                Latest update
              </h2>
              <Link href="/updates" className="link-more text-sm">
                All updates
              </Link>
            </div>

            <Link
              href={`/updates/${latestPost.slug}`}
              className="group mt-5 grid gap-5 sm:grid-cols-[12rem_1fr] sm:items-center sm:gap-x-6 sm:gap-y-2 md:grid-cols-[13rem_1fr_auto] md:gap-7"
            >
              <div className="overflow-hidden rounded-xl bg-wash">
                <img
                  src={latestImg?.src ?? latestPost.image}
                  srcSet={latestImg?.srcSet}
                  sizes="(min-width: 768px) 13rem, (min-width: 640px) 12rem, 100vw"
                  width={latestImg?.width ?? 1200}
                  height={latestImg?.height ?? 800}
                  alt={latestPost.imageAlt}
                  loading="lazy"
                  className="photo-hover aspect-[3/2] w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm font-medium text-muted">
                  <time dateTime={latestPost.date}>{formatPostDate(latestPost.date)}</time>
                  {latestPost.status && (
                    <>
                      <span aria-hidden="true">&middot;</span>
                      <span className="font-semibold text-heading">{latestPost.status}</span>
                    </>
                  )}
                </div>
                <h3 className="mt-1.5 font-display text-xl font-extrabold leading-snug text-heading sm:text-2xl">
                  {latestPost.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink sm:text-base">
                  {latestPost.excerpt}
                </p>
              </div>
              <span className="link-more shrink-0 sm:col-start-2 md:col-start-auto">Read update</span>
            </Link>
          </div>
        </section>
      )}
    </>
  )
}
