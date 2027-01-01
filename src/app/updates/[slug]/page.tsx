import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { formatPostDate, getAllPosts, getPostBySlug } from '@/lib/posts'
import { getOptimizedImage } from '@/lib/images'
import { SITE_URL } from '@/data/site'

interface GalleryImage {
  alt: string
  src: string
}

function splitTrailingGallery(markdown: string): {
  body: string
  gallery: GalleryImage[]
} {
  const lines = markdown.trimEnd().split(/\r?\n/)
  const gallery: GalleryImage[] = []
  let idx = lines.length - 1

  while (idx >= 0) {
    const trimmed = lines[idx].trim()
    if (!trimmed) {
      idx -= 1
      continue
    }
    const match = trimmed.match(/^!\[([^\]]*)\]\((\S+)\)$/)
    if (!match) break
    gallery.unshift({ alt: match[1], src: match[2] })
    idx -= 1
  }

  if (gallery.length < 2) {
    return { body: markdown, gallery: [] }
  }

  return {
    body: lines.slice(0, idx + 1).join('\n').trimEnd(),
    gallery,
  }
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) {
    return {
      title: 'Post not found',
      robots: { index: false, follow: false },
    }
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/updates/${post.slug}` },
    openGraph: {
      type: 'article',
      url: `${SITE_URL}/updates/${post.slug}`,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date || undefined,
      images: post.image ? [{ url: post.image, alt: post.imageAlt }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: post.image ? [post.image] : undefined,
    },
  }
}

export default async function UpdateArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const allPosts = getAllPosts()
  const currentIndex = allPosts.findIndex((p) => p.slug === post.slug)
  const nextPost =
    allPosts.length > 1 ? allPosts[(currentIndex + 1) % allPosts.length] : null

  const { body, gallery } = splitTrailingGallery(post.content)
  const coverInBody = Boolean(post.image && body.includes(post.image))
  const coverImg = post.image ? getOptimizedImage(post.image) : null

  return (
    <article className="py-12 sm:py-16">
      <div className="container-page max-w-3xl">
        <Link href="/updates" className="link-more">
          <ArrowLeft size={16} aria-hidden="true" />
          All updates
        </Link>

        <header className="mt-6 border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm font-medium text-muted">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            {post.status && (
              <>
                <span aria-hidden="true">&middot;</span>
                <span className="font-semibold text-heading">{post.status}</span>
              </>
            )}
          </div>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-heading sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink sm:text-xl">{post.excerpt}</p>
        </header>

        <div className="mt-10">
          {post.image && !coverInBody && (
            <div className="mb-10 overflow-hidden rounded-xl border border-line bg-wash">
              <img
                src={coverImg?.src ?? post.image}
                srcSet={coverImg?.srcSet}
                sizes="(min-width: 768px) 44rem, 100vw"
                width={coverImg?.width ?? 1200}
                height={coverImg?.height ?? 800}
                alt={post.imageAlt}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
          )}

          <div className="prose-pdd">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                a: ({ href, children }) => {
                  const isExternal = href?.startsWith('http')
                  return (
                    <a
                      href={href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                    >
                      {children}
                    </a>
                  )
                },
                img: ({ src, alt }) => {
                  const rawSrc = typeof src === 'string' ? src : ''
                  const opt = getOptimizedImage(rawSrc)
                  return (
                    <img
                      src={opt.src}
                      srcSet={opt.srcSet}
                      sizes="(min-width: 768px) 44rem, 100vw"
                      width={opt.width}
                      height={opt.height}
                      alt={alt ?? ''}
                      loading="lazy"
                      className="aspect-[3/2] w-full rounded-xl object-cover"
                    />
                  )
                },
              }}
            >
              {body}
            </ReactMarkdown>
          </div>

          {gallery.length > 0 && (
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {gallery.map((img) => {
                const opt = getOptimizedImage(img.src)
                return (
                <div
                  key={img.src}
                  className="overflow-hidden rounded-xl border border-line bg-wash"
                >
                  <img
                    src={opt.src}
                    srcSet={opt.srcSet}
                    sizes="(min-width: 640px) 22rem, 100vw"
                    width={opt.width}
                    height={opt.height}
                    alt={img.alt}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
                )
              })}
            </div>
          )}
        </div>

        <footer className="mt-14 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/updates" className="link-more">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to all updates
          </Link>

          {nextPost && (
            <Link href={`/updates/${nextPost.slug}`} className="link-more">
              Read next: {nextPost.title}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </footer>
      </div>
    </article>
  )
}
