import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowRight } from 'lucide-react'
import type { Post } from '@/lib/posts'

interface ParsedImage {
  src: string
  alt: string
}

interface StorySection {
  heading: string
  paragraphs: string[]
  images: ParsedImage[]
}

function parseStorySections(content: string): StorySection[] {
  const lines = content.split(/\r?\n/)
  const sections: StorySection[] = []
  let current: StorySection | null = null

  for (const rawLine of lines) {
    const line = rawLine.trim()
    const headingMatch = line.match(/^##\s+(.+)$/)
    if (headingMatch) {
      if (current) sections.push(current)
      current = { heading: headingMatch[1].trim(), paragraphs: [], images: [] }
      continue
    }

    if (!current || !line) continue

    const imgMatch = line.match(/^!\[([^\]]*)\]\((\S+)\)$/)
    if (imgMatch) {
      current.images.push({ alt: imgMatch[1], src: imgMatch[2] })
    } else {
      current.paragraphs.push(line)
    }
  }

  if (current) sections.push(current)
  return sections
}

export default function StoryArticle({ post }: { post: Post }) {
  const sections = parseStorySections(post.content)
  let textSectionIndex = 0

  return (
    <div className="space-y-14 sm:space-y-20">
      {post.image && (
        <div className="overflow-hidden rounded-2xl border-2 border-line bg-wash">
          <img
            src={post.image}
            alt={post.imageAlt}
            className="aspect-[3/2] w-full object-cover"
          />
        </div>
      )}

      {sections.map((section) => {
        const isPhotosOnly = section.paragraphs.length === 0 && section.images.length > 0

        if (isPhotosOnly) {
          return (
            <section key={section.heading} className="border-t border-line pt-12">
              <h2 className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                {section.heading}
              </h2>
              <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
                {section.images.map((img) => (
                  <div key={img.src} className="overflow-hidden rounded-xl bg-wash">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )
        }

        const reverse = textSectionIndex % 2 === 1
        textSectionIndex += 1

        return (
          <section
            key={section.heading}
            className="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-14"
          >
            <div className={reverse ? 'lg:order-2' : ''}>
              <h2 className="font-display text-2xl font-bold leading-[1.12] tracking-tight text-heading sm:text-4xl">
                {section.heading}
              </h2>
              <div className="mt-5 space-y-4 text-lg leading-[1.7] text-heading sm:text-xl">
                {section.paragraphs.map((para, idx) => (
                  <ReactMarkdown key={idx} remarkPlugins={[remarkGfm]}>
                    {para}
                  </ReactMarkdown>
                ))}
              </div>
            </div>

            {section.images.length > 0 && (
              <div
                className={`grid gap-4 ${section.images.length > 1 ? 'sm:grid-cols-2 lg:grid-cols-1' : ''} ${
                  reverse ? 'lg:order-1' : ''
                }`}
              >
                {section.images.map((img) => (
                  <div key={img.src} className="overflow-hidden rounded-xl bg-wash">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </section>
        )
      })}

      {post.askTitle && post.askBody && post.askButton && post.askHref && (
        <section className="rounded-2xl border-2 border-line bg-wash p-7 sm:p-10">
          <h2 className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
            {post.askTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink sm:text-lg">
            {post.askBody}
          </p>
          <Link href={post.askHref} className="btn-primary mt-6">
            {post.askButton}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      )}
    </div>
  )
}
