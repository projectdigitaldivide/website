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
    <header className="site-header sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md">
      <div className="container-page flex h-14 items-center justify-between gap-3 md:h-16">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex min-h-[44px] min-w-0 items-center gap-2.5 sm:gap-3"
        >
          <BrandMark className="h-7 w-8 sm:h-8 sm:w-9" />
          <span className="truncate font-display text-[15px] font-bold leading-none text-heading max-[359px]:text-sm sm:text-base">
            Project Digital Divide
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-sm transition-colors ${
                  active
                    ? 'font-semibold text-heading underline decoration-accent decoration-2 underline-offset-[6px]'
                    : 'font-medium text-ink hover:text-heading'
                }`}
              >
                {link.label}
              </Link>
            )
          })}

          <div className="flex items-center gap-3 pl-2">
            <ThemeToggle />
            <Link
              href="/action#request"
              aria-current={isActive('/action') ? 'page' : undefined}
              className={`inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-fg transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.985] ${
                isActive('/action') ? 'bg-accent-hover underline decoration-2 underline-offset-4' : ''
              }`}
            >
              Request a laptop
            </Link>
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-transparent text-heading transition-colors hover:border-line hover:bg-wash active:scale-[0.98]"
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
              {navLinks.map((link) => {
                const active = isActive(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center rounded-md px-3 text-sm transition-colors ${
                      active
                        ? 'font-semibold text-heading underline decoration-accent decoration-2 underline-offset-4'
                        : 'font-medium text-ink hover:bg-wash hover:text-heading'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
              <Link
                href="/action#donate"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-ink hover:bg-wash hover:text-heading"
              >
                Donate
              </Link>
              <Link
                href="/action#volunteer"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-ink hover:bg-wash hover:text-heading"
              >
                Volunteer
              </Link>
              <Link
                href="/action#request"
                aria-current={isActive('/action') ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
                className={`mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.985] ${
                  isActive('/action') ? 'bg-accent-hover underline decoration-2 underline-offset-4' : ''
                }`}
              >
                Request a laptop
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
