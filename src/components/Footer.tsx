import Link from 'next/link'
import { Github, Instagram, Mail } from 'lucide-react'
import BrandMark from './BrandMark'
import { donate, site } from '@/data/site'

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Our Work' },
  { href: '/work#workshop', label: 'Arduino Workshop' },
  { href: '/updates', label: 'Updates' },
  { href: '/about', label: 'About' },
  { href: '/action#request', label: 'Request a laptop' },
  { href: '/action#donate', label: 'Donate' },
  { href: '/action#volunteer', label: 'Volunteer' },
]

export default function Footer() {
  return (
    <footer className="site-footer border-t-2 border-line bg-band text-band-text">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_auto] lg:items-start">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex min-h-[44px] items-center gap-3">
              <BrandMark className="h-10 w-10" />
              <span className="font-display text-lg font-extrabold text-band-text">
                Project Digital Divide
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-band-muted">
              Student-led in Pearland, Texas. Retired school laptops, cleaned up for students across
              Greater Houston at no cost to families.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-band-muted">
              Fiscally sponsored by{' '}
              <a
                href={donate.hcbHomeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-band-text underline decoration-[#46C0A9] decoration-2 underline-offset-4 transition-colors hover:decoration-white"
              >
                HCB
              </a>
              .
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center font-medium text-band-muted underline-offset-4 transition-colors hover:text-band-text hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${site.email}`}
              aria-label="Email Project Digital Divide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border-2 border-white/25 text-band-muted transition-colors hover:border-[#46C0A9] hover:bg-white/10 hover:text-band-text"
            >
              <Mail size={18} aria-hidden="true" />
            </a>
            <a
              href={site.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Project Digital Divide on Instagram"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border-2 border-white/25 text-band-muted transition-colors hover:border-[#46C0A9] hover:bg-white/10 hover:text-band-text"
            >
              <Instagram size={18} aria-hidden="true" />
            </a>
            <a
              href={site.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Project Digital Divide on GitHub"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border-2 border-white/25 text-band-muted transition-colors hover:border-[#46C0A9] hover:bg-white/10 hover:text-band-text"
            >
              <Github size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 font-mono text-xs text-band-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Project Digital Divide</p>
          <p>Pearland, Texas &middot; Houston area</p>
        </div>
      </div>
    </footer>
  )
}
