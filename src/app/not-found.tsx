import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <section className="container-page py-24 sm:py-32">
      <div className="max-w-xl">
        <p className="font-mono text-sm font-medium text-brand-slate dark:text-brand-teal">404</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.025em] text-heading sm:text-5xl">
          That page isn&apos;t here.
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink">
          The link may have moved during our redesign. Use one of the pages below to find what you
          were looking for.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            Home
          </Link>
          <Link href="/work" className="btn-secondary">
            Our Work
          </Link>
          <Link href="/action" className="btn-secondary">
            Take Action
          </Link>
        </div>
      </div>
    </section>
  )
}
