'use client'

import { useState } from 'react'
import type { TeamMember } from '@/data/team'
import { getOptimizedImage } from '@/lib/images'

export default function TeamGrid({ members }: { members: TeamMember[] }) {
  const [showBaby, setShowBaby] = useState(false)

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-heading sm:text-4xl">
          The three of us.
        </h2>
        <button
          type="button"
          onClick={() => setShowBaby((prev) => !prev)}
          aria-pressed={showBaby}
          className="inline-flex min-h-[44px] items-center rounded-md border border-line bg-surface px-4 py-2 text-sm font-semibold text-teal-mid transition-colors hover:bg-tint hover:text-heading"
        >
          {showBaby ? 'Show current photos' : 'Show baby photos'}
        </button>
      </div>

      <div className="mt-8 grid gap-10 sm:grid-cols-3 sm:gap-8">
        {members.map((member) => {
          const activeSrc = showBaby && member.babyPhoto ? member.babyPhoto : member.photo
          const memberImg = activeSrc ? getOptimizedImage(activeSrc) : null
          const altText =
            showBaby && member.babyPhoto ? `${member.name} as a kid` : member.name

          return (
            <article key={member.name} className="flex flex-col">
              {memberImg && (
                <div className="overflow-hidden rounded-xl bg-tint">
                  <img
                    src={memberImg.src}
                    width={memberImg.width}
                    height={memberImg.height}
                    alt={altText}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
              )}
              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-heading">
                {member.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-teal-mid">{member.focus}</p>
              <p className="mt-2.5 text-base leading-relaxed text-ink">{member.bio}</p>
            </article>
          )
        })}
      </div>
    </div>
  )
}
