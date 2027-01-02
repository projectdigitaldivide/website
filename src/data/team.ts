export interface TeamMember {
  name: string
  active: boolean
  focus: string
  photo: string | null
  babyPhoto?: string
  bio: string
}

export const team: TeamMember[] = [
  {
    name: 'Michelle Truong',
    active: true,
    focus: 'Narrative & Workshops',
    photo: '/team/michelle.jpg',
    babyPhoto: '/team/babymichelle.jpg',
    bio: 'Michelle opened the district conversation that secured our first 100 laptops. She sent the first inquiry to Alvin ISD, stayed on it through four months of reviews until the board approved the transfer, and now writes grant narratives, runs social media, and designs the student build workshops.',
  },
  {
    name: 'Joseph Hu',
    active: true,
    focus: 'Operations & Web',
    photo: '/team/joseph.jpg',
    babyPhoto: '/team/babyjoseph.jpg',
    bio: 'Joseph manages project operations, milestone tracking, and our website. He handles volunteer onboarding, runs the outreach pipeline to find district technology contacts, and keeps follow-up threads moving. He also drafts grant applications and fixes things whenever the site breaks.',
  },
  {
    name: 'Joshua de Leon',
    active: true,
    focus: 'Hardware & Systems',
    photo: '/team/josh.jpg',
    babyPhoto: '/team/babyjoshua.jpg',
    bio: 'Joshua runs the hardware bench. He handles intake, checks batteries and charging ports, swaps broken parts, and runs OS benchmarks on our Dell Latitude 3130s to see what runs fastest for daily schoolwork. He also manages spare parts storage, hardware pickups, and final quality checks before laptops go out to students.',
  },
  {
    name: 'Sahil Mohammed',
    active: false,
    focus: 'Software Tooling and Systems',
    photo: null,
    bio: 'Sahil builds the internal software we run on: intake tracking, asset states, and deployment logs. A spreadsheet works for the first batch, and these tools turn our logs into a clean record other student teams can follow.',
  },
  {
    name: 'Kaleb Wu',
    active: false,
    focus: 'Software Tooling and Testing',
    photo: null,
    bio: 'Kaleb works with Sahil on building and testing our internal tracking software. He focuses on hardware checks and logging tools that follow each laptop from pickup to a student’s desk, keeping our bench data and part counts accurate.',
  },
]
