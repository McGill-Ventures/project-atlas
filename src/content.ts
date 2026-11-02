// Every editable word, logo and photo on the site lives here.
// "[...]" marks placeholder copy waiting on real content.

export const LINKS = {
  ventures: "https://www.mcgillvc.ca",
  donate: "https://wygo.world/projectatlas?donation_form=open",
  email: "projectatlas.mvc@gmail.com",
  interest: "mailto:projectatlas.mvc@gmail.com?subject=Atlas%20Season%202%20-%20I%20want%20in",
  sponsor: "mailto:projectatlas.mvc@gmail.com?subject=Sponsoring%20Project%20Atlas",
  instagram: "https://www.instagram.com/projectatlasmvc/",
  linkedin: "https://www.linkedin.com/company/projectatlasmvc/",
  x: "https://x.com/projectatlasmvc",
};

export const NAV = [
  { label: "Why Atlas", href: "/#why" },
  { label: "Season 1", href: "/#season-1" },
  { label: "Stories", href: "/stories" },
  { label: "San Francisco", href: "/#san-francisco" },
  { label: "Partners", href: "/#partners" },
];

// The route map. Every season starts in Montréal. Coordinates are [longitude, latitude].
export const HOME = { city: "Montréal", note: "Every season starts in Montréal" };

export type Season = {
  season: string;
  city: string;
  /** What the split-flap board spells out. */
  board: string;
  status: "Landed" | "Boarding";
  route: "rail" | "flight";
  when: string;
  ride: string;
  cohort: string;
};

// The departures board under the map. Every season leaves from Montréal.
export const SEASONS: Season[] = [
  {
    season: "Season 1",
    city: "Toronto",
    board: "TORONTO",
    status: "Landed",
    route: "rail",
    when: "May 24 to 30, 2026",
    ride: "Train",
    cohort: "20 builders",
  },
  {
    season: "Season 2",
    city: "San Francisco",
    board: "SAN FRANCISCO",
    status: "Boarding",
    route: "flight",
    when: "[Spring 2027]",
    ride: "Flight",
    cohort: "15 founders",
  },
];

// The hero reel's other cities, on the map. Distances are great-circle kilometres from Montréal.
export const MAP_CITIES = {
  newYork: { city: "New York", km: 530 },
  // Off the map's edges, toward the Pacific and the Atlantic.
  west: [
    { city: "Tokyo", km: 10390 },
    { city: "Seoul", km: 10550 },
    { city: "Shanghai", km: 11350 },
    { city: "Singapore", km: 14800 },
  ],
  east: [
    { city: "London", km: 5220 },
    { city: "Berlin", km: 6000 },
  ],
};

// The hero reel: top tech cities, spun in sync with the headline, landing on San Francisco.
// City photos are from Unsplash (credits in the README). The last entry is where the reel lands.
export const HERO_CITIES = [
  { city: "Toronto", photo: "/photos/toronto.jpg", position: "50% 35%" },
  { city: "New York", photo: "/photos/cities/new-york.jpg", position: "50% 35%" },
  { city: "London", photo: "/photos/cities/london.jpg", position: "50% 45%" },
  { city: "Berlin", photo: "/photos/cities/berlin.jpg", position: "50% 40%" },
  { city: "Tokyo", photo: "/photos/cities/tokyo.jpg", position: "60% 45%" },
  { city: "Seoul", photo: "/photos/cities/seoul.jpg", position: "50% 45%" },
  { city: "Singapore", photo: "/photos/cities/singapore.jpg", position: "50% 60%" },
  { city: "Shanghai", photo: "/photos/cities/shanghai.jpg", position: "50% 60%" },
  { city: "San Francisco", photo: "/photos/golden-gate.jpg", position: "37% 70%" },
];

export const PILLARS = [
  {
    photo: "/photos/cohort-nationgraph.jpg",
    title: "A cohort, not a crowd",
    body: "Fifteen founders, picked for what they are already building. Small enough that everyone knows everyone by day two.",
  },
  {
    photo: "/photos/lounge.jpg",
    title: "A hacker house",
    body: "We rent a house and live in it together. Shipping at 2am, demos over breakfast, the kind of room where ideas compound.",
  },
  {
    photo: "/photos/fireside.jpg",
    title: "Rooms you can't buy into",
    body: "Closed-door firesides, firm visits and partner dinners, set up around three outcomes: getting hired, getting funded, finding partners.",
  },
  {
    photo: "/photos/team-dinner.jpg",
    title: "A fund behind it",
    body: "Sponsors and donors cover the trip, so cost is never the reason a great founder stays home.",
  },
] as const;

export const WHY_SF = {
  title: "Why San Francisco",
  lede: "Season 1 showed Toronto what Montréal builds. Season 2 goes where the stakes, the capital and the competition are highest.",
  reasons: [
    {
      title: "The densest room in tech",
      body: "More founders, investors and operators per block than anywhere else. One coffee can change a company.",
    },
    {
      title: "Where the frontier is built",
      body: "The AI labs and startups setting the pace are a short walk apart. We want our founders in those rooms, not reading about them.",
    },
    {
      title: "Hackathon season",
      body: "We time the trip around a major SF hackathon, so the cohort ships something in the city, not just listens.",
    },
    {
      title: "Bring Montréal with us",
      body: "Every visit shows the Valley what Montréal builds, and brings that network home for the next cohort.",
    },
  ],
};

export const SEASON_2 = {
  when: "[Spring 2027, dates announced soon]. [Timed around a major SF hackathon, TBC].",
  fit: [
    "You study in Canada, at McGill or anywhere else.",
    "You are building a company, not planning one.",
    "You are at pre-seed or seed, or about to be.",
    "You ship fast and can show us what you shipped.",
    "You want to give back to the next cohort.",
  ],
  // Soft breakdown only. Leadership asked for no line-item financials.
  support: [
    { label: "The house", body: "A shared home for the whole cohort for the week." },
    { label: "Getting there", body: "Flights and ground travel, so distance is not a filter." },
    { label: "The programme", body: "Firesides, firm visits, dinners and the hackathon itself." },
  ],
};

export const SEASON_1 = {
  city: "Toronto",
  date: "May 2026",
  blurb:
    "Twenty Canadian builders, most of them from McGill, took the train to Toronto Tech Week. Seven days of private sessions, office visits and late dinners, and a group chat that is still going.",
  stats: [
    { value: "20", label: "builders" },
    { value: "7", label: "days" },
    { value: "10+", label: "partner firms" },
  ],
  photos: [
    { src: "/photos/cohort-osler.jpg", alt: "The Season 1 cohort at Osler", wide: true },
    { src: "/photos/general-magic-sign.jpg", alt: "General Magic pop-up during Toronto Tech Week" },
    { src: "/photos/what-vcs-want.jpg", alt: "A 'What VCs actually want' session" },
    { src: "/photos/nationgraph-crowd.jpg", alt: "Cohort visit at NationGraph" },
    { src: "/photos/crew-stairs.jpg", alt: "Cohort members on the steps outside" },
    { src: "/photos/team-dinner.jpg", alt: "Cohort dinner", wide: true },
    { src: "/photos/conversation.jpg", alt: "Founders in conversation" },
    { src: "/photos/kensington.jpg", alt: "Walking through Kensington Market", wide: true },
    { src: "/photos/mingle.jpg", alt: "Breakfast session with investors" },
  ],
};

// Each gift amount tied to what it pays for. Amounts are placeholders until finance confirms them.
export const GIFTS = [
  { amount: "[$50]", impact: "A founder's meals for a day in the city" },
  { amount: "[$250]", impact: "A founder's night in the hacker house", featured: true },
  { amount: "[$1,000]", impact: "A founder's flight from Montréal to San Francisco" },
];

// Each tier includes everything in the one before it.
export const SPONSOR_TIERS = [
  {
    name: "Community partner",
    perks: ["Logo on the Atlas site and recap", "Invite to the Season 2 demo night"],
  },
  {
    name: "Season partner",
    perks: ["Host a firm visit or fireside in SF", "First look at the cohort and their companies"],
  },
  {
    name: "Title partner",
    note: "One per season",
    perks: ["\"Atlas Season 2, presented by\" naming", "A dinner with the full cohort at the house"],
    featured: true,
  },
];

// Shown beside the ask. Confirm both before launch.
export const TRUST = [
  "Every dollar goes to the cohort: the house, the flights, the programme.",
  "Run by McGill Ventures, a student organization at McGill University.",
  "Every donor is thanked by name on this site, unless you'd rather stay anonymous.",
  "[Tax receipts available: confirm with finance]",
];

// Where alumni went next. Fill in the bracketed numbers before launch.
export const OUTCOMES = [
  { value: "Top 2", label: "at [hackathon name], the largest collegiate hackathon in the world" },
  { value: "[5+]", label: "alumni now building and raising for their own startups" },
  { value: "[N]", label: "[internships, offers or partnerships from Season 1 firms]" },
];

export const QUOTE = {
  text: "[One sentence from a Season 1 alum on what the week changed for them.]",
  name: "[Name]",
  outcome: "[Season 1, now founder of company, raising pre-seed]",
};

export type Story = {
  slug: string;
  name: string;
  headline: string;
  status: string;
  body: string;
  photo?: string;
  featured?: boolean;
};

export const STORIES: Story[] = [
  {
    slug: "thai-frank-hackathon",
    name: "Thai & Frank",
    headline: "Top 2 at the largest collegiate hackathon in the world",
    status: "[Hackathon name, year]",
    body: "[Two Atlas alumni, one weekend, [N] teams. What they built, what they learned, and what Atlas had to do with it.]",
    photo: "/photos/crew-stairs.jpg",
    featured: true,
  },
  {
    slug: "frank",
    name: "Frank",
    headline: "[Company name]",
    status: "Raising",
    body: "[One line on what the company does and the stage it is at.]",
  },
  {
    slug: "jeboy",
    name: "Jeboy",
    headline: "[Company name]",
    status: "Raising",
    body: "[One line on what the company does and the stage it is at.]",
  },
  {
    slug: "hoang",
    name: "Hoang",
    headline: "[Company name]",
    status: "Raising",
    body: "[One line on what the company does and the stage it is at.]",
  },
  {
    slug: "karim",
    name: "Karim",
    headline: "[Company name]",
    status: "Raising",
    body: "[One line on what the company does and the stage it is at.]",
  },
  {
    slug: "mohammed",
    name: "Mohammed",
    headline: "[Company name]",
    status: "Raising",
    body: "[One line on what the company does and the stage it is at.]",
  },
];

export const SPONSORS = [
  { name: "BDO", logo: "/logos/sponsors/bdo.png", href: "https://www.bdo.ca/" },
  { name: "FoodHero", logo: "/logos/sponsors/foodhero.png", href: "https://www.foodhero.com/" },
  { name: "Good Future", logo: "/logos/sponsors/goodfuture.png", href: "https://www.goodfuture.com/" },
  { name: "Osler", logo: "/logos/sponsors/osler.png", href: "https://www.osler.com/en/" },
  { name: "Planned", logo: "/logos/sponsors/planned.png", href: "https://planned.com/" },
  { name: "Triptyq", logo: "/logos/sponsors/triptyq.png", href: "https://triptyq.vc/" },
  { name: "Mondou", logo: "/logos/sponsors/mondou.png", href: "https://www.mondou.com/en-CA/home" },
  { name: "ORT", logo: "/logos/sponsors/ort.png", href: "https://www.ort.org/" },
];

// Taken from the current project-atlas.ca partner wall. Confirm before launch.
export const FIRMS = [
  { name: "NationGraph", logo: "/logos/firms/nationgraph.png" },
  { name: "Google", logo: "/logos/firms/google.png", mono: true },
  { name: "Amazon", logo: "/logos/firms/amazon.png" },
  { name: "Perplexity", logo: "/logos/firms/perplexity.png" },
  { name: "Amplitude", logo: "/logos/firms/amplitude.png" },
  { name: "Inovia Capital", logo: "/logos/firms/inovia.png" },
  { name: "Brightspark", logo: "/logos/firms/brightspark.png" },
  { name: "Boreal Ventures", logo: "/logos/firms/boreal.png" },
  { name: "Luge Capital", logo: "/logos/firms/luge.png" },
  { name: "Garage Capital", logo: "/logos/firms/garage_capital.png" },
  { name: "White Star Capital", logo: "/logos/firms/white_star.png" },
  { name: "Dorm Room Fund", logo: "/logos/firms/dorm_room.png" },
  { name: "Investissement Québec", logo: "/logos/firms/investissement_quebec.png" },
  { name: "National Bank", logo: "/logos/firms/national_bank.png" },
  { name: "RBC", logo: "/logos/firms/rbc.png" },
  { name: "Intact", logo: "/logos/firms/intact.png" },
  { name: "McKinsey & Company", logo: "/logos/firms/mckinsey.png" },
];
