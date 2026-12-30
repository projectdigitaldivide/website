import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { team } from '@/data/team'
import { contributors, partners, sponsors } from '@/data/contributors'
import { aboutTestimonials } from '@/data/testimonials'
import { photos } from '@/data/photos'
import VideoFeature from '@/components/about/VideoFeature'
import { FadeUp, StaggerGroup, StaggerItem } from '@/components/MotionPrimitives'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Meet the three high schoolers behind Project Digital Divide in Pearland, Texas. We pick up retired laptops from school districts and get them ready for Houston students at no cost to families.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  const activeLeads = team.filter((m) => m.active)

  return (
    <>
      <section className="py-12 sm:py-16">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
            <div className="max-w-xl">
              <h1 className="font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.025em] text-heading sm:text-5xl lg:text-6xl">
                Student-run in Pearland, serving Greater Houston.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-ink sm:text-xl">
                School districts retire usable laptops every few years. Most families who need one
                never hear about them, so we clean them up and get them ready for kids who need one.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink sm:text-[17px]">
                Alvin ISD and Klein ISD retired the hardware. We handle the pickup and the bench
                work, and we are getting the laptops ready for students.
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-line bg-wash">
              <img
                src={photos.kleinWarehouse.src}
                alt={photos.kleinWarehouse.alt}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-wash py-12 sm:py-16">
        <div className="container-page max-w-4xl">
          <FadeUp className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-heading sm:text-4xl">
                First meeting, 2026.
              </h2>
              <p className="mt-2 text-base leading-relaxed text-ink sm:text-lg">
                Thirty-two seconds from our first meeting.
              </p>
            </div>
            <Link href="/updates" className="link-more shrink-0">
              Read our updates
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </FadeUp>

          <FadeUp delay={0.06} className="mt-6">
            <VideoFeature />
          </FadeUp>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-page">
          <FadeUp>
            <h2 className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-heading sm:text-4xl">
              The three of us.
            </h2>
          </FadeUp>

          <StaggerGroup className="mt-8 grid gap-10 sm:grid-cols-3 sm:gap-8">
            {activeLeads.map((member) => (
              <StaggerItem key={member.name}>
                <article className="flex flex-col">
                  {member.photo && (
                    <div className="overflow-hidden rounded-xl border border-line bg-wash">
                      <img
                        src={member.photo}
                        alt={member.name}
                        loading="lazy"
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                  )}
                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-heading">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-brand-slate dark:text-brand-teal">
                    {member.focus}
                  </p>
                  <p className="mt-2.5 text-base leading-relaxed text-ink">{member.bio}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="border-t border-line bg-wash py-12 sm:py-16">
        <div className="container-page space-y-12">
          <div>
            <FadeUp>
              <h2 className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-heading sm:text-4xl">
                Outreach &amp; volunteers
              </h2>
            </FadeUp>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {contributors.map((person) => (
                <article
                  key={person.name}
                  className="grid gap-5 rounded-xl border border-line bg-surface p-5 sm:grid-cols-[8.5rem_1fr] sm:items-start sm:p-6"
                >
                  {person.photo && (
                    <div className="overflow-hidden rounded-lg border border-line bg-wash">
                      <img
                        src={person.photo}
                        alt={person.name}
                        loading="lazy"
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-heading">
                      {person.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-brand-slate dark:text-brand-teal">
                      {person.role}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-ink">{person.contribution}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="border-t border-line pt-12">
            <FadeUp>
              <h2 className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-heading sm:text-4xl">
                Districts &amp; sponsors
              </h2>
              <p className="mt-2.5 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
                Two districts have donated retired devices.
              </p>
            </FadeUp>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {partners.map((partner) => (
                <article
                  key={partner.name}
                  className="rounded-xl border border-line bg-surface p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      width={partner.logoWidth}
                      height={partner.logoHeight}
                      loading="lazy"
                      className="logo-mark"
                    />
                    <span className="font-mono text-sm font-medium text-ink">{partner.status}</span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-heading">
                    {partner.name}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink">{partner.note}</p>
                </article>
              ))}
            </div>

            {sponsors.length === 0 && (
              <div className="mt-6 flex flex-col gap-5 rounded-xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-heading">
                    Be our first sponsor
                  </h3>
                  <p className="mt-2 max-w-xl text-base leading-relaxed text-ink">
                    We are looking for local sponsors to help cover chargers, replacement batteries,
                    and SSDs through HCB.
                  </p>
                </div>
                <Link href="/action#donate" className="btn-secondary shrink-0">
                  Get in touch
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-12 sm:py-16">
        <div className="container-page max-w-4xl">
          <FadeUp>
            <h2 className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-heading sm:text-4xl">
              What school staff say
            </h2>
          </FadeUp>

          <div className="mt-10 space-y-10">
            {aboutTestimonials.map((item) => (
              <figure key={item.name} className="border-l-2 border-brand-slate pl-6 sm:pl-8 dark:border-brand-teal">
                <blockquote className="font-display text-2xl font-medium leading-[1.35] text-heading sm:text-3xl">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-base leading-relaxed text-ink">
                  <span className="font-semibold text-heading">{item.name}</span>, {item.role}
                  {item.about ? `, on ${item.about}` : ''}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-14 border-t border-line pt-8">
            <Link href="/work" className="link-more">
              See the hardware and numbers
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
