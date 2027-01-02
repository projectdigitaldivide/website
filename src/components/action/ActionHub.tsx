'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, HeartHandshake, Laptop, Users } from 'lucide-react'
import ContactForm from '@/components/ContactForm'
import VolunteerForm from '@/components/VolunteerForm'
import { donate, site, volunteerRoles } from '@/data/site'
import { photos } from '@/data/photos'
import { getOptimizedImage } from '@/lib/images'
import { useRovingTabs } from '@/components/Tabs'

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

function parseHash(hash: string): { tab: TabId; anchor?: string } {
  const clean = hash.replace(/^#/, '')
  if (clean === 'donate') return { tab: 'donate' }
  if (clean === 'contact-note') return { tab: 'donate', anchor: 'contact-note' }
  if (clean === 'volunteer') return { tab: 'volunteer' }
  return { tab: 'request' }
}

function scrollToAnchor(anchor: string) {
  requestAnimationFrame(() => {
    const el = document.getElementById(anchor)
    if (!el) return
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth'
    el.scrollIntoView({ behavior, block: 'start' })
  })
}

export default function ActionHub() {
  const [activeTab, setActiveTab] = useState<TabId>('request')
  const alvinTrunkImg = getOptimizedImage(photos.alvinTrunk.src)
  const kleinTrunkImg = getOptimizedImage(photos.kleinTrunk.src)
  const michelleLaughingImg = getOptimizedImage(photos.michelleLaughing.src)

  useEffect(() => {
    const syncFromHash = (rawHash?: string) => {
      const { tab, anchor } = parseHash(rawHash ?? window.location.hash)
      setActiveTab(tab)
      if (anchor) {
        window.setTimeout(() => scrollToAnchor(anchor), 240)
      }
    }

    const onHashOrPop = () => syncFromHash()

    const onDocumentClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return
      }
      const target = e.target as Element | null
      const link = target?.closest('a[href]') as HTMLAnchorElement | null
      if (!link || link.target === '_blank') return
      const url = new URL(link.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) {
        return
      }
      syncFromHash(url.hash)
    }

    syncFromHash()
    window.addEventListener('hashchange', onHashOrPop)
    window.addEventListener('popstate', onHashOrPop)
    document.addEventListener('click', onDocumentClick, true)
    return () => {
      window.removeEventListener('hashchange', onHashOrPop)
      window.removeEventListener('popstate', onHashOrPop)
      document.removeEventListener('click', onDocumentClick, true)
    }
  }, [])

  function selectTab(id: TabId) {
    setActiveTab(id)
    const nextHash = `#${id}`
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash)
    }
  }

  const { getTabRef, handleKeyDown } = useRovingTabs({
    count: tabs.length,
    onSelect: (idx) => selectTab(tabs[idx].id),
    orientation: 'horizontal',
  })

  return (
    <div className="space-y-12">
      <div
        role="tablist"
        aria-label="Take action options"
        className="flex flex-wrap gap-2 border-b border-line sm:gap-6"
      >
        {tabs.map((tab, idx) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              ref={getTabRef(idx)}
              id={`action-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={tab.id}
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`relative inline-flex min-h-[48px] items-center justify-center gap-2 px-1 py-3 text-sm font-semibold transition-colors sm:text-[15px] ${
                isActive ? 'text-heading' : 'text-ink hover:text-heading'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                {tab.icon}
                {tab.label}
              </span>
              {isActive && (
                <motion.span
                  layoutId="action-tab-line"
                  className="absolute inset-x-0 -bottom-px h-0.5 bg-accent"
                  transition={{ type: 'spring', bounce: 0, duration: 0.28 }}
                />
              )}
            </button>
          )
        })}
      </div>

      {activeTab === 'request' && (
        <motion.section
          key="request"
          id="request"
          role="tabpanel"
          aria-labelledby="action-tab-request"
          initial={{ opacity: 0.7, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-14"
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
                    className="font-mono text-sm font-semibold text-teal-mid"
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

          <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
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
          role="tabpanel"
          aria-labelledby="action-tab-donate"
          initial={{ opacity: 0.7, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-14"
        >
          <div className="divide-y divide-line border-b border-line">
            <article className="grid gap-4 py-9 first:pt-2 lg:grid-cols-[14rem_1fr] lg:gap-10">
              <h2 className="font-display text-2xl font-bold text-heading sm:text-3xl">Money</h2>
              <div className="max-w-2xl">
                <p className="text-base leading-relaxed text-ink sm:text-[17px]">
                  Parts and supplies are the steady cost. A charger is about $5, a battery $15,
                  and an SSD $25. Gifts go through HCB, our fiscal sponsor.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-5">
                  <a
                    href={donate.hcbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Chip in through HCB
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                  <a
                    href={donate.hcbTransparencyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-more"
                  >
                    See our receipts on HCB
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>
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
            <div className="overflow-hidden rounded-xl bg-wash">
              <img
                src={alvinTrunkImg.src}
                srcSet={alvinTrunkImg.srcSet}
                sizes="(min-width: 640px) 48vw, 100vw"
                width={alvinTrunkImg.width}
                height={alvinTrunkImg.height}
                alt={photos.alvinTrunk.alt}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl bg-wash">
              <img
                src={kleinTrunkImg.src}
                srcSet={kleinTrunkImg.srcSet}
                sizes="(min-width: 640px) 48vw, 100vw"
                width={kleinTrunkImg.width}
                height={kleinTrunkImg.height}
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
                    className="font-mono text-sm font-semibold text-teal-mid"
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
            className="grid scroll-mt-24 gap-10 rounded-xl bg-tint p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14"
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
                <span className="whitespace-nowrap">
                  <a
                    href={donate.hcbHomeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-accent relative -my-3 inline-block py-3 after:absolute after:-inset-x-2 after:inset-y-0 after:content-['']"
                  >HCB</a>.
                </span>
              </p>
              <p className="mt-1 text-sm">
                <a
                  href={`mailto:${site.email}`}
                  className="link-accent -my-3 inline-flex min-h-[44px] items-center [overflow-wrap:anywhere]"
                >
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
          role="tabpanel"
          aria-labelledby="action-tab-volunteer"
          initial={{ opacity: 0.7, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-14"
        >
          <div>
            <div className="overflow-hidden rounded-xl bg-wash">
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
            <h2 className="mt-8 font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              Where you can help
            </h2>
            <ul className="mt-4 divide-y divide-line border-t border-line">
              {volunteerRoles.map((role) => (
                <li key={role.label} className="py-4">
                  <p className="text-lg font-semibold text-heading">{role.label}</p>
                  <p className="mt-1 text-base leading-relaxed text-ink">{role.hint}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <h3 className="mb-6 font-display text-2xl font-bold tracking-tight text-heading">
              Join the team
            </h3>
            <VolunteerForm />
          </div>
        </motion.section>
      )}
    </div>
  )
}
