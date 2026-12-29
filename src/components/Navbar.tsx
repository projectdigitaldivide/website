'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import BrandMark from './BrandMark'
import ThemeToggle from './ThemeToggle'
import { SPRING_TACTILE } from './MotionPrimitives'

const navLinks = [
  { href: '/work', label: 'Our Work' },
  { href: '/updates', label: 'Updates' },
  { href: '/about', label: 'About' },
]

export default function Navbar() {
  const pathname = usePathname()
  const prefersReduced = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  function isActive(href: string) {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="site-header sticky top-0 z-40 border-b-2 border-line bg-canvas/95 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-3 md:h-[72px]">
        <Link href="/" className="flex min-h-[44px] min-w-0 items-center gap-2.5 sm:gap-3">
          <BrandMark className="h-8 w-9 sm:h-9 sm:w-10" />
          <span className="truncate font-display text-[15px] font-extrabold leading-none text-heading max-[359px]:text-sm sm:text-[17px]">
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
                className={`inline-flex min-h-[44px] items-center text-[15px] transition-colors ${
                  active
                    ? 'font-bold text-heading underline decoration-[#46C0A9] decoration-[3px] underline-offset-[8px]'
                    : 'font-semibold text-ink hover:text-heading'
                }`}
              >
                {link.label}
              </Link>
            )
          })}

          <div className="flex items-center gap-2.5 pl-2">
            <ThemeToggle />
            <Link href="/action#request" className="btn-primary px-4 py-2 text-sm">
              Request a laptop
            </Link>
          </div>
        </nav>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border-2 border-transparent text-heading transition-colors hover:border-line hover:bg-wash active:scale-[0.98]"
          >
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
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
            className="overflow-hidden border-t-2 border-line bg-canvas lg:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-4">
              {navLinks.map((link) => {
                const active = isActive(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center rounded-lg px-3 text-base transition-colors ${
                      active
                        ? 'font-bold text-heading underline decoration-[#46C0A9] decoration-[3px] underline-offset-4'
                        : 'font-semibold text-ink hover:bg-wash hover:text-heading'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
              <Link
                href="/action#donate"
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-semibold text-ink hover:bg-wash hover:text-heading"
              >
                Donate &amp; Volunteer
              </Link>
              <Link href="/action#request" className="btn-primary mt-3 w-full">
                Request a laptop
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
