import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { site } from '@/data/site'

export const metadata: Metadata = {
  title: 'Privacy',
  description:
    'How Project Digital Divide handles information submitted through our contact and volunteer forms.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <article className="bg-canvas py-12 sm:py-16">
      <div className="container-page max-w-2xl">
        <Link href="/" className="link-more">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Home
        </Link>

        <header className="mt-6 border-b border-line pb-8">
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-heading sm:text-5xl">
            Privacy
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink">
            A plain summary of what we collect when you send us a note or sign up to volunteer.
          </p>
        </header>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-ink sm:text-[17px]">
          <section>
            <h2 className="font-display text-2xl font-bold text-heading">What we collect</h2>
            <p className="mt-3">
              When you use our request or contact form, we receive your name, email address,
              reason for writing, and message. Please leave student names out of initial laptop
              requests.
            </p>
            <p className="mt-3">
              When you use our volunteer form, we receive your name, email address, interest area,
              and anything optional you share such as grade or age, school, parent or guardian
              email, availability, and experience.
            </p>
          </section>

          <section className="border-t border-line pt-8">
            <h2 className="font-display text-2xl font-bold text-heading">How it is used</h2>
            <p className="mt-3">
              Form submissions are sent directly to our student team inbox through Resend so we
              can reply by email. We do not sell, rent, or share your information with advertisers
              or outside marketers.
            </p>
          </section>

          <section className="border-t border-line pt-8">
            <h2 className="font-display text-2xl font-bold text-heading">Cookies and tracking</h2>
            <p className="mt-3">
              This site does not use advertising trackers or analytics cookies. Your browser stores
              one preference locally (<code className="font-mono text-sm">pdd:theme</code>) only to
              remember whether you picked light or dark mode.
            </p>
          </section>

          <section className="border-t border-line pt-8">
            <h2 className="font-display text-2xl font-bold text-heading">Deleting your message</h2>
            <p className="mt-3">
              If you want us to delete a past form submission or email thread, write to{' '}
              <a
                href={`mailto:${site.email}`}
                className="link-accent -my-2.5 inline-block py-2.5 [overflow-wrap:anywhere]"
              >
                {site.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  )
}
