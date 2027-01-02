'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import BrandMark from './BrandMark'
import ThemeToggle from './ThemeToggle'
import { SPRING_TACTILE } from './MotionPrimitives'

const navLinks = [
  { href: '/work', label: 'Our work' },
  { href: '/updates', label: 'Updates' },
  { href: '/about', label: 'About' },
  { href: '/action', label: 'Get involved' },
]

export default function Navbar() {
  const pathname = usePathname()
  const prefersReduced = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  function isActive(href: string) {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="site-header sticky top-0 z-40 border-b border-line/80 bg-canvas/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="container-page flex h-14 items-center justify-between gap-3 md:h-16">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex min-h-[44px] min-w-0 items-center gap-2 sm:gap-3"
        >
          <BrandMark className="h-6 w-auto sm:h-8" />
          <span className="truncate font-display text-[14px] font-semibold leading-none tracking-[-0.02em] text-heading max-[359px]:text-[13.5px] sm:text-[16px]">
            Project Digital Divide
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center text-[15px] transition-colors ${
                  active
                    ? 'font-semibold text-heading underline decoration-seafoam decoration-2 underline-offset-[6px]'
                    : 'font-medium text-ink hover:text-heading'
                }`}
              >
                {link.label}
              </Link>
            )
          })}

          <div className="pl-1">
            <ThemeToggle />
          </div>
        </nav>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-transparent text-heading transition-[background-color,border-color,transform] duration-150 hover:border-line hover:bg-wash active:scale-[0.95]"
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={prefersReduced ? { duration: 0.12 } : SPRING_TACTILE}
            className="overflow-hidden border-t border-line bg-canvas lg:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-3">
              {navLinks.slice(0, 3).map((link) => {
                const active = isActive(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center rounded-lg px-3 text-[15px] transition-colors ${
                      active
                        ? 'font-semibold text-heading underline decoration-seafoam decoration-2 underline-offset-4'
                        : 'font-medium text-ink hover:bg-wash hover:text-heading'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
              <div className="my-1.5 border-t border-line-soft" />
              <Link
                href="/action#request"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-semibold text-heading hover:bg-wash"
              >
                Request a laptop
              </Link>
              <Link
                href="/action#donate"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-ink hover:bg-wash hover:text-heading"
              >
                Donate
              </Link>
              <Link
                href="/action#volunteer"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-ink hover:bg-wash hover:text-heading"
              >
                Volunteer
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
