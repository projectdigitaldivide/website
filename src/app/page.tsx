import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { photos } from '@/data/photos'
import { aboutTestimonials } from '@/data/testimonials'
import { getOptimizedImage } from '@/lib/images'
import { getAllPosts, formatPostDate } from '@/lib/posts'
import BenchPipeline from '@/components/home/BenchPipeline'
import DistrictDrawer from '@/components/home/DistrictDrawer'
import PartsCalculator from '@/components/home/PartsCalculator'
import { FadeUp } from '@/components/MotionPrimitives'

const statusFigures = [
  { value: '200', label: 'laptops collected', highlight: false },
  { value: '2', label: 'partner districts', highlight: false },
  { value: '$0', label: 'cost to families', highlight: true },
]

export default function HomePage() {
  const latestPost = getAllPosts()[0]
  const quote = aboutTestimonials[0]
  const heroImg = getOptimizedImage(photos.alvinLoading.src)
  const josephImg = getOptimizedImage(photos.josephStacks.src)
  const michelleImg = getOptimizedImage(photos.michelleLaptops.src)
  const latestImg = latestPost ? getOptimizedImage(latestPost.image) : null

  return (
    <>
      <section className="overflow-x-clip bg-canvas">
        <div className="container-page py-10 sm:py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
            <div>
              <h1 className="max-w-[16ch] font-display text-[clamp(2.35rem,4.9vw,4.15rem)] font-extrabold leading-[1.03] tracking-[-0.025em] text-heading">
                Getting retired school laptops ready for Houston students.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
                We pick up retired laptops from local school districts, clean and test every machine
                on our bench, and are preparing them for students at no cost to families.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
                <Link href="/action#request" className="btn-primary w-full sm:w-auto">
                  Request a laptop
                </Link>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                  <Link
                    href="/action"
                    className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-teal-mid underline-offset-4 transition-colors hover:text-heading hover:underline"
                  >
                    Get involved
                  </Link>
                  <Link
                    href="/action#donate"
                    className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-teal-mid underline-offset-4 transition-colors hover:text-heading hover:underline"
                  >
                    Chip in for parts
                  </Link>
                </div>
              </div>
            </div>

            <div className="w-full">
              <div className="overflow-hidden rounded-xl bg-tint">
                <img
                  src={heroImg.src}
                  srcSet={heroImg.srcSet}
                  sizes="(min-width: 1024px) 52vw, 100vw"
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

      <section className="border-t border-line bg-tint py-14 sm:py-18">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-14">
            <FadeUp className="max-w-2xl">
              <h2 className="font-display text-3xl font-extrabold leading-[1.08] text-heading sm:text-4xl">
                Why this matters
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink sm:text-[18px]">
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

            {quote && (
              <figure className="rounded-xl border-l-[3px] border-l-accent bg-canvas p-7 sm:p-9">
                <blockquote className="font-display text-xl font-bold leading-[1.35] text-heading sm:text-2xl">
                  &ldquo;{quote.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-sm leading-relaxed text-ink sm:text-base">
                  <span className="font-semibold text-heading">{quote.name}</span>, {quote.role}
                  {quote.about ? `, on ${quote.about}` : ''}
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-canvas py-14 sm:py-20">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
            <div className="overflow-hidden rounded-xl border border-line bg-wash">
              <img
                src={josephImg.src}
                srcSet={josephImg.srcSet}
                sizes="(min-width: 1024px) 46vw, 100vw"
                width={josephImg.width}
                height={josephImg.height}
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
                    <span
                      className={`font-display text-3xl font-extrabold leading-none tracking-[-0.025em] tabular-nums sm:text-4xl lg:text-5xl ${
                        item.highlight ? 'text-teal-mid' : 'text-heading'
                      }`}
                    >
                      {item.value}
                    </span>
                    <span className="mt-2 text-sm font-medium leading-snug text-ink">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-5 font-mono text-sm font-medium text-teal-mid">
                First batch prepping now. 0 placed with students yet.
              </p>

              <Link href="/work" className="link-more mt-4">
                See hardware and bench notes
              </Link>

              <DistrictDrawer />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-tint py-14 sm:py-20">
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

            <div className="mt-8 space-y-10">
              <article className="grid gap-6 border-t border-line pt-8 sm:grid-cols-[0.9fr_1.1fr] sm:items-center sm:gap-10">
                <div className="overflow-hidden rounded-xl bg-wash">
                  <img
                    src={michelleImg.src}
                    srcSet={michelleImg.srcSet}
                    sizes="(min-width: 1024px) 44vw, (min-width: 640px) 45vw, 100vw"
                    width={michelleImg.width}
                    height={michelleImg.height}
                    alt={photos.michelleLaptops.alt}
                    loading="lazy"
                    className="aspect-[3/2] h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-heading sm:text-3xl">
                    Build It, Keep It workshops
                  </h3>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-ink sm:text-[17px]">
                    Three-hour weekend workshops where students open the case, install the drive,
                    and set up their own operating system with our help before taking the laptop
                    home.
                  </p>
                  <Link href="/work#numbers" className="link-more mt-5">
                    See hardware and OS notes
                  </Link>
                </div>
              </article>

              <div className="grid gap-8 border-t border-line pt-8 md:grid-cols-2 md:gap-12">
                <article>
                  <h3 className="font-display text-xl font-extrabold text-heading sm:text-2xl">
                    Counselor referrals
                  </h3>
                  <p className="mt-2 max-w-md text-base leading-relaxed text-ink">
                    School counselors match finished laptops directly with students who need a
                    reliable computer for schoolwork.
                  </p>
                </article>

                <article>
                  <h3 className="font-display text-xl font-extrabold text-heading sm:text-2xl">
                    2-week lending
                  </h3>
                  <p className="mt-2 max-w-md text-base leading-relaxed text-ink">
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
                  className="group mt-6 grid gap-6 border-t border-line pt-8 sm:grid-cols-[0.95fr_1.05fr] sm:items-center sm:gap-10"
                >
                  <div className="overflow-hidden rounded-xl bg-wash">
                    <img
                      src={latestImg?.src ?? latestPost.image}
                      srcSet={latestImg?.srcSet}
                      sizes="(min-width: 640px) 42vw, 100vw"
                      width={latestImg?.width ?? 1200}
                      height={latestImg?.height ?? 800}
                      alt={latestPost.imageAlt}
                      loading="lazy"
                      className="photo-hover aspect-[3/2] h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm font-medium text-muted">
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
