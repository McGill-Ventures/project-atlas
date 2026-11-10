export const LINKS = {
  donate: "https://wygo.world/projectatlas?donation_form=open",
  email: "projectatlas.mvc@gmail.com",
  linkedin: "https://www.linkedin.com/company/projectatlasmvc/",
  instagram: "https://www.instagram.com/projectatlasmvc/",
  x: "https://x.com/projectatlasmvc",
  luma: "https://luma.com/projectatlasmvc",
};

// One per landmark pin on the map. The ids and colours must match the pins inside public/flight/flight.js.
export const CHAPTERS = [
  { id: "season2", label: "Season 2", field: "#c0362c", ink: "#ffffff", title: "Season 2 goes to San Francisco" },
  { id: "why", label: "Why Atlas", field: "#e4e1ef", ink: "#1b1830", title: "Quebec builders are thinking too small" },
  { id: "season1", label: "Season 1", field: "#0f5f7d", ink: "#ffffff", title: "Season 1 went to Toronto" },
  { id: "builders", label: "The builders", field: "#f2a6ba", ink: "#1b1830", title: "What happened to two of them" },
  { id: "events", label: "Events", field: "#d98f5e", ink: "#1b1830", title: "Six events, one community" },
  { id: "team", label: "The team", field: "#1f6b46", ink: "#f6f4fb", title: "Who is flying this" },
  { id: "back", label: "Back Season 2", field: "#1e4fa3", ink: "#ffffff", title: "Build Season 2 with us" },
  { id: "contact", label: "Contact", field: "#15122b", ink: "#ffffff", title: "Send us a signal" },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]["id"];

export const SEASON_2_FACTS = ["15 builders", "San Francisco", "Summer 2027"];

export const WHY_STATS = [
  {
    value: "80 to 90%",
    text: "of capital in Canadian rounds of $50M or more comes from syndicates with foreign investors.",
    source: "BDC, Canada's Venture Capital Landscape, 2026",
  },
  {
    value: "21% vs. 12%",
    text: "Quebec's share of Canadian VC deals vs. its share of VC dollars.",
    source: "Réseau Capital, Q4 2025",
  },
  {
    value: "33 vs. 1,488+",
    text: "unicorns produced by Canada vs. the United States.",
    source: "The Narwhal List, Charles Plant, 2025",
  },
];

export const SEASON_1_TALLY = [
  { value: "30", text: "builders in the cohort", big: true },
  { value: "600+", text: "builders engaged across Montreal, Waterloo and Toronto", big: true },
  { value: "20+", text: "backers and partners" },
  { value: "$27K", text: "raised from the ecosystem" },
  { value: "10", text: "new professional connections per builder, on average" },
  { value: "87%", text: "of the cohort said Atlas opened doors" },
];

export const BUILDERS = [
  {
    name: "Dylan Mann-Krzisnik",
    paragraphs: [
      "Co-founder and CTO of Cervolve, a life sciences startup backed by Front Row Ventures, leveraging his PhD from Mila to build the NeuroLipid foundation model for neurodegenerative drug discovery.",
      'On Atlas he connected with Tom Masterson, COO of Deep Genomics, and Neelam Bance, co-founder and CEO of ODINsight. Asked whether he could have reached them without Atlas, he said: "unlikely."',
    ],
  },
  {
    name: "Frank Guo",
    paragraphs: [
      "CS and Entrepreneurship at McGill. After Atlas he founded Larpy, AI-powered hiring infrastructure for live interviews, held a launch party in September, and is closing a pre-seed.",
      "With cohort member Thai Tran he placed second at CalHacks, against teams from MIT, Harvard and Berkeley.",
    ],
  },
];

export const EVENTS = [
  { name: "The Next Gen Collective", attendees: 121 },
  { name: "Symposium Kickoff with Garage Capital", attendees: 93 },
  { name: "Founder Masterclass with Liftoff and FishAI", attendees: 90 },
  { name: "Building the Future with Nationgraph", attendees: 90 },
  { name: "Sips & Soundscapes", attendees: 73 },
  { name: "Fireside for Founders with FoodHero", attendees: 25 },
];

export const TEAM = [
  {
    name: "David Li",
    role: "Co-Lead",
    bio: "CS and Econ at McGill. Applied AI Engineer at Fitzrovia.",
    photo: "/photos/david-li.jpg",
  },
  { name: "Emiko McLean", role: "Co-Lead", bio: "Biotechnology at McGill. Investment Fellow at Front Row Ventures." },
  {
    name: "Olivier Cesar",
    role: "Deputy Lead",
    bio: "Business Administration at HEC. Member of Atlas's inaugural cohort.",
  },
  { name: "Naureen Ahmed", role: "Senior Advisor", bio: "Growth at Planned. Co-Organizer of North Star." },
];

export const BUDGET = [
  { name: "Housing", detail: "Shared accommodation in the Bay Area", amount: "$25,000" },
  { name: "Travel", detail: "Round trip flights and transportation across San Francisco", amount: "$17,000" },
  {
    name: "Programming",
    detail: "Kick-off dinner and Project Atlas events in Montreal and San Francisco",
    amount: "$8,000",
  },
];

export const TIERS = [
  {
    name: "Community",
    price: "$1K",
    perks: [
      "Logo on website and printed materials",
      "Thank-you post on LinkedIn and Instagram",
      "Season 2 impact report",
    ],
  },
  {
    name: "Partner",
    price: "$5K",
    perks: [
      "Name and logo on event signage",
      "Sponsor spotlight in dedicated email and social channels",
      "Invitation to Atlas events in Montreal and San Francisco",
      "Access to the attendee list",
    ],
  },
  {
    name: "Champion",
    price: "$10K",
    perks: [
      "Private event with the cohort in Montreal or San Francisco",
      "Lead billing across Season 2",
      "Early access to the attendee list and builder introductions",
    ],
  },
];
