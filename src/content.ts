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
    place: "Golden Gate Bridge",
  },
  {
    id: "why",
    label: "Why Atlas",
    field: "#e4e1ef",
    ink: "#1b1830",
    place: "Transamerica Pyramid",
  },
  {
    id: "season1",
    label: "Season 1",
    field: "#0f5f7d",
    ink: "#ffffff",
    place: "Ferry Building",
  },
  {
    id: "builders",
    label: "The builders",
    field: "#f2a6ba",
    ink: "#1b1830",
    place: "Painted Ladies",
  },
  {
    id: "events",
    label: "Events",
    field: "#d98f5e",
    ink: "#1b1830",
    place: "Palace of Fine Arts",
  },
  {
    id: "team",
    label: "The team",
    field: "#1f6b46",
    ink: "#f6f4fb",
    place: "Coit Tower",
  },
  {
    id: "back",
    label: "Back Season 2",
    field: "#1e4fa3",
    ink: "#ffffff",
    place: "Salesforce Tower",
  },
  {
    id: "contact",
    label: "Contact",
    field: "#15122b",
    ink: "#ffffff",
    place: "Sutro Tower",
  },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]["id"];

export type Photo = { src: string; width: number; height: number; alt: string; caption: string };

// Season 2, shown as a boarding pass. Distance is the great circle from YUL to SFO.
export const FLIGHT = {
  from: { code: "YUL", city: "Montreal" },
  to: { code: "SFO", city: "San Francisco" },
  distance: "4,076 km",
  builders: 15,
  fields: [
    { label: "Crew", value: "4 organizers, 1 creator in residence" },
    { label: "Boarding", value: "Summer 2027" },
    { label: "Run by", value: "McGill Ventures" },
  ],
};

export const SEASON_2_LEAD =
  "Season 1 took 30 Montreal builders to Toronto. Season 2 goes further: fifteen builders, one week in " +
  "San Francisco, in the rooms where startups raise, hire and grow.";
export const SEASON_2_BODY =
  "We pick Canada's most ambitious young founders. They come home with the people and the playbook " +
  "to build the next Canadian unicorn.";

// Pins on the Season 2 map of San Francisco, north to south. Addresses checked November 2026.
export const SF_PLACES = [
  { name: "Golden Gate Bridge", note: "Presidio shoreline", lat: 37.814, lon: -122.4779 },
  { name: "Founders, Inc.", note: "Founder campus", lat: 37.8067, lon: -122.4314 },
  { name: "Ferry Building", note: "Market St's bay end", lat: 37.7955, lon: -122.3935 },
  { name: "Anthropic", note: "Claude maker", lat: 37.7885, lon: -122.3967 },
  { name: "Hayes Valley", note: "AI hacker-house hub", lat: 37.7762, lon: -122.4244 },
  { name: "OpenAI", note: "ChatGPT maker", lat: 37.77, lon: -122.3888 },
  { name: "Y Combinator", note: "Startup accelerator", lat: 37.7608, lon: -122.3861 },
] as const;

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
  "Every number says the same thing. The talent is here. The capital and networks that scale it mostly sit elsewhere.";
export const WHY_BODY =
  "Project Atlas closes that distance. We are a Montreal community of young builders, and each year we take our " +
  "most promising members to where that capital lives. When we show up, we show up together and make Montreal's " +
  "ambition undeniable.";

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

export const SEASON_1_LEAD = "We tested the idea at Toronto Tech Week in May 2026. Thirty builders, one train, one hacker house.";

// The week. The cohort took the train both ways (the Season 1 event page said bus, which was wrong).
export const SEASON_1_TRIP = [
  { date: "May 24", text: "The train leaves Montreal. Pitch Night in Toronto that evening." },
  { date: "May 25 to 29", text: "Five days, more than 315 events, one cohort moving through them together." },
  { date: "May 30", text: "The train home." },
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
    caption: "At the RBC backdrop",
  },
];

export const BUILDERS = [
  {
    name: "Frank Guo",
    role: "Founder, Larpy",
    outcomes: ["2nd of 650+ projects at Cal Hacks 13.0", "Founded Larpy, raising a $1M+ pre-seed"],
    paragraphs: [
      "Frank studies CS and Entrepreneurship at McGill. After Atlas he founded Larpy, AI hiring infrastructure " +
        "built around live interviews, and launched it in September.",
      "At Toronto Tech Week he met fellow cohort member Thai Tran. A few months later the two built Silent Voice " +
        "in 36 hours in San Francisco, a way for people who have lost their voice box to speak again.",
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
      "Dylan is building NeuroLipid, Cervolve's foundation model for neurodegenerative drug discovery, drawing on his " +
        "PhD at Mila.",
      "In Toronto he met Tom Masterson, COO of Deep Genomics, and Neelam Bance, co-founder and CEO of ODINsight.",
    ],
  },
];

export const BUILDERS_LEAD = "Thirty builders made the trip. Here is what two of them did next.";

export const EVENTS = [
  { name: "The Next Gen Collective", attendees: 121 },
  { name: "Symposium Kickoff with Garage Capital", attendees: 93 },
  { name: "Founder Masterclass with Liftoff and FishAI", attendees: 90 },
  { name: "Building the Future with NationGraph", attendees: 90 },
  { name: "Sips & Soundscapes", attendees: 73 },
  { name: "Fireside for Founders with FoodHero", attendees: 25 },
];

export const EVENTS_TOTAL = EVENTS.reduce((sum, event) => sum + event.attendees, 0);
export const EVENTS_LEAD = `Between trips, the community meets in Montreal. In Season 1, ${EVENTS.length} events drew ${EVENTS_TOTAL} attendees.`;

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

export const TEAM_LEAD = "Atlas is run by students and young operators at McGill Ventures. One of us was in the first cohort.";

// Equal cards, in this order. Each name links to the member's LinkedIn.
export const TEAM: { name: string; role: string; bio: string; photo: string; linkedin: string }[] = [
  {
    name: "David Li",
    role: "Co-Lead",
    bio: "CS and Econ at McGill. Applied AI Engineer at Fitzrovia.",
    photo: "/photos/david-li-2.jpg",
    linkedin: "https://www.linkedin.com/in/david-li-3588b81b2/",
  },
  {
    name: "Emiko McLean",
    role: "Co-Lead",
    bio: "Biotechnology at McGill. Investment Fellow at Front Row Ventures.",
    photo: "/photos/emiko-mclean.jpg",
    linkedin: "https://www.linkedin.com/in/emiko-mclean/",
  },
  {
    name: "Olivier Cesar",
    role: "Deputy Lead",
    bio: "Business Administration at HEC. Member of Atlas's inaugural cohort.",
    photo: "/photos/olivier-cesar.jpg",
    linkedin: "https://www.linkedin.com/in/olicesar/",
  },
  {
    name: "Naureen Ahmed",
    role: "Senior Advisor",
    bio: "Growth at Planned. Co-Organizer of North Star.",
    photo: "/photos/naureen-ahmed.jpg",
    linkedin: "https://www.linkedin.com/in/naureen-ahm/",
  },
];

export const GOAL = { amount: "$60,000", thousands: 60 };

export const BACK_LEAD =
  `Season 2 costs ${GOAL.amount}. That takes fifteen builders, four organizers and a content creator in ` +
  "residence to San Francisco for a week.";
export const BACK_CLOSE = "Tell us how you want to help. We'll set up a call and shape a package around you.";

export const BUDGET = [
  { name: "Travel", detail: "Round-trip flights and transportation across San Francisco", amount: "$25,000", thousands: 25 },
  { name: "Housing", detail: "Shared accommodation in the Bay Area", amount: "$17,000", thousands: 17 },
  {
    name: "Programming",
    detail: "Kickoff dinner and Project Atlas events in Montreal and San Francisco",
    amount: "$10,000",
    thousands: 10,
  },
  {
    name: "Food, insurance and contingency",
    detail: "Group meals, travel insurance and a reserve for unexpected costs",
    amount: "$8,000",
    thousands: 8,
  },
];

// Perks every Season 2 audience (funds, startups, industry partners) gets at that tier, from the V2 deck tables.
export const TIERS = [
  {
    name: "Community",
    price: "$1K",
    perks: [
      "Name on the website and trip recap",
      "Season 2 impact report",
      "Passes to our Montreal events",
      "1 social media post",
    ],
  },
  {
    name: "Backer",
    price: "$2.5K",
    perks: ["2 social media posts", "Opt-in attendee list from our events"],
  },
  {
    name: "Partner",
    price: "$5K",
    perks: [
      "4 social media posts",
      "Intros to founders who fit what you're looking for",
      "A session with founders at an Atlas event",
    ],
  },
  {
    name: "Atlas",
    price: "$10K",
    badge: "First class",
    perks: [
      "8 social media posts",
      "Time with the cohort in San Francisco",
      "Category exclusivity for the season",
      "“Presented by” naming as an upgrade",
    ],
  },
];

export const TIERS_FREE =
  "Free ways to get involved: speak at an event, mentor a founder, or share roles with our community.";

export const SOCIALS = [
  { label: "LinkedIn", href: LINKS.linkedin },
  { label: "Instagram", href: LINKS.instagram },
  { label: "X", href: LINKS.x },
  { label: "Events on Luma", href: LINKS.luma },
] as const;

export const CREDITS =
  "Map data from OpenStreetMap contributors (ODbL). Elevation from Terrain Tiles on AWS (Mapzen, USGS, NASA SRTM, ETOPO1). Earth imagery from NASA Blue Marble and Black Marble. Distances on this map are not to scale, on purpose.";
