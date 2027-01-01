export interface PhotoEntry {
  src: string
  alt: string
}

export const photos = {
  kleinWarehouse: {
    src: '/news/klein-pickup-1.jpg',
    alt: 'The team outside the Klein ISD warehouse with the new Chromebooks.',
  },
  kleinCar: {
    src: '/news/klein-pickup-2.jpg',
    alt: 'The Project Digital Divide team with the loaded car after the Klein ISD pickup',
  },
  kleinTrunk: {
    src: '/news/klein-pickup-3.jpg',
    alt: 'Stacks of Lenovo 500e Gen 3 Chromebooks and chargers in the car trunk',
  },
  alvinLoading: {
    src: '/photos/alvin-pickup-loading.jpg',
    alt: 'Three team members loading a box of Dell Latitude 3130 laptops into the back of a car',
  },
  alvinTrunk: {
    src: '/photos/alvin-pickup-trunk.jpg',
    alt: 'A box of Dell Latitude 3130 laptops in the back of a car',
  },
  alvinHandTruck: {
    src: '/photos/alvin-pickup-hand-truck.jpg',
    alt: 'A hand truck loaded with stacks of Dell Latitude 3130 laptops in a home entryway while a team member carries one laptop to the open front door',
  },
  laptopStacks: {
    src: '/photos/laptop-stacks.jpg',
    alt: 'Stacks of Dell Latitude 3130 laptops on the floor with one open and booting',
  },
  michelleLaptops: {
    src: '/photos/michelle-holding-laptops.jpg',
    alt: 'Michelle holding two cleaned Dell Latitude 3130 laptops, with more stacked on a table behind her',
  },
  michelleLaughing: {
    src: '/photos/michelle-laughing.jpg',
    alt: 'Michelle laughing beside an open laptop during a build session',
  },
  joshuaWorking: {
    src: '/photos/joshua-working-laptop.jpg',
    alt: 'Joshua working on a Dell laptop at a table during a build session',
  },
  josephStacks: {
    src: '/photos/joseph-with-stacks.jpg',
    alt: 'Joseph kneeling beside stacks of Dell Latitude 3130 laptops',
  },
  asleepOnLaptops: {
    src: '/photos/asleep-on-laptops.jpg',
    alt: 'A team member resting their head on a stack of laptops at the table',
  },
  christmasTreeFront: {
    src: '/photos/christmas-tree-team-front.jpg',
    alt: 'Joshua, Michelle, and Joseph in matching teal Project Digital Divide shirts posing in front of a Christmas tree',
  },
  christmasTreeBack: {
    src: '/photos/christmas-tree-team-back.jpg',
    alt: 'Three team members showing the Project Digital Divide shirts on their backs in front of a Christmas tree',
  },
  josephTableLaptop: {
    src: '/photos/joseph-at-table-laptop.jpg',
    alt: 'Joseph working on a laptop at the table',
  },
  joshuaCouchLaptops: {
    src: '/photos/joshua-couch-laptops.jpg',
    alt: 'Joshua working on two laptops on the couch',
  },
  michelleThreeLaptops: {
    src: '/photos/michelle-three-laptops.jpg',
    alt: 'Michelle working at a table with three open laptops',
  },
  benchJoshua: {
    src: '/bench-joshua.jpg',
    alt: 'Joshua testing laptops at the bench.',
  },
} satisfies Record<string, PhotoEntry>
