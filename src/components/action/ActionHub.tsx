'use client'

import { useEffect, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import ContactForm from '@/components/ContactForm'
import VolunteerForm from '@/components/VolunteerForm'
import { donate, site, volunteerRoles } from '@/data/site'
import { photos } from '@/data/photos'
import { getOptimizedImage } from '@/lib/images'

export default function ActionHub() {
  const [contactReason, setContactReason] = useState('Request a laptop for a student')
  const [contactKey, setContactKey] = useState(0)
  const michelleLaughingImg = getOptimizedImage(photos.michelleLaughing.src)

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace(/^#/, '')
      if (hash === 'contact-note') {
        setContactReason('Donate devices or supplies')
        setContactKey((k) => k + 1)
      } else if (hash === 'request') {
        setContactReason('Request a laptop for a student')
        setContactKey((k) => k + 1)
      }
    }

    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  function jumpToDonateForm() {
    setContactReason('Donate devices or supplies')
    setContactKey((k) => k + 1)
    const el = document.getElementById('request')
    if (el) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth'
      el.scrollIntoView({ behavior, block: 'start' })
    }
    window.setTimeout(() => {
      document.getElementById('req-name')?.focus()
    }, 350)
  }

  return (
    <div>
      <section id="donate" className="scroll-mt-20 bg-canvas py-12 sm:py-16">
        <div className="container-page">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-heading sm:text-4xl">
              Donate parts, funds, or laptops
            </h2>
            <p className="mt-3 text-base leading-[1.7] text-ink sm:text-[17px]">
              Districts donate the laptops. Small replacement parts keep the bench moving. Every
              dollar is tracked publicly through{' '}
              <a
                href={donate.hcbTransparencyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent relative -my-2.5 inline-block py-2.5"
              >
                HCB, our fiscal sponsor
              </a>
              .
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            <div className="flex flex-col">
              <h3 className="font-display text-xl font-bold text-heading">Money</h3>
              <p className="mt-2 flex-1 text-base leading-[1.68] text-ink">
                A charger is about $5, a battery $15, and an SSD $25. Gifts go straight through HCB.
              </p>
              <div className="mt-5">
                <a
                  href={donate.hcbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Chip in through HCB
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col">
              <h3 className="font-display text-xl font-bold text-heading">Supplies</h3>
              <p className="mt-2 flex-1 text-base leading-[1.68] text-ink">
                The exact chargers, batteries, SSDs, and cleaning supplies we go through fastest on
                our Amazon wishlist.
              </p>
              <div className="mt-5">
                <a
                  href={donate.wishlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Open Amazon wishlist
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col">
              <h3 className="font-display text-xl font-bold text-heading">Retired laptops</h3>
              <p className="mt-2 flex-1 text-base leading-[1.68] text-ink">
                School district or office clearing out old machines? Share the model, count, and
                location in the form below.
              </p>
              <div className="mt-5">
                <button type="button" onClick={jumpToDonateForm} className="btn-secondary">
                  Offer retired laptops
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="volunteer" className="scroll-mt-20 bg-tint py-14 sm:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-14">
            <div>
              <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-heading sm:text-4xl">
                Volunteer with us
              </h2>
              <p className="mt-3 text-base leading-[1.7] text-ink sm:text-[17px]">
                No prior experience needed. Join us on weekends to clean, test, and prep laptops or
                mentor at workshops.
              </p>

              <div className="mt-6 overflow-hidden rounded-2xl bg-canvas">
                <img
                  src={michelleLaughingImg.src}
                  srcSet={michelleLaughingImg.srcSet}
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  width={michelleLaughingImg.width}
                  height={michelleLaughingImg.height}
                  alt={photos.michelleLaughing.alt}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>

              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {volunteerRoles.map((role) => (
                  <li key={role.label}>
                    <p className="text-base font-semibold text-heading">{role.label}</p>
                    <p className="mt-0.5 text-base leading-relaxed text-ink">{role.hint}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-surface p-6 sm:p-8">
              <h3 className="mb-6 font-display text-2xl font-bold tracking-tight text-heading">
                Join the team
              </h3>
              <VolunteerForm />
            </div>
          </div>
        </div>
      </section>

      <section id="request" className="scroll-mt-20 bg-canvas py-14 sm:py-20">
        <div id="contact-note" className="sr-only" aria-hidden="true" />
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-14">
            <div>
              <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-heading sm:text-4xl">
                Request a laptop
              </h2>
              <p className="mt-3 text-base leading-[1.7] text-ink sm:text-[17px]">
                Our first batch is still on the bench, so zero laptops have gone out yet and we
                cannot promise a laptop or a date. Tell us what you need and we will follow up by
                email.
              </p>

              <ul className="mt-6 space-y-3 text-base leading-[1.68] text-ink">
                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-seafoam" aria-hidden="true" />
                  <span>We reply to the email address you share here.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-seafoam" aria-hidden="true" />
                  <span>Tell us the student&apos;s school and what they need a computer for. Leave student names out for now.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-seafoam" aria-hidden="true" />
                  <span>You can also use this same form to offer retired laptops or ask a general question.</span>
                </li>
              </ul>

              <p className="mt-7 text-base leading-relaxed text-ink">
                Prefer direct email? Write to{' '}
                <a
                  href={`mailto:${site.email}`}
                  className="link-accent relative -my-2.5 inline-block py-2.5 [overflow-wrap:anywhere]"
                >
                  {site.email}
                </a>
                .
              </p>
            </div>

            <div className="rounded-2xl bg-wash p-6 sm:p-8">
              <h3 className="mb-6 font-display text-2xl font-bold tracking-tight text-heading">
                Send us a note
              </h3>
              <ContactForm
                key={contactKey}
                defaultReason={contactReason}
                submitLabel="Send message"
                idPrefix="req"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
