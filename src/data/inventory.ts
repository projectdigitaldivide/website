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
    photo: '/photos/michelle-holding-laptops.jpg',
    photoAlt: 'Michelle holding two cleaned Dell Latitude 3130 laptops, with more stacked on a table behind her',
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
  specs: ['Intel Pentium Silver', '4 GB RAM', '128 GB SSD'],
  checks: [
    'Starts up quickly',
    'Handles eight browser tabs smoothly',
    'Wi-Fi connects reliably',
    'Keyboard and trackpad',
    'Speakers and headphone jack',
  ],
  operatingSystems: ['Lubuntu', 'Linux Mint Xfce', 'ChromeOS Flex', 'Raspberry Pi Desktop'],
  note: 'About one in five needs a small part swapped. The rest just need a clean OS.',
}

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
    photo: '/photos/alvin-pickup-loading.jpg',
    photoAlt:
      'Three team members loading a box of Dell Latitude 3130 laptops into the back of a car',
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
