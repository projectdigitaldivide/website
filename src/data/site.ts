export const SITE_URL = 'https://www.projectdigitaldivide.org'

export const site = {
  name: 'Project Digital Divide',
  shortName: 'PDD',
  email: 'projectdigitaldivide.org@gmail.com',
  socials: {
    instagram: 'https://www.instagram.com/projectdigitaldivide/',
    github: 'https://github.com/projectdigitaldivide/website',
  },
} as const

export const SUBMIT_ENDPOINT = '/api/submit'

export const donate = {
  hcbUrl: 'https://hcb.hackclub.com/donations/start/project-digital-divide',
  hcbTransparencyUrl: 'https://hcb.hackclub.com/project-digital-divide',
  hcbHomeUrl: 'https://hackclub.com/hcb',
  wishlistUrl: 'https://www.amazon.com/hz/wishlist/ls/2BSB1I7207W2K?ref_=wl_share',
} as const

export const volunteerRoles = [
  { label: 'Hardware Bench', hint: 'Test laptops, swap parts, install software.' },
  { label: 'Workshops', hint: 'Mentor at Build It, Keep It sessions.' },
  { label: 'Outreach', hint: 'Talk to districts and schools.' },
  { label: 'Website', hint: 'Help with tracking tools and this site.' },
] as const
