export interface OptimizedImage {
  src: string
  srcSet?: string
  width: number
  height: number
}

const contentImages = new Map<string, OptimizedImage>([
  [
    '/photos/alvin-pickup-hand-truck.jpg',
    {
      src: '/optimized/photos/alvin-pickup-hand-truck-1200.webp',
      srcSet:
        '/optimized/photos/alvin-pickup-hand-truck-640.webp 640w, /optimized/photos/alvin-pickup-hand-truck-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/photos/alvin-pickup-loading.jpg',
    {
      src: '/optimized/photos/alvin-pickup-loading-1200.webp',
      srcSet:
        '/optimized/photos/alvin-pickup-loading-640.webp 640w, /optimized/photos/alvin-pickup-loading-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/photos/alvin-pickup-trunk.jpg',
    {
      src: '/optimized/photos/alvin-pickup-trunk-1200.webp',
      srcSet:
        '/optimized/photos/alvin-pickup-trunk-640.webp 640w, /optimized/photos/alvin-pickup-trunk-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/photos/asleep-on-laptops.jpg',
    {
      src: '/optimized/photos/asleep-on-laptops-1200.webp',
      srcSet:
        '/optimized/photos/asleep-on-laptops-640.webp 640w, /optimized/photos/asleep-on-laptops-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/photos/christmas-tree-team-front.jpg',
    {
      src: '/optimized/photos/christmas-tree-team-front-1200.webp',
      srcSet:
        '/optimized/photos/christmas-tree-team-front-640.webp 640w, /optimized/photos/christmas-tree-team-front-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/photos/christmas-tree-team-back.jpg',
    {
      src: '/optimized/photos/christmas-tree-team-back-1200.webp',
      srcSet:
        '/optimized/photos/christmas-tree-team-back-640.webp 640w, /optimized/photos/christmas-tree-team-back-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/photos/joseph-at-table-laptop.jpg',
    {
      src: '/optimized/photos/joseph-at-table-laptop-1200.webp',
      srcSet:
        '/optimized/photos/joseph-at-table-laptop-640.webp 640w, /optimized/photos/joseph-at-table-laptop-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/photos/joshua-couch-laptops.jpg',
    {
      src: '/optimized/photos/joshua-couch-laptops-1200.webp',
      srcSet:
        '/optimized/photos/joshua-couch-laptops-640.webp 640w, /optimized/photos/joshua-couch-laptops-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/photos/michelle-three-laptops.jpg',
    {
      src: '/optimized/photos/michelle-three-laptops-1200.webp',
      srcSet:
        '/optimized/photos/michelle-three-laptops-640.webp 640w, /optimized/photos/michelle-three-laptops-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/photos/joseph-with-stacks.jpg',
    {
      src: '/optimized/photos/joseph-with-stacks-1200.webp',
      srcSet:
        '/optimized/photos/joseph-with-stacks-640.webp 640w, /optimized/photos/joseph-with-stacks-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/photos/joshua-coffee-break.jpg',
    {
      src: '/optimized/photos/joshua-coffee-break-1200.webp',
      srcSet:
        '/optimized/photos/joshua-coffee-break-640.webp 640w, /optimized/photos/joshua-coffee-break-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/photos/joshua-working-laptop.jpg',
    {
      src: '/optimized/photos/joshua-working-laptop-1200.webp',
      srcSet:
        '/optimized/photos/joshua-working-laptop-640.webp 640w, /optimized/photos/joshua-working-laptop-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/photos/laptop-stacks.jpg',
    {
      src: '/optimized/photos/laptop-stacks-1200.webp',
      srcSet:
        '/optimized/photos/laptop-stacks-640.webp 640w, /optimized/photos/laptop-stacks-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/photos/michelle-holding-laptops.jpg',
    {
      src: '/optimized/photos/michelle-holding-laptops-1200.webp',
      srcSet:
        '/optimized/photos/michelle-holding-laptops-640.webp 640w, /optimized/photos/michelle-holding-laptops-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/photos/michelle-laughing.jpg',
    {
      src: '/optimized/photos/michelle-laughing-1200.webp',
      srcSet:
        '/optimized/photos/michelle-laughing-640.webp 640w, /optimized/photos/michelle-laughing-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/news/klein-pickup-1.jpg',
    {
      src: '/optimized/news/klein-pickup-1-1200.webp',
      srcSet:
        '/optimized/news/klein-pickup-1-640.webp 640w, /optimized/news/klein-pickup-1-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/news/klein-pickup-2.jpg',
    {
      src: '/optimized/news/klein-pickup-2-1200.webp',
      srcSet:
        '/optimized/news/klein-pickup-2-640.webp 640w, /optimized/news/klein-pickup-2-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  [
    '/news/klein-pickup-3.jpg',
    {
      src: '/optimized/news/klein-pickup-3-1200.webp',
      srcSet:
        '/optimized/news/klein-pickup-3-640.webp 640w, /optimized/news/klein-pickup-3-1200.webp 1200w',
      width: 1200,
      height: 798,
    },
  ],
  [
    '/bench-joshua.jpg',
    {
      src: '/optimized/bench-joshua-1200.webp',
      srcSet: '/optimized/bench-joshua-640.webp 640w, /optimized/bench-joshua-1200.webp 1200w',
      width: 1200,
      height: 800,
    },
  ],
  ['/team/michelle.jpg', { src: '/optimized/team/michelle-640.webp', width: 640, height: 640 }],
  ['/team/joseph.jpg', { src: '/optimized/team/joseph-640.webp', width: 640, height: 640 }],
  ['/team/josh.jpg', { src: '/optimized/team/josh-640.webp', width: 640, height: 640 }],
  ['/team/babymichelle.jpg', { src: '/optimized/team/babymichelle-640.webp', width: 640, height: 602 }],
  ['/team/babyjoseph.jpg', { src: '/optimized/team/babyjoseph-640.webp', width: 640, height: 640 }],
  ['/team/babyjoshua.jpg', { src: '/optimized/team/babyjoshua-640.webp', width: 640, height: 640 }],
  ['/team/evelyn.jpg', { src: '/optimized/team/evelyn-640.webp', width: 640, height: 640 }],
  ['/team/rico.webp', { src: '/team/rico.webp', width: 504, height: 504 }],
])

export function getOptimizedImage(src: string): OptimizedImage {
  return contentImages.get(src) ?? { src, width: 1200, height: 800 }
}
