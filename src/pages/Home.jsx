import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, LazyMotion, m, useReducedMotion } from 'motion/react'
import { ArrowRight, Library, Users, Wrench } from 'lucide-react'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'

const SPRING = { type: 'spring', stiffness: 320, damping: 26 }
const DRAG_DISTANCE = 56
const DRAG_VELOCITY = 420
const DRAG_CLICK_GUARD_MS = 250
const ACTIVE_TAB_PILL =
  'absolute inset-0 rounded-xl border-2 border-pdd-on-orange bg-pdd-orange shadow-[2px_2px_0_var(--pdd-on-orange)]'

const loadMotionFeatures = () =>
  import('../lib/motionFeatures').then((module) => module.default)

const PRINTS = [
  {
    src: '/photos/alvin-pickup-loading.jpg',
    alt: 'Three team members loading a box of Dell Latitude 3130 laptops into the back of a car',
    caption: 'Alvin ISD pickup — 100 Dell Latitude 3130s',
    rotate: -3,
  },
  {
    src: '/photos/laptop-stacks.jpg',
    alt: 'Stacks of Dell Latitude 3130 laptops on the floor with one open and booting',
    caption: '100/100 cleaned, de-stickered & benchmarked',
    rotate: 2,
  },
  {
    src: '/news/klein-pickup-1.jpg',
    alt: 'The team outside the Klein ISD warehouse with the new Chromebooks.',
    caption: 'Klein ISD warehouse — 100 Lenovo 500e Chromebooks',
    rotate: -1,
  },
]

const SLOTS = [
  { x: '0%', y: '0%', zIndex: 30 },
  { x: '4%', y: '7%', zIndex: 20 },
  { x: '-4%', y: '14%', zIndex: 10 },
]

const STATS = [
  { value: '200', label: 'Retired district laptops collected' },
  { value: '2', label: 'Partner school districts (Alvin ISD & Klein ISD)' },
  { value: '0', label: 'Placed with students yet (first batch prepping now)' },
]

const BATCHES = [
  {
    id: 'alvin',
    tab: 'Alvin ISD · 100 Dell Latitude 3130s',
    tag: 'Alvin ISD',
    title: 'Dell Latitude 3130s',
    image: '/photos/laptop-stacks.jpg',
    imageAlt: 'Stacks of Dell Latitude 3130 laptops on the floor with one open and booting',
    body: 'We got these 100 Dell Latitude 3130s from Alvin ISD through a board-approved transfer. Every drive gets a NIST 800-88 wipe, then a lightweight Linux install we benchmarked. Setup costs about $12 per laptop.',
    specs: [
      'Board-approved transfer',
      '4 GB RAM',
      'NIST 800-88 wipe',
      'Lightweight Linux benchmarked',
      'About $12 base setup cost',
    ],
  },
  {
    id: 'klein',
    tab: 'Klein ISD · 100 Lenovo 500e Chromebooks',
    tag: 'Klein ISD',
    title: 'Lenovo 500e Chromebooks',
    image: '/news/klein-pickup-2.jpg',
    imageAlt: 'The Project Digital Divide team with the loaded car after the Klein ISD pickup',
    body: 'We picked up 100 de-provisioned Lenovo 500e Chromebooks from Klein ISD. Each one gets a fast Powerwash reset. These are a good fit for community lending.',
    specs: ['De-provisioned Chromebooks', 'Fast Powerwash resets', 'Good for community lending'],
  },
]

const ROUTES = [
  {
    badge: 'ALVIN DELLS · LINUX',
    title: 'Build it, keep it workshops',
    body: 'Title-1 students open a machine, install Linux, and take it home for $0.',
    to: '/workshop',
    cta: 'See the workshop',
    Icon: Wrench,
  },
  {
    badge: 'DIRECT TO FAMILIES',
    title: 'School counselor referrals',
    body: 'Counselors connect us directly with students who need a home computer for schoolwork.',
    to: '/request',
    cta: 'Request a laptop',
    Icon: Users,
  },
  {
    badge: 'KLEIN CHROMEBOOKS',
    title: '2-week lending libraries',
    body: 'Partner libraries and community centers lend machines that reset cleanly between borrowers.',
    Icon: Library,
  },
]

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()

  return (
    <m.div
      data-reveal
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={reduce ? { duration: 0.25, ease: 'easeOut', delay } : { ...SPRING, delay }}
    >
      {children}
    </m.div>
  )
}

function PhotoPrint({ print, eager }) {
  return (
    <div style={{ transform: `rotate(${print.rotate}deg)` }}>
      <figure className="rounded-2xl border-2 border-[#0F172A] bg-white p-2 shadow-[4px_4px_0_#0F172A]">
        <img
          src={print.src}
          alt={print.alt}
          width="800"
          height="533"
          loading={eager ? 'eager' : 'lazy'}
          fetchpriority={eager ? 'high' : undefined}
          decoding="async"
          draggable={false}
          className="aspect-[3/2] w-full rounded-[10px] object-cover"
        />
        <figcaption className="pdd-mono flex min-h-[2.5rem] items-center justify-center border-t border-[#0F172A]/15 px-1 pb-0.5 pt-2 text-center text-[10px] font-medium leading-[1.45] text-[#0F172A] sm:text-[11px]">
          {print.caption}
        </figcaption>
      </figure>
    </div>
  )
}

function PhotoStack({ off = false }) {
  const reduce = useReducedMotion()
  const stackRef = useRef(null)
  const draggedRef = useRef(false)
  const dragEndedAtRef = useRef(0)
  const [stack, setStack] = useState({ order: [0, 1, 2], gen: [0, 0, 0] })
  const canDrag = !reduce && !off

  const sendTopToBack = () => {
    setStack((prev) => {
      const [first, ...rest] = prev.order
      const gen = [...prev.gen]
      gen[first] += 1
      return { order: [...rest, first], gen }
    })
  }

  const handleClick = () => {
    if (draggedRef.current || Date.now() - dragEndedAtRef.current < DRAG_CLICK_GUARD_MS) return
    sendTopToBack()
  }

  const handleKeyDown = (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    if (event.repeat) return

    const nextTop = stack.order[1]
    const nextKey = `${nextTop}-${stack.gen[nextTop]}`
    sendTopToBack()
    requestAnimationFrame(() => {
      stackRef.current?.querySelector(`[data-card="${nextKey}"]`)?.focus()
    })
  }

  const Card = off ? 'div' : m.div
  const cards = stack.order.map((id, slotIndex) => {
    const print = PRINTS[id]
    const slot = SLOTS[slotIndex]
    const isTop = slotIndex === 0
    const cardKey = `${id}-${stack.gen[id]}`

    return (
      <Card
        key={cardKey}
        data-card={cardKey}
        className={[
          'absolute inset-x-0 top-0 select-none rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-pdd-teal-hover',
          isTop
            ? canDrag
              ? 'cursor-grab active:cursor-grabbing'
              : 'cursor-pointer'
            : 'pointer-events-none',
        ].join(' ')}
        style={
          off
            ? { zIndex: slot.zIndex, transform: `translate(${slot.x}, ${slot.y})` }
            : { zIndex: slot.zIndex }
        }
        {...(off
          ? {}
          : {
              initial: reduce
                ? { opacity: 0, x: slot.x, y: slot.y }
                : { opacity: 0, x: slot.x, y: '24%', scale: 0.9 },
              animate: { opacity: 1, x: slot.x, y: slot.y, scale: 1 },
              exit: reduce ? { opacity: 0 } : { opacity: 0, x: '16%', y: '16%', scale: 0.92 },
              transition: reduce
                ? { duration: 0, opacity: { duration: 0.22, ease: 'easeOut' } }
                : SPRING,
              drag: canDrag && isTop ? 'x' : false,
              dragSnapToOrigin: true,
              whileDrag: canDrag && isTop ? { scale: 1.02 } : undefined,
              onDragStart: isTop
                ? () => {
                    draggedRef.current = true
                  }
                : undefined,
              onDragEnd: isTop
                ? (_, info) => {
                    draggedRef.current = false
                    dragEndedAtRef.current = Date.now()
                    if (
                      Math.abs(info.offset.x) > DRAG_DISTANCE ||
                      Math.abs(info.velocity.x) > DRAG_VELOCITY
                    ) {
                      sendTopToBack()
                    }
                  }
                : undefined,
            })}
        onClick={isTop ? handleClick : undefined}
        role={isTop ? 'button' : undefined}
        tabIndex={isTop ? 0 : -1}
        aria-label={isTop ? `Send photo to the back: ${print.caption}` : undefined}
        onKeyDown={isTop ? handleKeyDown : undefined}
      >
        <PhotoPrint print={print} eager={id === 0} />
      </Card>
    )
  })

  return (
    <div className="mx-auto w-full max-w-[26rem]">
      <div
        ref={stackRef}
        role="group"
        aria-label="Photo stack from pickups and build sessions"
        className="relative aspect-[100/95] w-full"
      >
        {off ? cards : <AnimatePresence initial={false}>{cards}</AnimatePresence>}
      </div>

      <p
        aria-live="polite"
        className="pdd-mono mx-auto mt-3 flex w-fit items-center gap-2 rounded-full border-2 border-pdd-line bg-pdd-card px-4 py-2 text-[11px] font-medium leading-none text-pdd-ink shadow-[2px_2px_0_var(--pdd-shadow)]"
      >
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-pdd-teal" />
        {canDrag ? 'Click or drag photo' : 'Click photo'} ({stack.order[0] + 1} / {PRINTS.length})
      </p>
    </div>
  )
}

function BatchSwitcher({ off = false }) {
  const reduce = useReducedMotion()
  const [batch, setBatch] = useState(0)
  const tabRefs = useRef({})
  const active = BATCHES[batch]
  const slidePill = !reduce && !off

  const handleTabKey = (event, index) => {
    let next
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % BATCHES.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = (index - 1 + BATCHES.length) % BATCHES.length
    } else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = BATCHES.length - 1
    else return

    event.preventDefault()
    setBatch(next)
    tabRefs.current[next]?.focus()
  }

  const Panel = off ? 'div' : m.div
  const panel = (
    <Panel
      key={active.id}
      id="batch-panel"
      role="tabpanel"
      aria-labelledby={`batch-tab-${batch}`}
      {...(off
        ? {}
        : {
            initial: reduce ? { opacity: 0 } : { opacity: 0, y: 10 },
            animate: reduce ? { opacity: 1 } : { opacity: 1, y: 0 },
            exit: reduce
              ? { opacity: 0 }
              : { opacity: 0, y: -6, transition: { duration: 0.14, ease: 'easeIn' } },
            transition: reduce ? { duration: 0.18, ease: 'easeOut' } : SPRING,
          })}
      className="grid overflow-hidden rounded-2xl border-2 border-pdd-line bg-pdd-card shadow-[4px_4px_0_var(--pdd-shadow)] lg:grid-cols-[1.02fr_0.98fr]"
    >
      <div className="relative min-h-[13.5rem] border-b-2 border-pdd-line sm:min-h-[15rem] lg:min-h-0 lg:border-b-0 lg:border-r-2">
        <img
          src={active.image}
          alt={active.imageAlt}
          width="800"
          height="533"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="pdd-mono absolute left-4 top-4 inline-flex items-center rounded-full border-2 border-pdd-on-orange bg-pdd-orange px-3 py-1.5 text-[11px] font-bold leading-none text-pdd-on-orange shadow-[2px_2px_0_var(--pdd-on-orange)]">
          Collected
        </span>
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        <p className="pdd-mono text-[11px] font-bold leading-none text-pdd-teal-text">
          {active.tag}
        </p>
        <h3 className="mt-4 font-display text-2xl font-extrabold leading-[1.08] tracking-[-0.03em] text-pdd-ink sm:text-3xl">
          {active.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-pdd-muted">{active.body}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Specs">
          {active.specs.map((spec) => (
            <li
              key={spec}
              className="pdd-mono inline-flex items-center rounded-full border-2 border-pdd-line bg-pdd-teal-soft px-3 py-1.5 text-[10px] font-medium leading-none text-pdd-teal-text sm:text-[11px]"
            >
              {spec}
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  )

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="District batches"
        className="flex flex-col gap-1 rounded-2xl border-2 border-pdd-line bg-pdd-card p-1.5 shadow-[4px_4px_0_var(--pdd-shadow)] sm:inline-flex sm:flex-row sm:items-center"
      >
        {BATCHES.map((item, index) => {
          const isActive = index === batch
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node
              }}
              id={`batch-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="batch-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setBatch(index)}
              onKeyDown={(event) => handleTabKey(event, index)}
              className={[
                'relative rounded-xl px-4 py-3 text-left transition-colors duration-150 sm:px-5',
                isActive ? '' : 'hover:bg-pdd-teal-soft',
              ].join(' ')}
            >
              {isActive ? (
                slidePill ? (
                  <m.span layoutId="activeBatch" transition={SPRING} className={ACTIVE_TAB_PILL} />
                ) : (
                  <span aria-hidden="true" className={ACTIVE_TAB_PILL} />
                )
              ) : null}
              <span
                className={[
                  'pdd-mono relative z-10 block text-[11px] font-bold leading-snug sm:text-xs',
                  isActive ? 'text-pdd-on-orange' : 'text-pdd-muted',
                ].join(' ')}
              >
                {item.tab}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-6">
        {off ? panel : <AnimatePresence mode="wait" initial={false}>{panel}</AnimatePresence>}
      </div>
    </div>
  )
}

export default function Home() {
  const reduce = useReducedMotion()
  const [motionFailed, setMotionFailed] = useState(false)

  const loadFeatures = () =>
    loadMotionFeatures().catch((error) => {
      setMotionFailed(true)
      throw error
    })

  return (
    <>
      <Seo {...seo.home} />

      <LazyMotion features={loadFeatures}>
      <div
        className={`home-pdd relative min-h-screen overflow-x-hidden${
          motionFailed ? ' motion-off' : ''
        }`}
      >
        {/* 1. Hero */}
        <section className="pt-10 sm:pt-14 lg:pt-16" aria-labelledby="hero-title">
          <div className="container-content grid items-center gap-14 pb-16 sm:pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-24 xl:gap-14">
            <div className="max-w-2xl">
              <p className="pdd-mono inline-flex items-center gap-2 rounded-full border-2 border-pdd-line bg-pdd-card px-3.5 py-2 text-[10px] font-bold leading-none text-pdd-teal-text shadow-[2px_2px_0_var(--pdd-shadow)] sm:text-[11px]">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-pdd-teal" />
                PEARLAND, TX · STUDENT-LED · HCB 501(c)(3)
              </p>

              <h1
                id="hero-title"
                className="mt-6 font-display text-[2.5rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-pdd-ink sm:text-[3.25rem] lg:text-[3.5rem] xl:text-[3.9rem]"
              >
                Free laptops for Houston students, fixed up by three high schoolers.
              </h1>

              <p className="mt-6 max-w-xl text-[1.0625rem] leading-[1.7] text-pdd-muted sm:text-lg">
                We take retired laptops from local school districts, wipe every drive to NIST
                800-88, install fast Linux software, and get them to students who don't have a
                computer at home.
              </p>

              {/* Plain links, no entrance animation: visible on first paint. */}
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                <Link to="/request" className="pdd-btn pdd-btn-primary w-full sm:w-auto">
                  Request a laptop
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link to="/get-involved" className="pdd-btn w-full sm:w-auto">
                  Get involved / For districts
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <PhotoStack off={motionFailed} />
          </div>
        </section>

        {/* 2. Where things stand */}
        <section className="py-8 sm:py-12" aria-labelledby="stand-title">
          <div className="container-content">
            <Reveal>
              <h2
                id="stand-title"
                className="font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] text-pdd-ink sm:text-4xl lg:text-[2.75rem]"
              >
                Where things stand
              </h2>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="mt-8 grid gap-5 sm:grid-cols-3 sm:gap-6">
                {STATS.map((stat) => (
                  <m.div
                    key={stat.label}
                    whileHover={reduce ? undefined : { y: -4 }}
                    transition={SPRING}
                    className="rounded-2xl border-2 border-pdd-line bg-pdd-card p-6 shadow-[4px_4px_0_var(--pdd-shadow)] sm:p-7"
                  >
                    <p className="font-display text-5xl font-extrabold leading-none tracking-[-0.03em] text-pdd-ink sm:text-[3.5rem]">
                      {stat.value}
                    </p>
                    <p className="mt-4 text-[15px] font-medium leading-snug text-pdd-muted sm:text-base">
                      {stat.label}
                    </p>
                  </m.div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <BatchSwitcher off={motionFailed} />
            </Reveal>
          </div>
        </section>

        {/* 3. How a laptop gets to a student */}
        <section className="py-12 sm:py-16 lg:py-20" aria-labelledby="path-title">
          <div className="container-content">
            <Reveal>
              <h2
                id="path-title"
                className="max-w-2xl font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] text-pdd-ink sm:text-4xl lg:text-[2.75rem]"
              >
                How a laptop gets to a student
              </h2>
            </Reveal>

            <div className="mt-8 grid gap-5 sm:gap-6 md:grid-cols-3">
              {ROUTES.map((route, index) => {
                const Icon = route.Icon
                return (
                  <Reveal key={route.title} delay={index * 0.06} className="h-full">
                    <m.article
                      whileHover={reduce ? undefined : { y: -4 }}
                      transition={SPRING}
                      className="group flex h-full flex-col rounded-2xl border-2 border-pdd-line bg-pdd-card p-6 shadow-[4px_4px_0_var(--pdd-shadow)] sm:p-7"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="pdd-mono inline-flex rounded-full border-2 border-pdd-line bg-pdd-teal-soft px-3 py-1.5 text-[10px] font-bold leading-none text-pdd-teal-text sm:text-[10.5px]">
                          {route.badge}
                        </span>
                        <span
                          aria-hidden="true"
                          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-pdd-line bg-pdd-teal-soft text-pdd-teal-text"
                        >
                          <Icon size={19} strokeWidth={2.4} />
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-2xl font-extrabold leading-[1.08] tracking-[-0.03em] text-pdd-ink">
                        {route.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-pdd-muted">{route.body}</p>

                      {route.to ? (
                        <Link
                          to={route.to}
                          className="mt-auto inline-flex w-fit items-center gap-1.5 pt-6 text-[15px] font-semibold text-pdd-teal transition-colors duration-150 hover:text-pdd-teal-hover"
                        >
                          {route.cta}
                          <ArrowRight
                            size={17}
                            aria-hidden="true"
                            className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                          />
                        </Link>
                      ) : null}
                    </m.article>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* 4. Latest update and bench photo */}
        <section className="pb-20 pt-2 sm:pb-24 sm:pt-6" aria-labelledby="latest-title">
          <div className="container-content">
            <Reveal>
              <div className="overflow-hidden rounded-2xl border-2 border-pdd-line bg-pdd-card shadow-[4px_4px_0_var(--pdd-shadow)]">
                <div className="grid lg:grid-cols-2">
                  <div className="flex flex-col border-b-2 border-pdd-line lg:border-b-0 lg:border-r-2">
                    <div className="relative border-b-2 border-pdd-line">
                      <img
                        src="/news/klein-pickup-1.jpg"
                        alt="The team outside the Klein ISD warehouse with the new Chromebooks."
                        width="800"
                        height="533"
                        loading="lazy"
                        decoding="async"
                        className="aspect-[3/2] w-full object-cover"
                      />
                      <span className="pdd-mono absolute left-4 top-4 inline-flex -rotate-2 items-center rounded-full border-2 border-pdd-on-orange bg-pdd-orange px-3 py-1.5 text-[11px] font-bold leading-none text-pdd-on-orange shadow-[2px_2px_0_var(--pdd-on-orange)]">
                        Collected
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <p className="pdd-mono text-[11px] font-bold leading-none text-pdd-teal-text">
                        Latest update · December 20, 2026
                      </p>
                      <h2
                        id="latest-title"
                        className="mt-4 font-display text-2xl font-extrabold leading-[1.08] tracking-[-0.03em] text-pdd-ink sm:text-3xl"
                      >
                        Our Second Batch: Klein ISD
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-pdd-muted">
                        Our second batch is here: 100 Lenovo 500e Chromebooks from Klein ISD. With
                        the 100 Dells from Alvin ISD, we now work with two districts.
                      </p>
                      <Link
                        to="/newsletter/klein-isd-pickup"
                        className="group mt-auto inline-flex w-fit items-center gap-1.5 pt-6 text-[15px] font-semibold text-pdd-teal transition-colors duration-150 hover:text-pdd-teal-hover"
                      >
                        Read the update
                        <ArrowRight
                          size={17}
                          aria-hidden="true"
                          className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                        />
                      </Link>
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <div className="relative border-b-2 border-pdd-line">
                      <img
                        src="/photos/joshua-working-laptop.jpg"
                        alt="Joshua working on a Dell laptop at a table during a build session"
                        width="800"
                        height="533"
                        loading="lazy"
                        decoding="async"
                        className="aspect-[3/2] w-full object-cover"
                      />
                      <span className="pdd-mono absolute left-4 top-4 rounded-full border-2 border-[#0F172A] bg-white px-3 py-1.5 text-[11px] font-bold leading-none text-[#0F172A] shadow-[2px_2px_0_#0F172A]">
                        On the bench
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <p className="pdd-mono text-[11px] font-bold leading-none text-pdd-teal-text">
                        Bench notes
                      </p>
                      <h3 className="mt-4 font-display text-2xl font-extrabold leading-[1.08] tracking-[-0.03em] text-pdd-ink sm:text-3xl">
                        Checked at the bench before it goes out.
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-pdd-muted">
                        We test each laptop on the bench before it goes to a student. See where the
                        numbers come from, or help us with the next batch.
                      </p>
                      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
                        <Link
                          to="/numbers"
                          className="group inline-flex w-fit items-center gap-1.5 text-[15px] font-semibold text-pdd-teal transition-colors duration-150 hover:text-pdd-teal-hover"
                        >
                          See the numbers
                          <ArrowRight
                            size={17}
                            aria-hidden="true"
                            className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                          />
                        </Link>
                        <Link
                          to="/get-involved"
                          className="group inline-flex w-fit items-center gap-1.5 text-[15px] font-semibold text-pdd-teal transition-colors duration-150 hover:text-pdd-teal-hover"
                        >
                          Get involved
                          <ArrowRight
                            size={17}
                            aria-hidden="true"
                            className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
      </LazyMotion>
    </>
  )
}
