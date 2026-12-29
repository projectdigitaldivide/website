import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { formatPostDate, getAllPosts, getPostBySlug } from '@/lib/posts'
import { SITE_URL } from '@/data/site'
import StoryArticle from '@/components/updates/StoryArticle'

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
  const nextPost = allPosts.find((p) => p.slug !== post.slug)
  const coverInBody = Boolean(post.image && post.content.includes(post.image))

  return (
    <article className="py-12 sm:py-16">
      <div className={`container-page ${post.layout === 'story' ? 'max-w-5xl' : 'max-w-3xl'}`}>
        <Link href="/updates" className="link-more">
          <ArrowLeft size={16} aria-hidden="true" />
          All updates
        </Link>

        <header className="mt-8 border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            {post.status && (
              <>
                <span aria-hidden="true">&middot;</span>
                <span className="font-medium text-ink">{post.status}</span>
              </>
            )}
          </div>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.025em] text-heading sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink sm:text-xl">{post.excerpt}</p>
        </header>

        <div className="mt-10">
          {post.layout === 'story' ? (
            <StoryArticle post={post} />
          ) : (
            <div className="prose-pdd">
              {post.image && !coverInBody && (
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  className="aspect-[3/2] w-full rounded-2xl object-cover"
                />
              )}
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
                  img: ({ src, alt }) => (
                    <img
                      src={typeof src === 'string' ? src : ''}
                      alt={alt ?? ''}
                      loading="lazy"
                      className="aspect-[3/2] w-full rounded-xl object-cover"
                    />
                  ),
                }}
              >
                {post.content}
              </ReactMarkdown>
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
