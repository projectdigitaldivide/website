export interface Contributor {
  name: string
  role: string
  contribution: string
  photo: string | null
  link: string | null
}

export interface Partner {
  name: string
  short: string
  logo: string
  logoWidth: number
  logoHeight: number
  status: string
  note: string
}

export interface Sponsor {
  name: string
  note: string
  tier: 'Supporter' | 'Partner' | 'Sponsor'
}

export const contributors: Contributor[] = [
  {
    name: 'Evelyn Kamal',
    role: 'Klein ISD Outreach Lead',
    contribution:
      'Helped arrange the donation of 100 Lenovo 500e Gen 3 Chromebooks from Klein ISD and helped coordinate the pickup.',
    photo: '/team/evelyn.jpg',
    link: null,
  },
  {
    name: 'Rico de Leon',
    role: 'Parent volunteer',
    contribution:
      "Joshua's dad. He hosts our meetings and manages Point of Care at Texas Children's Hospital.",
    photo: '/team/rico.webp',
    link: null,
  },
]

export const partners: Partner[] = [
  {
    name: 'Alvin ISD',
    short: 'AISD',
    logo: '/partners/alvin-isd.png',
    logoWidth: 256,
    logoHeight: 256,
    status: 'Collected',
    note: 'Collected 100 Dell Latitude 3130 laptops and 100 Dell 65W USB-C chargers in 2026, our first big batch.',
  },
  {
    name: 'Klein ISD',
    short: 'KISD',
    logo: '/partners/klein-isd.png',
    logoWidth: 240,
    logoHeight: 178,
    status: 'Collected',
    note: 'Collected 100 Lenovo 500e Gen 3 Chromebooks and 100 Lenovo 45W USB-C chargers in December 2026, our second batch.',
  },
]

export const sponsors: Sponsor[] = []
