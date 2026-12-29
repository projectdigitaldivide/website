export interface ValueTotal {
  id: 'used' | 'retail'
  name: string
  basis: string
  value: number
}

export interface InventoryCard {
  id: string
  name: string
  district: string
  count: number
  status: string
  specs: string[]
  used: { value: number }
  retail: { value: number }
  photo: string | null
  photoAlt: string | null
}

export interface BenchInfo {
  machine: string
  specs: string[]
  checks: string[]
  operatingSystems: string[]
  note: string
}

export interface ValueNote {
  title: string
  body: string
}

export interface Batch {
  district: string
  logo: string
  logoWidth: number
  logoHeight: number
  model: string
  detail: string
  status: string
  date: string
  photo: string
  photoAlt: string
}

export const inventoryUpdated = 'December 23, 2026'

export const inventoryTotals = {
  items: 400,
  laptops: 200,
  chargers: 200,
  districts: 2,
  usedValue: 9500,
  retailValue: 27000,
}

export const valueTotals: ValueTotal[] = [
  {
    id: 'used',
    name: 'Very used / district-surplus resale',
    basis: 'Realistic cash value',
    value: 9500,
  },
  {
    id: 'retail',
    name: 'Brand new / sealed retail replacement',
    basis: 'Retail replacement value',
    value: 27000,
  },
]

export const inventoryCards: InventoryCard[] = [
  {
    id: 'dell-3130',
    name: 'Dell Latitude 3130',
    district: 'Alvin ISD',
    count: 100,
    status: 'Collected',
    specs: ['Intel Pentium Silver', '4 GB RAM', '128 GB SSD'],
    used: { value: 4000 },
    retail: { value: 14000 },
    photo: '/photos/laptop-stacks.jpg',
    photoAlt: 'Stacks of Dell Latitude 3130 laptops on the floor with one open and booting',
  },
  {
    id: 'lenovo-500e',
    name: 'Lenovo 500e Gen 3 Chromebook',
    district: 'Klein ISD',
    count: 100,
    status: 'Collected',
    specs: ['ChromeOS', 'USB-C charging'],
    used: { value: 4500 },
    retail: { value: 10000 },
    photo: '/news/klein-pickup-3.jpg',
    photoAlt: 'Stacks of Lenovo 500e Gen 3 Chromebooks and chargers in the car trunk',
  },
  {
    id: 'chargers',
    name: 'USB-C chargers',
    district: 'Alvin ISD and Klein ISD',
    count: 200,
    status: 'Collected',
    specs: ['100 Dell 65W USB-C', '100 Lenovo 45W USB-C'],
    used: { value: 1000 },
    retail: { value: 3000 },
    photo: null,
    photoAlt: null,
  },
]

export const bench: BenchInfo = {
  machine: 'Dell Latitude 3130',
  specs: ['Intel Pentium Silver', '4 GB single-channel RAM', '128 GB SSD'],
  checks: ['Cold boot time', 'Memory with eight open browser tabs', 'Wi-Fi', 'Trackpad', 'Audio'],
  operatingSystems: ['Lubuntu', 'Linux Mint Xfce', 'ChromeOS Flex', 'Raspberry Pi Desktop'],
  note: 'About one in five machines needs a minor part swapped. The rest need software.',
}

export const basisNote =
  'Both totals are the low end of each estimate. The used figure is what the gear would realistically bring in cash. The retail figure is what it would cost to replace every item new and sealed. These are estimates, not appraisals.'

export const valueNotes: ValueNote[] = [
  {
    title: 'eBay fees and shipping eat the top end',
    body: 'Individual working 11.6-inch school laptops often list around $60–$90. Pre-owned and surplus units and parts lots sit lower. After shipping and fees, a 100-unit lot nets closer to the $40–$65 band.',
  },
  {
    title: 'Chargers have low standalone resale',
    body: 'Used OEM USB-C bricks usually move for $5–$8 each in bulk. Single eBay listings often ask about $9–$19 before fees and shipping.',
  },
  {
    title: 'Grant and in-kind value vs. cash',
    body: 'For grant or sponsor in-kind reporting, use the conservative used numbers. Overstating retail value on retired 4 GB education hardware usually gets flagged.',
  },
]

export const batches: Batch[] = [
  {
    district: 'Alvin ISD',
    logo: '/partners/alvin-isd.png',
    logoWidth: 256,
    logoHeight: 256,
    model: 'Dell Latitude 3130',
    detail: '100 laptops (4 GB RAM) and 100 Dell 65W USB-C chargers',
    status: 'Collected',
    date: '2026',
    photo: '/photos/alvin-pickup-hand-truck.jpg',
    photoAlt:
      'A hand truck loaded with stacks of Dell Latitude 3130 laptops in a home entryway while a team member carries one laptop to the open front door',
  },
  {
    district: 'Klein ISD',
    logo: '/partners/klein-isd.png',
    logoWidth: 240,
    logoHeight: 178,
    model: 'Lenovo 500e Gen 3 Chromebooks',
    detail: '100 Chromebooks and 100 Lenovo 45W USB-C chargers',
    status: 'Collected',
    date: 'December 2026',
    photo: '/news/klein-pickup-2.jpg',
    photoAlt: 'The Project Digital Divide team with the loaded car after the Klein ISD pickup',
  },
]

export const pilotStatus = {
  devicesDeployed: 0,
}

export const placementRoutes = [
  {
    id: 'build-it-keep-it',
    title: 'Build It, Keep It',
    detail:
      'Three-hour weekend workshops where students open the case, install the drive, and set up their own operating system with our help.',
  },
  {
    id: 'counselor-referrals',
    title: 'Counselor referrals',
    detail: 'School counselors match finished laptops with students who need one.',
  },
  {
    id: 'community-lending',
    title: 'Community lending',
    detail: 'Laptops rotate through a library or community center on two-week loans.',
  },
]
