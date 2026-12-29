'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, HeartHandshake, Laptop, Users } from 'lucide-react'
import ContactForm from '@/components/ContactForm'
import VolunteerForm from '@/components/VolunteerForm'
import { donate, site } from '@/data/site'
import { photos } from '@/data/photos'

type TabId = 'request' | 'donate' | 'volunteer'

const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'request', label: 'Request a laptop', icon: <Laptop size={17} aria-hidden="true" /> },
  { id: 'donate', label: 'Donate parts & gear', icon: <HeartHandshake size={17} aria-hidden="true" /> },
  { id: 'volunteer', label: 'Volunteer', icon: <Users size={17} aria-hidden="true" /> },
]

const requestSteps = [
  {
    title: 'We reply by email.',
    body: 'We will write back to the email address you give us.',
  },
  {
    title: 'We ask about the student.',
    body: "Tell us the student's school and what they need a computer for. Leave student names out for now.",
  },
  {
    title: 'We check the three planned routes.',
    body: 'Finished laptops will go through Build It, Keep It workshops, school counselor referrals, or community lending. None of the three has started yet.',
  },
]

const handoverSteps = [
  {
    title: 'Pickup and paperwork',
    body: 'We meet your staff, sign the transfer paperwork, and load the devices.',
  },
  {
    title: 'Bench check',
    body: 'We clean each laptop, remove old stickers, and check the screen, keyboard, and ports. About one in five needs a small part; the rest need software.',
  },
  {
    title: 'Clean install and testing',
    body: 'Each working machine gets a clean install and light tools, then we test it.',
  },
  {
    title: 'Logged and handed off',
    body: 'We log every machine by serial number and status. Finished laptops will go to students through one of our three planned routes.',
  },
]

const roles = [
  { label: 'Hardware Bench', hint: 'Test laptops, swap parts, install software.' },
  { label: 'Workshops', hint: 'Mentor at Build It, Keep It sessions.' },
  { label: 'Outreach', hint: 'Talk to districts and schools.' },
  { label: 'Website', hint: 'Help with tracking tools and this site.' },
]

function parseHash(hash: string): TabId {
  const clean = hash.replace('#', '')
  if (clean === 'donate' || clean === 'give' || clean === 'handover' || clean === 'contact') {
    return 'donate'
  }
  if (clean === 'volunteer') return 'volunteer'
  return 'request'
}

export default function ActionHub() {
  const [activeTab, setActiveTab] = useState<TabId>('request')

  useEffect(() => {
    const syncFromHash = () => setActiveTab(parseHash(window.location.hash))
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  function selectTab(id: TabId) {
    setActiveTab(id)
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <div className="space-y-10">
      <div
        role="tablist"
        aria-label="Take action options"
        className="inline-flex w-full flex-wrap gap-2 rounded-2xl border-2 border-line bg-wash p-2 sm:w-auto"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => selectTab(tab.id)}
              className={`relative inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors sm:flex-none ${
                isActive
                  ? 'text-[#0F172A]'
                  : 'text-ink hover:bg-surface/60 hover:text-heading'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="action-tab-pill"
                  className="absolute inset-0 rounded-xl border-2 border-[#0F172A] bg-[#46C0A9] shadow-[2px_2px_0_0_#0F172A]"
                  transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                {tab.icon}
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'request' && (
          <motion.section
            key="request"
            id="request"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16"
          >
            <div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-heading sm:text-4xl">
                Request a laptop
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink">
                We have not placed any laptops with students yet. We are planning three ways to get
                them there, so we cannot promise a laptop or a date.
              </p>

              <h3 className="mt-10 font-display text-2xl font-bold tracking-tight text-heading">
                What happens after you ask
              </h3>
              <ol className="mt-5 divide-y divide-line border-t border-line">
                {requestSteps.map((step, idx) => (
                  <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-4 py-5">
                    <span
                      aria-hidden="true"
                      className="font-mono text-sm font-semibold text-brand-slate dark:text-brand-teal"
                    >
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-lg font-semibold text-heading">{step.title}</p>
                      <p className="mt-1 text-base leading-relaxed text-ink">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border-2 border-line bg-surface shadow-[4px_4px_0_0_var(--border)] p-6 sm:p-8">
              <h3 className="mb-6 font-display text-2xl font-bold tracking-tight text-heading">
                Send a request
              </h3>
              <ContactForm
                defaultReason="Request a laptop for a student"
                submitLabel="Send request"
                idPrefix="req"
              />
            </div>
          </motion.section>
        )}

        {activeTab === 'donate' && (
          <motion.section
            key="donate"
            id="donate"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-14"
          >
            <div className="divide-y divide-line border-y border-line">
              <article className="grid gap-4 py-9 lg:grid-cols-[14rem_1fr] lg:gap-10">
                <h2 className="font-display text-2xl font-bold text-heading sm:text-3xl">Money</h2>
                <div className="max-w-2xl">
                  <p className="text-base leading-relaxed text-ink sm:text-[17px]">
                    Parts and supplies are the steady cost. A charger is about $5, a battery $15,
                    and an SSD $25. Gifts go through HCB, our fiscal sponsor.
                  </p>
                  <a
                    href={donate.hcbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary mt-5"
                  >
                    Chip in through HCB
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>

              <article className="grid gap-4 py-9 lg:grid-cols-[14rem_1fr] lg:gap-10">
                <h2 className="font-display text-2xl font-bold text-heading sm:text-3xl">
                  Supplies
                </h2>
                <div className="max-w-2xl">
                  <p className="text-base leading-relaxed text-ink sm:text-[17px]">
                    The small supplies we go through fastest: chargers, batteries, SSDs, and
                    cleaning supplies. The Amazon wishlist has the exact items.
                  </p>
                  <a
                    href={donate.wishlistUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary mt-5"
                  >
                    Open the Amazon wishlist
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>

              <article className="grid gap-4 py-9 lg:grid-cols-[14rem_1fr] lg:gap-10">
                <h2 className="font-display text-2xl font-bold text-heading sm:text-3xl">
                  Laptops
                </h2>
                <div className="max-w-2xl">
                  <p className="text-base leading-relaxed text-ink sm:text-[17px]">
                    Donating retired laptops from a school district or office? Tell us the model,
                    the count, and roughly where you are using the note form below.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a href="#contact-note" className="btn-primary">
                      Donate laptops
                    </a>
                    <button
                      type="button"
                      onClick={() => selectTab('request')}
                      className="btn-secondary"
                    >
                      Need a laptop instead?
                    </button>
                  </div>
                </div>
              </article>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border-2 border-line bg-wash">
                <img
                  src={photos.alvinTrunk.src}
                  alt={photos.alvinTrunk.alt}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border-2 border-line bg-wash">
                <img
                  src={photos.kleinTrunk.src}
                  alt={photos.kleinTrunk.alt}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                  What happens to donated laptops
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink">
                  Donated laptops follow the same path from pickup to a student&apos;s desk.
                </p>
              </div>
              <ol className="divide-y divide-line border-t border-line">
                {handoverSteps.map((step, idx) => (
                  <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-4 py-5">
                    <span
                      aria-hidden="true"
                      className="font-mono text-sm font-semibold text-brand-slate dark:text-brand-teal"
                    >
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-lg font-semibold text-heading">{step.title}</p>
                      <p className="mt-1 text-base leading-relaxed text-ink">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div
              id="contact-note"
              className="grid scroll-mt-24 gap-10 rounded-2xl border-2 border-line bg-wash p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14"
            >
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                  Send us a note
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink">
                  Donate a laptop or supplies, or ask a general question. We will reply by email.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink">
                  Fiscally sponsored by{' '}
                  <a
                    href={donate.hcbHomeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-accent"
                  >
                    HCB
                  </a>
                  .
                </p>
                <p className="mt-2 text-sm">
                  <a href={`mailto:${site.email}`} className="link-accent [overflow-wrap:anywhere]">
                    {site.email}
                  </a>
                </p>
              </div>

              <div className="min-w-0">
                <ContactForm idPrefix="don" />
              </div>
            </div>
          </motion.section>
        )}

        {activeTab === 'volunteer' && (
          <motion.section
            key="volunteer"
            id="volunteer"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14"
          >
            <div>
              <div className="overflow-hidden rounded-2xl border-2 border-line bg-wash">
                <img
                  src={photos.michelleLaughing.src}
                  alt={photos.michelleLaughing.alt}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
              <h2 className="mt-8 font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                Where you can help
              </h2>
              <ul className="mt-4 divide-y divide-line border-t border-line">
                {roles.map((role) => (
                  <li key={role.label} className="py-4">
                    <p className="text-lg font-semibold text-heading">{role.label}</p>
                    <p className="mt-1 text-base leading-relaxed text-ink">{role.hint}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-line bg-surface shadow-[4px_4px_0_0_var(--border)] p-6 sm:p-8">
              <h3 className="mb-6 font-display text-2xl font-bold tracking-tight text-heading">
                Join the team
              </h3>
              <VolunteerForm />
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  )
}
