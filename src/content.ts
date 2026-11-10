export const LINKS = {
  donate: "https://wygo.world/projectatlas?donation_form=open",
  email: "projectatlas.mvc@gmail.com",
  linkedin: "https://www.linkedin.com/company/projectatlasmvc/",
  instagram: "https://www.instagram.com/projectatlasmvc/",
  x: "https://x.com/projectatlasmvc",
  luma: "https://luma.com/projectatlasmvc",
  ventures: "https://www.mcgillvc.ca",
};

// One per landmark pin on the map. The ids, colours and places must match the pins inside public/flight/flight.js.
export const CHAPTERS = [
  {
    id: "season2",
    label: "Season 2",
    field: "#c0362c",
    ink: "#ffffff",
    title: "Season 2 goes to San Francisco",
    place: "Golden Gate Bridge",
    coords: "37.82°N 122.48°W",
  },
  {
    id: "why",
    label: "Why Atlas",
    field: "#e4e1ef",
    ink: "#1b1830",
    title: "Quebec builders are thinking too small",
    place: "Transamerica Pyramid",
    coords: "37.80°N 122.40°W",
  },
  {
    id: "season1",
    label: "Season 1",
    field: "#0f5f7d",
    ink: "#ffffff",
    title: "Season 1 went to Toronto",
    place: "Ferry Building",
    coords: "37.80°N 122.39°W",
  },
  {
    id: "builders",
    label: "The builders",
    field: "#f2a6ba",
    ink: "#1b1830",
    title: "Where two of them went next",
    place: "Painted Ladies",
    coords: "37.78°N 122.43°W",
  },
  {
    id: "events",
    label: "Events",
    field: "#d98f5e",
    ink: "#1b1830",
    title: "Six events, one community",
    place: "Palace of Fine Arts",
    coords: "37.80°N 122.45°W",
  },
  {
    id: "team",
    label: "The team",
    field: "#1f6b46",
    ink: "#f6f4fb",
    title: "Who is flying this",
    place: "Coit Tower",
    coords: "37.80°N 122.41°W",
  },
  {
    id: "back",
    label: "Back Season 2",
    field: "#1e4fa3",
    ink: "#ffffff",
    title: "Build Season 2 with us",
    place: "Salesforce Tower",
    coords: "37.79°N 122.40°W",
  },
  {
    id: "contact",
    label: "Contact",
    field: "#15122b",
    ink: "#ffffff",
    title: "Send us a signal",
    place: "Sutro Tower",
    coords: "37.76°N 122.45°W",
  },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]["id"];

export type Photo = { src: string; width: number; height: number; alt: string; caption: string };

// Season 2, shown as a boarding pass. Distance is the great circle from YUL to SFO.
export const FLIGHT = {
  from: { code: "YUL", city: "Montreal" },
  to: { code: "SFO", city: "San Francisco" },
  distance: "4,076 km",
  fields: [
    { label: "Passengers", value: "15 builders" },
    { label: "Crew", value: "4 organizers, 1 creator in residence" },
    { label: "Boarding", value: "Summer 2027" },
    { label: "Run by", value: "McGill Ventures" },
  ],
};

export const SEASON_2_LEAD =
  "Season 1 took Montreal builders to Toronto. Season 2 takes a cohort of fifteen to San Francisco, " +
  "an international hub of startup talent, network and capital.";
export const SEASON_2_BODY =
  "Quebec's most ambitious young founders, learning how to leverage international perspectives " +
  "to build Canada's next unicorn.";

// Pins on the Season 2 map of San Francisco, north to south. Addresses checked November 2026.
export const SF_PLACES = [
  { name: "Golden Gate Bridge", note: "Presidio shoreline", lat: 37.8114, lon: -122.4777 },
  { name: "Founders, Inc.", note: "Founder campus", lat: 37.8065, lon: -122.432 },
  { name: "Ferry Building", note: "Market St's bay end", lat: 37.7955, lon: -122.3937 },
  { name: "Anthropic", note: "Claude maker", lat: 37.7886, lon: -122.3966 },
  { name: "Hayes Valley", note: "AI hacker-house hub", lat: 37.7765, lon: -122.4241 },
  { name: "Airbnb", note: "HQ, 888 Brannan St", lat: 37.7717, lon: -122.4052 },
  { name: "OpenAI", note: "ChatGPT maker", lat: 37.7684, lon: -122.3899 },
  { name: "Y Combinator", note: "Startup accelerator", lat: 37.7607, lon: -122.387 },
];

// `compare` drives the pixel chart beside each number: two values drawn to the same scale.
export const WHY_STATS = [
  {
    value: "80 to 90%",
    text: "of capital in Canadian rounds of $50M or more comes from syndicates with foreign investors.",
    source: "BDC, Canada's Venture Capital Landscape, 2026",
    compare: { kind: "share", a: { label: "Foreign-led syndicates", value: 85 }, b: { label: "Domestic only", value: 15 } },
  },
  {
    value: "21% vs. 12%",
    text: "Quebec's share of Canadian VC deals vs. its share of VC dollars.",
    source: "Réseau Capital, Q4 2025",
    compare: { kind: "bars", a: { label: "Share of deals", value: 21 }, b: { label: "Share of dollars", value: 12 } },
  },
  {
    value: "33 vs. 1,488+",
    text: "unicorns produced by Canada vs. the United States.",
    source: "The Narwhal List, Charles Plant, 2025",
    compare: { kind: "dots", a: { label: "Canada", value: 33 }, b: { label: "United States", value: 1488 } },
  },
] as const;

export const WHY_LEAD =
  "Project Atlas is a community that connects Montreal's young builders to the broader Canadian " +
  "and international innovation ecosystems.";
export const WHY_BODY =
  "A name enriched by scale-up capital and networks, but a community that stays rooted in its origins. " +
  "When we show up, we show up together and make Montreal's ambition undeniable.";

export const WHY_PHOTO: Photo = {
  src: "/photos/scarlet-pitch.jpg",
  width: 2000,
  height: 1333,
  alt: "About two hundred people posing together in an atrium at Scarlet Pitch.",
  caption: "Scarlet Pitch, Montreal, 2026",
};

export const SEASON_1_TALLY = [
  { value: "30", text: "builders in the cohort", big: true },
  { value: "600+", text: "builders engaged across Montreal, Waterloo and Toronto", big: true },
  { value: "20+", text: "backers and partners" },
  { value: "$27K", text: "raised from the ecosystem" },
  { value: "10", text: "new professional connections per builder, on average" },
];

export const SEASON_1_LEAD = "Toronto Tech Week, May 2026. Thirty Montreal builders, moving together.";

// The week, from the Season 1 event page.
export const SEASON_1_TRIP = [
  { date: "May 24", text: "The bus leaves McGill. Pitch Night in Toronto that evening." },
  { date: "May 25 to 29", text: "Toronto Tech Week, with more than 315 events to explore." },
  { date: "May 30", text: "The bus back to Montreal." },
];

// Toronto Tech Week, May 2026. The first photo is the lead.
export const SEASON_1_PHOTOS: Photo[] = [
  {
    src: "/photos/cohort-osler.jpg",
    width: 2000,
    height: 1333,
    alt: "Seven Season 1 builders giving a thumbs up in front of the Osler backdrop.",
    caption: "The cohort at Osler",
  },
  {
    src: "/photos/toronto-cart.jpg",
    width: 2000,
    height: 1333,
    alt: "Builders talking outdoors at the General Magic cart under a striped awning.",
    caption: "At General Magic",
  },
  {
    src: "/photos/toronto-office.jpg",
    width: 2000,
    height: 1332,
    alt: "A startup office full of builders talking in small groups.",
    caption: "At NationGraph",
  },
  {
    src: "/photos/toronto-rbc.jpg",
    width: 2000,
    height: 1333,
    alt: "Three builders arm in arm in front of the RBC step-and-repeat.",
    caption: "Toronto Tech Week",
  },
];

export const BUILDERS = [
  {
    name: "Frank Guo",
    role: "Founder, Larpy",
    outcomes: ["2nd of 650+ projects at Cal Hacks 13.0", "Won Cartesia's voice AI challenge", "Closing a pre-seed"],
    paragraphs: [
      "CS and Entrepreneurship at McGill. After Atlas he founded Larpy, AI-powered hiring infrastructure for live interviews, held a launch party in September and is closing a pre-seed.",
      "He met cohort member Thai Tran at Toronto Tech Week through Atlas. A few months later they built Silent Voice, a way for people who lost their voice box to speak again, in 36 hours at Cal Hacks in San Francisco.",
    ],
    photo: {
      src: "/photos/calhacks-win.jpg",
      width: 1600,
      height: 1200,
      alt: "Frank, Thai and their two teammates holding their prizes on the Cal Hacks floor, between two Cartesia staff.",
      caption: "Cal Hacks 13.0, San Francisco",
    } as Photo,
    // Shown small under the main photo.
    more: [
      {
        src: "/photos/calhacks-pads.jpg",
        width: 750,
        height: 1000,
        alt: "Thai attaching sensor pads to a teammate's face under Cal Hacks banners.",
        caption: "Building Silent Voice",
      },
      {
        src: "/photos/sf-night.jpg",
        width: 900,
        height: 1200,
        alt: "Frank, Thai and a friend taking a selfie on a San Francisco street at night.",
        caption: "San Francisco, after the hackathon",
      },
    ] as Photo[],
    press: {
      outlet: "CTV News Montreal",
      title: "McGill students' project aims to give cancer patients their voice back",
      date: "November 7, 2026",
      url: "https://www.ctvnews.ca/montreal/article/mcgill-students-project-aims-to-give-cancer-patients-their-voice-back/",
    },
  },
  {
    name: "Dylan Mann-Krzisnik",
    role: "Co-founder and CTO, Cervolve",
    outcomes: ["Backed by Front Row Ventures", "PhD research at Mila", "Building the NeuroLipid foundation model"],
    paragraphs: [
      "Co-founder and CTO of Cervolve, a life sciences startup backed by Front Row Ventures, drawing on his PhD research at Mila to build the NeuroLipid foundation model for neurodegenerative drug discovery.",
      'On Atlas he connected with Tom Masterson, COO of Deep Genomics, and Neelam Bance, co-founder and CEO of ODINsight. Asked whether he could have reached them without Atlas, he said: "Unlikely."',
    ],
  },
];

export const EVENTS = [
  { name: "The Next Gen Collective", attendees: 121 },
  { name: "Symposium Kickoff with Garage Capital", attendees: 93 },
  { name: "Founder Masterclass with Liftoff and FishAI", attendees: 90 },
  { name: "Building the Future with NationGraph", attendees: 90 },
  { name: "Sips & Soundscapes", attendees: 73 },
  { name: "Fireside for Founders with FoodHero", attendees: 25 },
];

export const EVENT_PHOTOS: Photo[] = [
  {
    src: "/photos/north-star-panel.jpg",
    width: 2000,
    height: 1333,
    alt: "A panel on stage under a giant aurora-green screen, seen over a silhouetted crowd.",
    caption: "North Star 2026",
  },
  {
    src: "/photos/scarlet-pitch-atrium.jpg",
    width: 2000,
    height: 1333,
    alt: "A packed atrium seen from above during a keynote.",
    caption: "Scarlet Pitch 2026",
  },
  {
    src: "/photos/symposium-poster.jpg",
    width: 640,
    height: 640,
    alt: "Poster for the Symposium party at Empire Club, March 20th.",
    caption: "Symposium, Empire Club",
  },
  {
    src: "/photos/sips-poster.jpg",
    width: 640,
    height: 640,
    alt: "Poster for Sips and Soundscapes at Café de Montréal, Saturday March 28.",
    caption: "Sips & Soundscapes",
  },
];

// Equal cards, in this order. A member without a photo gets a pixel monogram.
export const TEAM: { name: string; role: string; bio: string; photo?: string }[] = [
  {
    name: "David Li",
    role: "Co-Lead",
    bio: "CS and Econ at McGill. Applied AI Engineer at Fitzrovia.",
    photo: "/photos/david-li.jpg",
  },
  {
    name: "Emiko McLean",
    role: "Co-Lead",
    bio: "Biotechnology at McGill. Investment Fellow at Front Row Ventures.",
    photo: "/photos/emiko-mclean.jpg",
  },
  {
    name: "Olivier Cesar",
    role: "Deputy Lead",
    bio: "Business Administration at HEC. Member of Atlas's inaugural cohort.",
  },
  { name: "Naureen Ahmed", role: "Senior Advisor", bio: "Growth at Planned. Co-Organizer of North Star." },
];

export const GOAL = { amount: "$50,000", thousands: 50 };

export const BACK_LEAD =
  `We are raising ${GOAL.amount} to take fifteen builders, four organizers and one startup content creator in ` +
  "residence to San Francisco.";
export const BACK_CLOSE =
  "Tell us how you'd like to get involved and a member of our team will set up a call to discuss further.";

export const BUDGET = [
  { name: "Housing", detail: "Shared accommodation in the Bay Area", amount: "$25,000", thousands: 25 },
  { name: "Travel", detail: "Round-trip flights and transportation across San Francisco", amount: "$17,000", thousands: 17 },
  {
    name: "Programming",
    detail: "Kickoff dinner and Project Atlas events in Montreal and San Francisco",
    amount: "$8,000",
    thousands: 8,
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

export const SOCIALS = [
  { label: "LinkedIn", href: LINKS.linkedin },
  { label: "Instagram", href: LINKS.instagram },
  { label: "X", href: LINKS.x },
  { label: "Events on Luma", href: LINKS.luma },
] as const;

export const CREDITS =
  "Map data from OpenStreetMap contributors (ODbL). Elevation from Terrain Tiles on AWS (Mapzen, USGS, NASA SRTM, ETOPO1). Earth imagery from NASA Blue Marble and Black Marble. Distances on this map are not to scale, on purpose.";
