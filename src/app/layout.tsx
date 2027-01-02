import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Providers from '@/components/Providers'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { SITE_URL, site } from '@/data/site'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  colorScheme: 'light dark',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Project Digital Divide | Student-Run Laptop Program in Pearland, TX',
    template: '%s | Project Digital Divide',
  },
  description:
    'Project Digital Divide is a student-run laptop program in Pearland, Texas. We pick up retired laptops from school districts and get them ready for Houston students at no cost to families.',
  keywords: [
    'Houston laptop donation',
    'digital divide Houston',
    'Project Digital Divide',
    'PDD',
    'Pearland TX',
    'computer donation Houston',
    'laptop setup',
    'student project',
    'tech education',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: site.name,
    title: 'Project Digital Divide | Student-Run Laptop Program in Pearland, TX',
    description:
      'Project Digital Divide is a student-run laptop program in Pearland, Texas. We pick up retired laptops from school districts and get them ready for Houston students at no cost to families.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Project Digital Divide | Student-Run Laptop Program in Pearland, TX',
    description:
      'Project Digital Divide is a student-run laptop program in Pearland, Texas. We pick up retired laptops from school districts and get them ready for Houston students at no cost to families.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'ZDrUqx8Kipn9681MdjJ3uJdtLb3b0_D0gQ2nisOha9o',
  },
  other: {
    'geo.region': 'US-TX',
    'geo.placename': 'Pearland, Texas',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: 'Project Digital Divide',
  alternateName: 'PDD',
  url: SITE_URL,
  logo: `${SITE_URL}/brand-light.webp`,
  description:
    'Project Digital Divide is a student-run laptop program in Pearland, Texas. We pick up retired laptops from school districts and get them ready for Houston students at no cost to families.',
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Pearland',
    addressRegion: 'TX',
    addressCountry: 'US',
  },
  areaServed: [
    { '@type': 'City', name: 'Pearland' },
    { '@type': 'City', name: 'Houston' },
    { '@type': 'City', name: 'Alvin' },
    { '@type': 'City', name: 'Friendswood' },
    { '@type': 'City', name: 'Pasadena' },
    { '@type': 'City', name: 'League City' },
    { '@type': 'City', name: 'Clear Lake' },
    { '@type': 'State', name: 'Texas' },
  ],
  sameAs: [site.socials.github],
}

const themeScript = `(function(){try{var t=localStorage.getItem('pdd:theme');var d=t==='dark';var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=d?'#0D1117':'#FFFFFF';}catch(e){}})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="icon" type="image/webp" href="/favicon.webp" sizes="48x48" />
        <link rel="icon" type="image/png" href="/favicon.png" sizes="48x48" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-canvas text-ink font-sans">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-md focus:border focus:border-transparent focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-fg"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
