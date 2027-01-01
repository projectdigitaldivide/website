import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getAllPosts, formatPostDate } from '@/lib/posts'
import { getOptimizedImage } from '@/lib/images'
import { FadeUp } from '@/components/MotionPrimitives'

export const metadata: Metadata = {
  title: 'Updates',
  description:
    'Updates from Project Digital Divide in Pearland, Texas. Notes on laptop pickups, repairs, and getting devices ready for Houston-area students.',
  alternates: { canonical: '/updates' },
}

export default function UpdatesPage() {
  const posts = getAllPosts()
  const [featured, ...earlier] = posts
  const featuredImg = featured ? getOptimizedImage(featured.image) : null

  return (
    <>
      <section className="border-b border-line">
        <div className="container-page py-12 sm:py-16">
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-heading sm:text-6xl">
            Updates
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">
            Notes from our pickups, repairs, and build sessions. Written by our team in Pearland.
          </p>
        </div>
      </section>

      {featured && (
        <section className="py-12 sm:py-16">
          <div className="container-page">
            <FadeUp>
              <Link
                href={`/updates/${featured.slug}`}
                className="group grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12"
              >
                <div className="overflow-hidden rounded-xl bg-wash">
                  <img
                    src={featuredImg?.src ?? featured.image}
                    srcSet={featuredImg?.srcSet}
                    sizes="(min-width: 1024px) 54vw, 100vw"
                    width={featuredImg?.width ?? 1200}
                    height={featuredImg?.height ?? 800}
                    alt={featured.imageAlt}
                    className="photo-hover aspect-[3/2] h-full w-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm font-medium text-muted">
                    <time dateTime={featured.date}>{formatPostDate(featured.date)}</time>
                    {featured.status && (
                      <>
                        <span aria-hidden="true">&middot;</span>
                        <span className="font-semibold text-heading">{featured.status}</span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-heading sm:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-ink sm:text-lg">
                    {featured.excerpt}
                  </p>
                  <span className="link-more mt-6">
                    Read the article
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </FadeUp>
          </div>
        </section>
      )}

      {earlier.length > 0 && (
        <section className="border-t border-line bg-wash py-12 sm:py-16">
          <div className="container-page">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-heading sm:text-3xl">
              Earlier posts
            </h2>
            <div className="mt-8 divide-y divide-line border-t border-line">
              {earlier.map((post) => {
                const postImg = getOptimizedImage(post.image)
                return (
                <Link
                  key={post.slug}
                  href={`/updates/${post.slug}`}
                  className="group grid gap-6 py-8 sm:grid-cols-[15rem_1fr] sm:items-center sm:gap-8"
                >
                  <div className="overflow-hidden rounded-xl bg-surface">
                    <img
                      src={postImg.src}
                      srcSet={postImg.srcSet}
                      sizes="(min-width: 640px) 15rem, 100vw"
                      width={postImg.width}
                      height={postImg.height}
                      alt={post.imageAlt}
                      loading="lazy"
                      className="photo-hover aspect-[3/2] w-full object-cover"
                    />
                  </div>
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-sm font-medium text-muted">
                      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                      {post.status && (
                        <>
                          <span aria-hidden="true">&middot;</span>
                          <span className="font-semibold text-heading">{post.status}</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold leading-snug tracking-[-0.02em] text-heading">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-ink">
                      {post.excerpt}
                    </p>
                    <span className="link-more mt-3 text-sm">
                      Read update
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
