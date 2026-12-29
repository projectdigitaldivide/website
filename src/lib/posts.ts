import fs from 'node:fs'
import path from 'node:path'

export interface PostMeta {
  slug: string
  title: string
  date: string
  status?: string
  layout?: string
  excerpt: string
  image: string
  imageAlt: string
  askTitle?: string
  askBody?: string
  askButton?: string
  askHref?: string
}

export interface Post extends PostMeta {
  content: string
}

const POSTS_DIR = path.join(process.cwd(), 'src', 'content', 'posts')

function parseFrontmatter(raw: string): { data: Record<string, string>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { data: {}, content: raw.trim() }

  const data: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const colon = line.indexOf(':')
    if (colon === -1) continue
    const key = line.slice(0, colon).trim()
    const value = line
      .slice(colon + 1)
      .trim()
      .replace(/^["']|["']$/g, '')
    if (key) data[key] = value
  }

  return { data, content: match[2].trim() }
}

export function formatPostDate(dateStr: string): string {
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return dateStr
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return []
  const files = fs.readdirSync(POSTS_DIR).filter((file) => file.endsWith('.md'))

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, '')
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8')
    const { data } = parseFrontmatter(raw)

    return {
      slug,
      title: data.title || slug,
      date: data.date || '',
      status: data.status || undefined,
      layout: data.layout || undefined,
      excerpt: data.excerpt || '',
      image: data.image || '',
      imageAlt: data.imageAlt || '',
      askTitle: data.askTitle || undefined,
      askBody: data.askBody || undefined,
      askButton: data.askButton || undefined,
      askHref: data.askHref || undefined,
    }
  })

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPostBySlug(slug: string): Post | null {
  const filePath = path.join(POSTS_DIR, `${slug}.md`)
  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = parseFrontmatter(raw)

  return {
    slug,
    title: data.title || slug,
    date: data.date || '',
    status: data.status || undefined,
    layout: data.layout || undefined,
    excerpt: data.excerpt || '',
    image: data.image || '',
    imageAlt: data.imageAlt || '',
    askTitle: data.askTitle || undefined,
    askBody: data.askBody || undefined,
    askButton: data.askButton || undefined,
    askHref: data.askHref || undefined,
    content,
  }
}
