import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { photos } from '@/data/photos'
import { aboutTestimonials } from '@/data/testimonials'
import { getOptimizedImage } from '@/lib/images'
import { getAllPosts, formatPostDate } from '@/lib/posts'
import BenchPipeline from '@/components/home/BenchPipeline'
import PartsCalculator from '@/components/home/PartsCalculator'

export default function HomePage() {
  const latestPost = getAllPosts()[0]
  const quote = aboutTestimonials[0]
  const heroImg = getOptimizedImage(photos.alvinLoading.src)
  const heroSideImg = getOptimizedImage(photos.kleinTrunk.src)
  const latestImg = latestPost ? getOptimizedImage(latestPost.image) : null

  return (
    <>
      <section className="overflow-x-clip bg-gradient-to-b from-tint/50 to-canvas">
        <div className="container-page pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-22">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-12">
            <h1 className="max-w-[19ch] font-display text-[clamp(2.35rem,4.5vw,3.85rem)] font-bold leading-[1.03] tracking-[-0.035em] text-heading">
              Getting retired school laptops ready for Houston students.
            </h1>

            <div className="lg:pb-1.5">
              <p className="max-w-[38ch] text-[17px] leading-[1.62] text-ink sm:text-[18px]">
                High schoolers in Pearland turning retired district laptops into free, ready-to-use
                computers for students.
              </p>
              <div className="mt-6">
                <Link href="/action#request" className="btn-primary w-full sm:w-auto">
                  Request a laptop
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-[1.45fr_0.55fr] sm:gap-5">
            <div className="overflow-hidden rounded-2xl bg-wash">
              <img
                src={heroImg.src}
                srcSet={heroImg.srcSet}
                sizes="(min-width: 640px) 70vw, 100vw"
                width={heroImg.width}
                height={heroImg.height}
                alt={photos.alvinLoading.alt}
                fetchPriority="high"
                className="aspect-[3/2] w-full object-cover sm:aspect-auto sm:h-[26rem] lg:h-[30rem]"
              />
            </div>

            <div className="hidden overflow-hidden rounded-2xl bg-wash sm:block">
              <img
                src={heroSideImg.src}
                srcSet={heroSideImg.srcSet}
                sizes="28vw"
                width={heroSideImg.width}
                height={heroSideImg.height}
                alt={photos.kleinTrunk.alt}
                fetchPriority="high"
                className="h-[26rem] w-full object-cover object-center lg:h-[30rem]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-tint py-16 sm:py-22">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-14">
            <div>
              <h2 className="font-display text-3xl font-bold leading-[1.08] text-heading sm:text-4xl">
                Why this matters
              </h2>
              <p className="mt-4 max-w-md font-display text-xl font-semibold leading-[1.35] text-heading sm:text-[1.35rem]">
                Alvin ISD and Klein ISD have donated 200 laptops and 200 chargers so far. Our first
                batch is on the bench now, with zero placed yet.
              </p>
            </div>

            <div className="max-w-[54ch] space-y-4 text-[17px] leading-[1.7] text-ink sm:text-[18px] lg:pt-1">
              <p>
                School districts retire working laptops every few years. A few miles away, students
                are writing essays and studying for tests on a parent&apos;s phone.
              </p>
              <p>
                Without a real computer on the desk, students get locked out of the same practice
                and testing tools their classmates take for granted.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-16 sm:py-22">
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

      <section className="bg-canvas py-16 sm:py-22">
        <div className="container-page">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold leading-[1.08] text-heading sm:text-4xl">
              How laptops will reach students
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-ink sm:text-[17px]">
              Three ways we plan to get finished laptops home.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="flex flex-col justify-center rounded-2xl bg-tint p-7 sm:p-9">
              <h3 className="font-display text-2xl font-bold leading-snug text-heading sm:text-[1.75rem]">
                Build It, Keep It workshops
              </h3>
              <p className="mt-3 max-w-[44ch] text-base leading-[1.68] text-ink sm:text-[17px]">
                Three-hour weekend sessions where students open the case, install the drive, and set
                up their laptop with us before taking it home.
              </p>
            </article>

            <div className="grid gap-5">
              <article className="rounded-2xl bg-wash p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold leading-snug text-heading">
                  Counselor referrals
                </h3>
                <p className="mt-2 text-base leading-[1.66] text-ink">
                  School counselors match finished laptops directly with students who need one.
                </p>
              </article>

              <article className="rounded-2xl bg-wash p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold leading-snug text-heading">
                  Two-week lending
                </h3>
                <p className="mt-2 text-base leading-[1.66] text-ink">
                  Short-term loans rotating through a local library or community center.
                </p>
              </article>
            </div>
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
                  <p className="mt-2.5 text-base leading-[1.68] text-ink sm:text-[17px]">
                    {latestPost.excerpt}
                  </p>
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
