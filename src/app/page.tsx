import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { photos } from '@/data/photos'
import { aboutTestimonials } from '@/data/testimonials'
import { getOptimizedImage } from '@/lib/images'
import { getAllPosts, formatPostDate } from '@/lib/posts'
import BenchPipeline from '@/components/home/BenchPipeline'
import PartsCalculator from '@/components/home/PartsCalculator'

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
    title: 'Two-week lending',
    detail:
      'Laptops rotate through a local library or community center on two-week loans for families who need short-term access.',
  },
]

export default function HomePage() {
  const latestPost = getAllPosts()[0]
  const quote = aboutTestimonials[0]
  const heroImg = getOptimizedImage(photos.alvinLoading.src)
  const storyImg = getOptimizedImage(photos.michelleLaptops.src)
  const latestImg = latestPost ? getOptimizedImage(latestPost.image) : null

  return (
    <>
      <section className="overflow-x-clip bg-canvas">
        <div className="container-page pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
          <div className="grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-center lg:gap-14">
            <div>
              <h1 className="max-w-[18ch] font-display text-[clamp(2.35rem,4.4vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.03em] text-heading">
                Getting retired school laptops ready for Houston students.
              </h1>

              <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.68] text-ink sm:text-[18px]">
                Three Pearland high schoolers picking up retired laptops from local school
                districts, testing every machine on our bench, and preparing them for students at no
                cost to families.
              </p>

              <div className="mt-8">
                <Link href="/action#request" className="btn-primary w-full sm:w-auto">
                  Request a laptop
                </Link>
              </div>
            </div>

            <div className="w-full">
              <div className="overflow-hidden rounded-2xl bg-wash">
                <img
                  src={heroImg.src}
                  srcSet={heroImg.srcSet}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  width={heroImg.width}
                  height={heroImg.height}
                  alt={photos.alvinLoading.alt}
                  fetchPriority="high"
                  className="aspect-[4/3] w-full object-cover sm:aspect-[3/2]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-tint py-16 sm:py-24">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14">
            <div className="overflow-hidden rounded-2xl bg-canvas">
              <img
                src={storyImg.src}
                srcSet={storyImg.srcSet}
                sizes="(min-width: 1024px) 48vw, 100vw"
                width={storyImg.width}
                height={storyImg.height}
                alt={photos.michelleLaptops.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold leading-[1.08] text-heading sm:text-4xl">
                Why this matters
              </h2>
              <div className="mt-6 max-w-[54ch] space-y-5 text-base leading-[1.72] text-ink sm:text-[17px]">
                <p>
                  School districts retire working laptops every three to five years when their
                  refresh cycle ends. A few miles away, students without a computer at home are
                  writing essays, turning in homework, and studying for tests on a parent&apos;s
                  phone.
                </p>
                <p>
                  Missing basic hardware locks students out of the same practice and testing tools
                  their classmates take for granted. People start making unfair assumptions about
                  what those students can do, when they just don&apos;t have a computer on the desk.
                </p>
                <p className="font-medium text-heading">
                  So far, Alvin ISD and Klein ISD have donated 200 laptops and 200 chargers. Our
                  first batch is on the bench now, and zero laptops have gone out to students yet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-16 sm:py-24">
        <div className="container-page">
          <BenchPipeline />
        </div>
      </section>

      {quote && (
        <section className="bg-tint py-16 sm:py-24">
          <div className="container-page">
            <figure className="mx-auto max-w-3xl text-center">
              <blockquote className="font-display text-2xl font-medium leading-[1.34] tracking-[-0.02em] text-heading sm:text-3xl lg:text-[2.1rem]">
                &ldquo;{quote.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-base leading-relaxed text-ink">
                <span className="font-semibold text-heading">{quote.name}</span>, {quote.role}
                {quote.about ? `, on ${quote.about}` : ''}
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      <section className="bg-canvas py-16 sm:py-24">
        <div className="container-page">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold leading-[1.08] text-heading sm:text-4xl">
              How laptops will reach students
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink sm:text-[17px]">
              Three ways we&apos;ll get finished laptops to students after bench checks.
            </p>
          </div>

          <div className="mt-10 grid gap-8 sm:gap-10 md:grid-cols-3">
            {plannedRoutes.map((route) => (
              <article key={route.title}>
                <h3 className="font-display text-xl font-semibold leading-snug text-heading">
                  {route.title}
                </h3>
                <p className="mt-2.5 text-base leading-[1.68] text-ink sm:text-[17px]">{route.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PartsCalculator />

      {latestPost && (
        <section className="bg-canvas py-16 sm:py-22">
          <div className="container-page">
            <h2 className="text-sm font-semibold text-seafoam-text">Latest update</h2>

            <Link
              href={`/updates/${latestPost.slug}`}
              className="group mt-5 grid gap-6 sm:grid-cols-[16rem_1fr] sm:items-center lg:grid-cols-[20rem_1fr] lg:gap-10"
            >
              <div className="overflow-hidden rounded-2xl bg-wash">
                <img
                  src={latestImg?.src ?? latestPost.image}
                  srcSet={latestImg?.srcSet}
                  sizes="(min-width: 1024px) 20rem, (min-width: 640px) 16rem, 100vw"
                  width={latestImg?.width ?? 1200}
                  height={latestImg?.height ?? 800}
                  alt={latestPost.imageAlt}
                  loading="lazy"
                  className="photo-hover aspect-[3/2] w-full object-cover"
                />
              </div>
              <div className="flex min-w-0 items-start justify-between gap-4">
                <div className="max-w-2xl min-w-0">
                  <time dateTime={latestPost.date} className="text-sm font-medium text-muted">
                    {formatPostDate(latestPost.date)}
                  </time>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-heading decoration-seafoam decoration-2 underline-offset-4 group-hover:underline sm:text-3xl">
                    {latestPost.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-[1.68] text-ink sm:text-[17px]">{latestPost.excerpt}</p>
                </div>
                <ArrowUpRight
                  size={20}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-seafoam-text transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </Link>
          </div>
        </section>
      )}
    </>
  )
}
