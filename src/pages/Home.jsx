import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Users,
  Wrench,
} from 'lucide-react'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import { photos } from '../data/photos'
import { inventoryTotals, pilotStatus } from '../data/inventory'
import { getPost, formatDate } from '../lib/posts'

const SPRING = { type: 'spring', stiffness: 320, damping: 26 }
const TOSS = { x: 44, y: 26, rot: 4 }
const MONO = "[font-family:'JetBrains_Mono',ui-monospace,monospace]"
const FOCUS =
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#0D9488]'
const HARD_SHADOW = 'shadow-[4px_4px_0px_#0F172A]'
const CARD = `rounded-2xl border-2 border-[#0F172A] bg-white ${HARD_SHADOW}`
const H2 =
  'font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.03em] text-[#0F172A] sm:text-4xl lg:text-[2.75rem]'

const MotionLink = motion.create(Link)

const number = (value) => value.toLocaleString('en-US')

const heroPhotos = [
  {
    src: '/photos/alvin-pickup-loading.jpg',
    alt: photos.alvinLoading.alt,
    caption: 'Alvin ISD pickup — 100 Dell Latitude 3130s',
    rotate: -3,
    eager: true,
  },
  {
    src: '/photos/laptop-stacks.jpg',
    alt: photos.laptopStacks.alt,
    caption: '100/100 cleaned, de-stickered & benchmarked',
    rotate: 2,
  },
  {
    src: '/news/klein-pickup-1.jpg',
    alt: photos.kleinWarehouse.alt,
    caption: 'Klein ISD warehouse — 100 Lenovo 500e Chromebooks',
    rotate: -1,
  },
]

const stats = [
  {
    value: number(inventoryTotals.laptops),
    label: 'Retired district laptops collected',
  },
  {
    value: number(inventoryTotals.districts),
    label: 'Partner school districts (Alvin ISD & Klein ISD)',
  },
  {
    value: number(pilotStatus.devicesDeployed),
    label: 'Placed with students yet',
    sticker: 'First batch prepping now',
  },
]

const batches = [
  {
    id: 'alvin',
    label: 'Alvin ISD · 100 Dell Latitude 3130s',
    image: '/photos/laptop-stacks.jpg',
    alt: photos.laptopStacks.alt,
    blurb: 'Board-approved transfer from Alvin ISD, prepping now on the bench.',
    specs: [
      'Board-approved transfer',
      '4 GB RAM',
      'NIST 800-88 wiped',
      'Lightweight Linux benchmarked',
      '~$12 base setup cost',
    ],
  },
  {
    id: 'klein',
    label: 'Klein ISD · 100 Lenovo 500e Chromebooks',
    image: '/news/klein-pickup-2.jpg',
    alt: photos.kleinCar.alt,
    blurb: 'De-provisioned Chromebooks from Klein ISD, ideal for community lending.',
    specs: [
      'De-provisioned Chromebooks',
      'Fast Powerwash resets',
      'Ideal for community lending',
    ],
  },
]

const tracks = [
  {
    badge: 'ALVIN DELLS · LINUX',
    title: 'BUILD IT, KEEP IT WORKSHOPS',
    body: 'Title-1 students open a machine, install Linux, and take it home for $0.',
    to: '/workshop',
    cta: 'See the workshop',
    icon: Wrench,
  },
  {
    badge: 'DIRECT TO FAMILIES',
    title: 'SCHOOL COUNSELOR REFERRALS',
    body: 'Counselors connect us directly with students who need a home computer for schoolwork.',
    to: '/request',
    cta: 'Request a laptop',
    icon: Users,
  },
  {
    badge: 'KLEIN CHROMEBOOKS',
    title: '2-WEEK LENDING LIBRARIES',
    body: 'Partner libraries and community centers check out loaners that reset cleanly between borrowers.',
    icon: BookOpen,
  },
]

function Reveal({ children, className = '' }) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={reduce ? { duration: 0.2 } : SPRING}
    >
      {children}
    </motion.div>
  )
}

function LiftLink({ to, className = '', children }) {
  const reduce = useReducedMotion()

  return (
    <MotionLink
      to={to}
      className={className}
      whileHover={reduce ? undefined : { y: -4 }}
      whileTap={reduce ? undefined : { scale: 0.98 }}
      transition={SPRING}
    >
      {children}
    </MotionLink>
  )
}

function TextLink({ to, children, icon: Icon = ArrowRight }) {
  return (
    <Link
      to={to}
      className={`group inline-flex w-fit items-center gap-1.5 text-base font-semibold text-[#0F172A] underline decoration-[#0D9488] decoration-2 underline-offset-4 transition-colors hover:text-[#0F766E] motion-reduce:transition-none ${FOCUS}`}
    >
      {children}
      <Icon
        size={16}
        strokeWidth={2.25}
        aria-hidden="true"
        className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
      />
    </Link>
  )
}

function PrintFace({ photo }) {
  return (
    <>
      <span className="block min-h-0 flex-1 overflow-hidden bg-[#E2E8F0]">
        <img
          src={photo.src}
          alt={photo.alt}
          loading={photo.eager ? 'eager' : 'lazy'}
          fetchPriority={photo.eager ? 'high' : undefined}
          decoding="async"
          draggable={false}
          className="h-full w-full select-none object-cover"
        />
      </span>
      <span
        className={`mt-2 block shrink-0 border-t-2 border-[#0F172A] px-0.5 pt-2 ${MONO} text-[12px] font-medium uppercase leading-[1.35] tracking-[0.05em] text-[#0F172A] sm:text-[13px]`}
      >
        {photo.caption}
      </span>
    </>
  )
}

function PhotoStack() {
  const reduce = useReducedMotion()
  const cardControls = useAnimationControls()
  const [order, setOrder] = useState([0, 1, 2])
  const [toss, setToss] = useState(TOSS)
  const suppressClick = useRef(false)
  const restoreFocus = useRef(false)
  const topButtonRef = useRef(null)
  const setTopButton = useCallback((node) => {
    if (node) topButtonRef.current = node
  }, [])

  const topIndex = order[0]
  const top = heroPhotos[topIndex]

  useEffect(() => {
    if (!restoreFocus.current) return
    restoreFocus.current = false
    topButtonRef.current?.focus()
  }, [topIndex])

  const advance = (vector) => {
    setToss(vector)
    requestAnimationFrame(() => {
      setOrder(([first, ...rest]) => [...rest, first])
    })
  }

  const handleClick = (event) => {
    if (suppressClick.current || event.currentTarget !== topButtonRef.current) return
    restoreFocus.current = event.detail === 0
    advance(TOSS)
  }

  const handleDragStart = () => {
    suppressClick.current = true
  }

  const handleDragEnd = (_event, info) => {
    window.setTimeout(() => {
      suppressClick.current = false
    }, 140)
    const { x, y } = info.offset
    if (Math.abs(x) <= 32 && Math.abs(y) <= 32) {
      cardControls.start({ x: 0, y: 0, transition: SPRING })
      return
    }
    const dir = Math.sign(x) || 1
    advance({ x: dir * TOSS.x, y: TOSS.y, rot: dir * TOSS.rot })
  }

  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="relative mx-auto h-[340px] w-[88%] sm:h-[420px] lg:h-[440px]">
        {order.slice(1).map((photoIndex, position) => {
          const photo = heroPhotos[photoIndex]
          const target =
            position === 0
              ? { x: 14, y: 12, scale: 0.95, rotate: photo.rotate }
              : { x: 26, y: 24, scale: 0.9, rotate: photo.rotate }

          return (
            <motion.div
              key={photo.src}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col overflow-hidden rounded-[6px] border-2 border-[#0F172A] bg-white p-2 shadow-[6px_6px_0px_#0F172A]"
              style={{ zIndex: position === 0 ? 20 : 10 }}
              initial={false}
              animate={target}
              transition={reduce ? { duration: 0 } : SPRING}
            >
              <PrintFace photo={photo} />
            </motion.div>
          )
        })}

        <AnimatePresence initial={false}>
          <motion.div
            key={top.src}
            className="absolute inset-0 z-30"
            initial={{ x: 10, y: 14, scale: 0.95, rotate: top.rotate, opacity: 0.92 }}
            animate={{ x: 0, y: 0, scale: 1, rotate: top.rotate, opacity: 1 }}
            exit={
              reduce
                ? { opacity: 0, pointerEvents: 'none', transition: { duration: 0.15 } }
                : {
                    x: toss.x,
                    y: toss.y,
                    rotate: top.rotate + toss.rot,
                    scale: 0.9,
                    opacity: 0,
                    zIndex: 40,
                    pointerEvents: 'none',
                    transition: SPRING,
                  }
            }
            transition={reduce ? { duration: 0.15 } : SPRING}
          >
            <motion.button
              ref={setTopButton}
              type="button"
              aria-label={`${top.alt} Show the next photo.`}
              onClick={handleClick}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              drag={!reduce}
              dragElastic={0.22}
              dragMomentum={false}
              whileDrag={{ scale: 1.02 }}
              initial={false}
              animate={cardControls}
              className={`absolute inset-0 flex h-full w-full touch-pan-y select-none flex-col overflow-hidden rounded-[6px] border-2 border-[#0F172A] bg-white p-2 text-left shadow-[6px_6px_0px_#0F172A] ${
                reduce ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
              } ${FOCUS}`}
            >
              <PrintFace photo={top} />
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex justify-center">
        <p
          aria-live="polite"
          className={`inline-flex items-center justify-center rounded-full border-2 border-[#0F172A] bg-white px-4 py-2 text-center text-[13px] font-medium leading-none text-[#0F172A] shadow-[3px_3px_0px_#0F172A] ${MONO}`}
        >
          Click or drag photo ({topIndex + 1} / {heroPhotos.length})
        </p>
      </div>
    </div>
  )
}

function BatchSwitcher() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const tabRefs = useRef([])
  const batch = batches[active]

  const handleKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const next =
      event.key === 'ArrowRight'
        ? (active + 1) % batches.length
        : (active - 1 + batches.length) % batches.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="mt-8 sm:mt-10">
      <div
        role="tablist"
        aria-label="Choose a district batch"
        onKeyDown={handleKeyDown}
        className={`grid grid-cols-1 gap-1.5 rounded-2xl border-2 border-[#0F172A] bg-white p-1.5 ${HARD_SHADOW} sm:grid-cols-2`}
      >
        {batches.map((item, index) => {
          const selected = index === active
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el
              }}
              type="button"
              role="tab"
              id={`batch-tab-${item.id}`}
              aria-selected={selected}
              aria-controls="batch-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={`relative isolate flex min-h-[52px] items-center justify-center rounded-xl px-3 py-2.5 text-center ${MONO} text-[12px] font-medium uppercase leading-snug tracking-[0.05em] transition-colors motion-reduce:transition-none sm:text-[13px] ${
                selected
                  ? 'text-[#0F172A]'
                  : 'text-[#475569] hover:text-[#0F172A]'
              } ${FOCUS} focus-visible:outline-offset-2`}
            >
              {selected ? (
                <motion.span
                  layoutId="activeBatch"
                  className="absolute inset-0 -z-10 rounded-[10px] border-2 border-[#0F172A] bg-[#F97316]"
                  transition={reduce ? { duration: 0 } : SPRING}
                  aria-hidden="true"
                />
              ) : null}
              <span className="relative z-10">{item.label}</span>
            </button>
          )
        })}
      </div>

      <motion.article
        key={batch.id}
        id="batch-panel"
        role="tabpanel"
        aria-labelledby={`batch-tab-${batch.id}`}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={reduce ? { duration: 0.15 } : SPRING}
        className={`mt-5 grid gap-5 p-4 sm:p-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8 ${CARD}`}
      >
        <figure className="overflow-hidden rounded-xl border-2 border-[#0F172A] bg-[#E2E8F0]">
          <img
            src={batch.image}
            alt={batch.alt}
            loading="lazy"
            decoding="async"
            width="800"
            height="533"
            className="aspect-[3/2] w-full object-cover"
          />
        </figure>

        <div>
          <h3 className="font-display text-2xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[#0F172A] sm:text-[1.75rem]">
            {batch.label}
          </h3>
          <p className="mt-2 text-base leading-relaxed text-[#475569]">{batch.blurb}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {batch.specs.map((spec) => (
              <li
                key={spec}
                className={`inline-flex items-center gap-1.5 rounded-lg border-2 border-[#0F172A] bg-[#FAFAFA] px-2.5 py-1 ${MONO} text-[11px] font-medium uppercase leading-snug tracking-[0.05em] text-[#0F172A] sm:text-xs`}
              >
                <Check
                  size={13}
                  strokeWidth={2.75}
                  className="shrink-0 text-[#0D9488]"
                  aria-hidden="true"
                />
                {spec}
              </li>
            ))}
          </ul>
        </div>
      </motion.article>
    </div>
  )
}

function TrackCard({ track }) {
  const reduce = useReducedMotion()
  const Icon = track.icon

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -4 }}
      transition={SPRING}
      className={`flex h-full flex-col p-5 sm:p-6 ${CARD}`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`inline-block rounded-md border-2 border-[#0F172A] bg-[#0F172A] px-2.5 py-1 ${MONO} text-[11px] font-medium uppercase leading-snug tracking-[0.05em] text-white`}
        >
          {track.badge}
        </span>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border-2 border-[#0F172A] bg-[#FAFAFA] text-[#0D9488]">
          <Icon size={18} strokeWidth={2.25} aria-hidden="true" />
        </span>
      </div>

      <h3 className="mt-5 font-display text-[1.35rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-2xl">
        {track.title}
      </h3>
      <p className="mt-3 text-base leading-relaxed text-[#475569]">{track.body}</p>

      {track.to ? (
        <div className="mt-auto pt-6">
          <TextLink to={track.to}>{track.cta}</TextLink>
        </div>
      ) : null}
    </motion.article>
  )
}

export default function Home() {
  const reduce = useReducedMotion()
  const post = getPost('klein-isd-pickup')
  const postTitle = post?.title ?? 'Our Second Batch: Klein ISD'
  const postExcerpt =
    post?.excerpt ??
    'We collected our second batch of retired school devices: 100 Lenovo 500e Gen 3 Chromebooks from Klein ISD.'
  const postDate = post?.date ? formatDate(post.date) : 'December 20, 2026'
  const postStatus = post?.status ?? 'Collected'
  const postImage = post?.image ?? '/news/klein-pickup-1.jpg'
  const postImageAlt = post?.imageAlt ?? photos.kleinWarehouse.alt

  return (
    <>
      <Seo {...seo.home} />

      <div className="overflow-x-clip bg-[#FAFAFA] text-[#0F172A] [background-image:radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px]">
        {/* ---- 1. Hero ---- */}
        <section
          aria-labelledby="home-hero-title"
          className="relative pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
        >
          <div className="container-content grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:gap-16">
            <div className="max-w-[36rem]">
              <p
                className={`inline-flex w-fit items-center rounded-full border-2 border-[#0F172A] bg-white px-3 py-1.5 ${MONO} text-[11px] font-medium uppercase leading-snug tracking-[0.05em] text-[#0F172A] shadow-[3px_3px_0px_#0F172A] sm:text-xs`}
              >
                PEARLAND, TX · STUDENT-LED · HCB 501(c)(3)
              </p>

              <h1
                id="home-hero-title"
                className="mt-6 font-display text-[clamp(2.35rem,4.5vw,4.1rem)] font-extrabold leading-[0.99] tracking-[-0.03em] text-[#0F172A] [text-wrap:balance]"
              >
                Free laptops for Houston students, fixed up by three high schoolers.
              </h1>

              <p className="mt-5 max-w-[52ch] text-base leading-[1.65] text-[#475569] sm:text-lg">
                We take retired laptops from local school districts, wipe every drive to NIST
                800-88, install fast Linux software, and get them to students who don't have a
                computer at home.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <LiftLink
                  to="/request"
                  className={`inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0F172A] bg-[#F97316] px-5 py-3 text-base font-semibold text-[#0F172A] shadow-[4px_4px_0px_#0F172A] transition-colors hover:bg-[#EA580C] motion-reduce:transition-none sm:w-auto ${FOCUS}`}
                >
                  Request a laptop
                  <ArrowRight size={18} strokeWidth={2.25} aria-hidden="true" />
                </LiftLink>

                <LiftLink
                  to="/get-involved"
                  className={`inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0F172A] bg-white px-5 py-3 text-base font-semibold text-[#0F172A] shadow-[4px_4px_0px_#0F172A] transition-colors hover:bg-[#F1F5F9] motion-reduce:transition-none sm:w-auto ${FOCUS}`}
                >
                  Get involved / For districts
                  <ArrowUpRight size={18} strokeWidth={2.25} aria-hidden="true" />
                </LiftLink>
              </div>
            </div>

            <PhotoStack />
          </div>
        </section>

        {/* ---- 2. Where things stand + batch switcher ---- */}
        <section aria-labelledby="home-stand-title" className="py-14 sm:py-20">
          <div className="container-content">
            <Reveal>
              <h2 id="home-stand-title" className={H2}>
                Where things stand
              </h2>

              <div className="mt-8 grid gap-4 md:grid-cols-3 sm:gap-5">
                {stats.map((stat) => (
                  <div key={stat.label} className={`flex h-full flex-col p-5 sm:p-6 ${CARD}`}>
                    <p className="font-display text-5xl font-extrabold leading-none tracking-[-0.03em] text-[#0F172A] tabular-nums sm:text-6xl">
                      {stat.value}
                    </p>
                    <p className="mt-3 text-base font-medium leading-snug text-[#475569]">
                      {stat.label}
                    </p>
                    {stat.sticker ? (
                      <p
                        className={`mt-4 inline-flex w-fit items-center rounded-full border-2 border-[#0F172A] bg-[#F97316] px-2.5 py-1 ${MONO} text-[11px] font-medium uppercase leading-none tracking-[0.05em] text-[#0F172A]`}
                      >
                        {stat.sticker}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>

              <BatchSwitcher />
            </Reveal>
          </div>
        </section>

        {/* ---- 3. Three distribution tracks ---- */}
        <section aria-labelledby="home-tracks-title" className="py-14 sm:py-20">
          <div className="container-content">
            <Reveal>
              <h2 id="home-tracks-title" className={`${H2} max-w-3xl`}>
                How a laptop gets to a student
              </h2>

              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {tracks.map((track) => (
                  <TrackCard key={track.title} track={track} />
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---- 4. Latest update + bench proof ---- */}
        <section aria-labelledby="home-update-title" className="pt-14 pb-20 sm:pt-20 sm:pb-24">
          <div className="container-content">
            <Reveal>
              <h2 id="home-update-title" className={H2}>
                Latest update &amp; bench proof
              </h2>

              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <LiftLink
                  to="/newsletter/klein-isd-pickup"
                  className={`group flex h-full flex-col overflow-hidden ${CARD} ${FOCUS}`}
                >
                  <div className="relative border-b-2 border-[#0F172A] bg-[#E2E8F0]">
                    <img
                      src={postImage}
                      alt={postImageAlt}
                      loading="lazy"
                      decoding="async"
                      width="800"
                      height="533"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <span
                      className={`absolute left-3 top-3 inline-block rotate-[-2deg] rounded-md border-2 border-[#0F172A] bg-[#F97316] px-2.5 py-1 ${MONO} text-[11px] font-medium uppercase leading-none tracking-[0.05em] text-[#0F172A] shadow-[2px_2px_0px_#0F172A]`}
                    >
                      {postStatus}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className={`${MONO} text-[11px] font-medium uppercase tracking-[0.05em] text-[#475569] sm:text-xs`}>
                      <time dateTime={post?.date}>{postDate}</time>
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0F172A] sm:text-[2rem]">
                      {postTitle}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#475569]">{postExcerpt}</p>
                    <span className="mt-auto inline-flex w-fit items-center gap-1.5 pt-5 text-base font-semibold text-[#0F172A] underline decoration-[#0D9488] decoration-2 underline-offset-4">
                      Read the update
                      <ArrowRight
                        size={16}
                        strokeWidth={2.25}
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
                      />
                    </span>
                  </div>
                </LiftLink>

                <motion.article
                  whileHover={reduce ? undefined : { y: -4 }}
                  transition={SPRING}
                  className={`flex h-full flex-col p-4 sm:p-6 ${CARD}`}
                >
                  <figure className="overflow-hidden rounded-xl border-2 border-[#0F172A] bg-[#E2E8F0]">
                    <img
                      src="/photos/joshua-working-laptop.jpg"
                      alt={photos.joshuaWorking.alt}
                      loading="lazy"
                      decoding="async"
                      width="800"
                      height="533"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </figure>

                  <div className="flex flex-1 flex-col pt-5">
                    <p
                      className={`w-fit rounded-md border-2 border-[#0F172A] bg-[#FAFAFA] px-2.5 py-1 ${MONO} text-[11px] font-medium uppercase leading-none tracking-[0.05em] text-[#0F172A]`}
                    >
                      Bench proof
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0F172A] sm:text-[1.75rem]">
                      Checked on the bench before it counts.
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#475569]">
                      Before a laptop joins the batch, we open it, clean it, wipe the drive, and
                      test it. See what we have checked or help with the next batch.
                    </p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-5">
                      <TextLink to="/numbers">See the numbers</TextLink>
                      <TextLink to="/get-involved" icon={ArrowUpRight}>
                        Get involved
                      </TextLink>
                    </div>
                  </div>
                </motion.article>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </>
  )
}
