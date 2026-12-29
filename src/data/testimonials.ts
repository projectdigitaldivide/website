export interface Testimonial {
  quote: string
  name: string
  role: string
  about?: string
}

export const aboutTestimonials: Testimonial[] = [
  {
    quote:
      'Rather than waiting for opportunities to come to her, she actively creates them. Her efforts reflect a level of maturity and leadership that is uncommon for someone her age.',
    name: 'Heather Brown',
    role: 'Executive Director of Technology Services, Alvin ISD',
    about: 'Michelle Truong',
  },
]
