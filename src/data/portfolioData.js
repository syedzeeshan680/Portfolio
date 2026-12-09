/**
 * Single source of truth for every word on the site.
 * Pages and components only read from here.
 */

export const profile = {
  name: 'Syed Zeeshan',
  firstName: 'Zeeshan',
  legalName: 'Syed Muhammad Zeeshan',
  initials: 'SZ',
  title: 'UI/UX Design Team Lead & Product Designer',
  secondaryTitle: '2D/3D Game UI Artist',
  location: 'Karachi, Pakistan',
  availability: 'Available for global remote leadership & product roles',
  email: 'syedmzeeshan680@gmail.com',
  phone: '+92 315 8475464',
  phoneHref: 'tel:+923158475464',
  whatsapp: 'https://wa.me/923158475464',
  years: 5,
  products: 15,
  mentees: 4,
  intro:
    'A multidisciplinary UI/UX Design Team Lead & Product Designer with 5+ years of commercial experience across mobile apps, SaaS platforms, FinTech, e-commerce, and 2D/3D game UI.',
  focus:
    'Focused on turning complex product requirements into intuitive, scalable design systems — and bridging the gap between Figma architecture and production-ready code.',
}

// TODO(Zeeshan): confirm the Dribbble / Fiverr handles and add the Upwork profile URL.
export const socials = [
  { label: 'Behance', href: 'https://behance.net/syedzeeshan680' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/syedzeeshan680' },
  { label: 'Dribbble', href: 'https://dribbble.com/syedzeeshan680' },
  { label: 'Upwork', href: 'https://www.upwork.com/' },
  { label: 'Fiverr', href: 'https://www.fiverr.com/syedzeeshan680' },
]

export const navLinks = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/playground', label: 'Playground' },
  { to: '/hire', label: 'Hire' },
]

export const stats = [
  { value: `${profile.years}+`, label: 'years designing commercial products' },
  { value: `${profile.products}+`, label: 'digital products directed at Cubix' },
  { value: `${profile.mentees}`, label: 'designers led & mentored' },
  { value: '5', label: 'domains — mobile, SaaS, FinTech, e-commerce & games' },
]

/** Visitor paths on the home page — mirrors the reference's role gateway. */
export const visitorPaths = [
  {
    id: 'recruiter',
    label: 'Recruiter',
    intent: 'I’m hiring for a design role',
    promise: 'The one-minute version: experience, impact, availability.',
    time: '1 min',
    to: '/recruiter',
    bg: '#1D1D1F',
    fg: '#FFFFFF',
  },
  {
    id: 'design-lead',
    label: 'Design lead',
    intent: 'I want to see how you think',
    promise: 'The work itself: case studies, decisions, systems, craft.',
    time: '10+ min',
    to: '/work',
    bg: '#D6FF3D',
    fg: '#1D1D1F',
  },
  {
    id: 'client',
    label: 'Founder / client',
    intent: 'I need something designed',
    promise: 'Services, process — and how to start a project.',
    time: '3 min',
    to: '/hire',
    bg: '#0F2E22',
    fg: '#D6FF3D',
  },
]

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'mobile', label: 'Mobile apps' },
  { id: 'fintech', label: 'FinTech' },
  { id: 'saas', label: 'SaaS' },
  { id: 'game', label: 'Game UI' },
]

/* ------------------------------------------------------------------ */
/*  Case studies                                                       */
/* ------------------------------------------------------------------ */
export const caseStudies = [
  {
    slug: 'wedisphere',
    title: 'Wedisphere',
    kicker: 'Cubix · Live on iOS & Android',
    tagline: 'An AI-powered wedding ecosystem that connects couples, planners and vendors.',
    role: 'UI/UX Design Team Lead (Cubix)',
    platform: 'iOS & Android — live on App Store & Google Play',
    year: '2025–26',
    categories: ['mobile'],
    tags: ['Mobile', 'AI matching', 'Marketplace', 'Design system'],
    summary:
      'AI-powered wedding industry networking and vendor discovery mobile ecosystem connecting couples, planners, and service providers with intelligent matching and seamless booking flows.',
    impact:
      'Led end-to-end UX architecture, mobile design system, and shipped a live cross-platform product across iOS and Android.',
    theme: { bg: '#F4E9E4', fg: '#1D1D1F', accent: '#C46A52', soft: '#E9CFC4' },
    cover: 'wedisphere',
    sections: {
      overview:
        'Wedisphere brings the fragmented wedding industry into one mobile ecosystem. Couples discover and shortlist vendors, planners coordinate their network, and service providers get matched with the right enquiries — all inside a single cross-platform app. As UI/UX Design Team Lead at Cubix, I owned the experience end-to-end: from information architecture to the shipped design system.',
      problem: [
        'Wedding planning runs on scattered conversations, spreadsheets and social media DMs. Couples struggle to compare vendors they can trust; vendors waste time on enquiries that were never a fit.',
        'The product had to serve three very different audiences — couples, planners and service providers — without turning into three separate apps glued together.',
      ],
      research: {
        intro:
          'We mapped each audience’s jobs-to-be-done and used them to define a shared core with role-specific layers on top.',
        points: [
          'Role-based onboarding that tailors the home feed, navigation and permissions to couples, planners or vendors.',
          'A discovery architecture built around intelligent matching — preferences, budget and date shape what surfaces first.',
          'Booking flows designed as one continuous thread: discover → shortlist → enquire → confirm, with status always visible.',
          'Networking spaces so planners and vendors can collaborate around a single event.',
        ],
      },
      system: {
        intro:
          'A mobile design system in Figma, built on variables and auto-layout so both platforms stay in sync as the product grows.',
        points: [
          'Tokenised colour, type and spacing with platform-aware component variants for iOS and Android.',
          'Reusable vendor cards, match chips, booking timelines and chat patterns shared across all three roles.',
          'Every state designed — empty, loading, error and success — before hand-off, so engineering never had to guess.',
          'Developer-ready specs and a hand-off cadence that kept design and build moving in parallel.',
        ],
      },
      outcomes: [
        'Shipped as a live product on both the App Store and Google Play.',
        'One design system powering three audience experiences across iOS and Android.',
        'Led the design team through UX architecture, UI execution and release.',
      ],
    },
  },
  {
    slug: 'kamel-pay',
    title: 'Kamel Pay',
    kicker: 'Kardiya Technologies · FinTech',
    tagline: 'Payroll, wallet and instant remittance — designed for high-trust money moments.',
    role: 'UI/UX Designer (Kardiya Technologies)',
    platform: 'FinTech mobile app — iOS & Android',
    year: '2021–22',
    categories: ['mobile', 'fintech'],
    tags: ['FinTech', 'KYC', 'Wallet', 'Remittance'],
    summary:
      'Corporate payroll, digital wallet, and instant remittance FinTech application built for high-trust financial transactions, card management, and frictionless onboarding.',
    impact:
      'Streamlined KYC onboarding, peer-to-peer transfers, and multi-currency wallet dashboards for everyday users.',
    theme: { bg: '#0F2E22', fg: '#E6F0E9', accent: '#D6FF3D', soft: '#1E4A37' },
    cover: 'kamel',
    sections: {
      overview:
        'Kamel Pay combines corporate payroll, a digital wallet and instant remittance in one mobile app. I designed the end-to-end user experience and interface system — from first-time onboarding to everyday transfers and card management.',
      problem: [
        'Money apps live or die on trust. Every extra step in onboarding loses users; every unclear confirmation screen creates support tickets — or worse, anxiety about where the money went.',
        'Many users receive salary through the app, so the experience had to feel effortless for people who are not “finance app” natives.',
      ],
      research: {
        intro:
          'I structured the product around the few moments that matter most to users and designed each one for clarity first.',
        points: [
          'KYC onboarding broken into short, guided steps with clear progress and document-capture guidance.',
          'A wallet-first home: balance, recent activity and the primary actions (send, receive, top-up) always one tap away.',
          'Peer-to-peer and remittance flows with explicit review screens — amount, fees, rate and recipient confirmed before money moves.',
          'Card management (freeze, limits, details) grouped into one predictable place.',
        ],
      },
      system: {
        intro:
          'A calm, high-contrast UI system that signals security without feeling cold.',
        points: [
          'Consistent transaction states — pending, completed, failed — with unmistakable colour and iconography.',
          'Multi-currency dashboard components that scale from one wallet to many.',
          'Numeric keypad, amount entry and receipt patterns reused across every money flow.',
          'Accessible type scale and tap targets tuned for one-handed use.',
        ],
      },
      outcomes: [
        'A streamlined KYC onboarding flow for first-time users.',
        'Unified P2P transfer and remittance patterns built on shared components.',
        'Multi-currency wallet dashboards designed for everyday users.',
      ],
    },
  },
  {
    slug: 'american-mahjong',
    title: 'American Mahjong',
    kicker: 'Lead Game UI/UX · Multiplayer',
    tagline: 'A real-time multiplayer Mahjong game — from GDD to tactile 2D tile art.',
    role: 'Lead Game UI/UX Designer',
    platform: 'Multiplayer mobile game — iOS & Android',
    year: '2024',
    categories: ['game', 'mobile'],
    tags: ['Game UI', 'GDD', '2D art', 'Multiplayer'],
    summary:
      'Complete game design documentation (GDD), vertical mobile wireframes, scalable Figma UI component system, and 2D skeuomorphic/tactile game art pipeline for real-time multiplayer Mahjong.',
    impact:
      'Engineered intuitive tile-rack interactions, lobby matchmaking flows, and cohesive 2D UI assets optimized for mobile ergonomics.',
    theme: { bg: '#E4E9D6', fg: '#1D1D1F', accent: '#B93C0A', soft: '#D2DAC0' },
    cover: 'mahjong',
    sections: {
      overview:
        'American Mahjong is a real-time multiplayer take on the classic tile game, designed for vertical mobile play. I led the game UI/UX — writing the game design documentation, wireframing every screen, building the Figma component system and defining the 2D art pipeline.',
      problem: [
        'American Mahjong has a large rack of tiles, a yearly card of valid hands and fast turn-taking — a lot of information for a phone screen held in one hand.',
        'Players expect the tactile feel of real tiles, but the UI still has to be readable at small sizes and fast enough for live multiplayer turns.',
      ],
      research: {
        intro:
          'The GDD defined rules, turn flow and every player state before a single pixel was polished.',
        points: [
          'Vertical wireframes for lobby, matchmaking, table, hand card and results.',
          'Tile-rack interactions designed for thumbs: drag to sort, tap to select, clear discard affordances.',
          'Lobby and matchmaking flows that get players into a table quickly, with room states always visible.',
          'Turn timers, call prompts (pung, kong, mahjong) and opponent states mapped to unambiguous UI moments.',
        ],
      },
      system: {
        intro:
          'A scalable Figma UI kit paired with a skeuomorphic, tactile 2D art direction.',
        points: [
          'Componentised tiles, buttons, panels and HUD elements with variants for every state.',
          'A 2D art pipeline in Photoshop and Illustrator for tiles, table surfaces and UI frames.',
          'Ergonomic layout zones that keep primary actions inside the comfortable thumb arc.',
          'Export-ready assets and specs organised for the engineering team.',
        ],
      },
      outcomes: [
        'Complete GDD, wireframes and UI system delivered as one coherent package.',
        'Intuitive tile-rack interactions and lobby matchmaking flows.',
        'Cohesive 2D UI assets optimised for mobile ergonomics.',
      ],
    },
  },
  {
    slug: 'qiklyst',
    title: 'Qiklyst & SaaS Suite',
    kicker: 'Senior Product Designer · Web & Mobile',
    tagline: 'High-conversion SaaS dashboards and onboarding built to scale fast.',
    role: 'Senior Product Designer',
    platform: 'Web SaaS & Mobile',
    year: '2025',
    categories: ['saas'],
    tags: ['SaaS', 'Dashboards', 'Onboarding', 'Design system'],
    summary:
      'High-conversion SaaS dashboards, streamlined onboarding workflows, and modular design systems built for rapid product scaling.',
    impact:
      'Modular systems that let new product surfaces ship without redesigning from scratch.',
    theme: { bg: '#ECECE8', fg: '#1D1D1F', accent: '#0B6B45', soft: '#D9DED9' },
    cover: 'saas',
    sections: {
      overview:
        'Qiklyst and its sibling SaaS products needed to move quickly without the UI fragmenting with every new feature. As Senior Product Designer I designed dashboards, onboarding workflows and the modular design system underneath them, across web and mobile.',
      problem: [
        'Early-stage SaaS products often grow screen by screen, and every new feature quietly adds a new pattern. That slows teams down and confuses users.',
        'New sign-ups had to reach value fast — long, generic onboarding was costing activation.',
      ],
      research: {
        intro:
          'I audited the existing flows and organised the product around a few repeatable layouts.',
        points: [
          'Onboarding streamlined into focused steps that lead users to their first meaningful action.',
          'Dashboard information architecture prioritising the metrics and tasks users check daily.',
          'Shared table, filter and empty-state patterns used across every module.',
          'Responsive behaviour defined so dashboards degrade gracefully to mobile.',
        ],
      },
      system: {
        intro:
          'A modular design system built for rapid product scaling.',
        points: [
          'Figma variables and auto-layout components for cards, charts, tables and forms.',
          'A clear grid and spacing scale so new screens assemble from existing parts.',
          'Documentation and naming that map cleanly to front-end components.',
          'Conversion-focused patterns for pricing, upgrade and onboarding surfaces.',
        ],
      },
      outcomes: [
        'Streamlined onboarding workflows across the suite.',
        'A modular design system shared by multiple SaaS products.',
        'Dashboards designed for both web and mobile.',
      ],
    },
  },
  {
    slug: 'game-ui-worlds',
    title: 'Game UI & Concept Worlds',
    kicker: '2D/3D Game UI · Concept Design',
    tagline: 'Forest Fusion, Pirate Bingo, Bar Tycoon & Karachi Deadlock.',
    role: '2D/3D Game UI Artist & Concept Designer',
    platform: 'Mobile & PC game concepts',
    year: '2020–Present',
    categories: ['game'],
    tags: ['HUD', 'Game economy', 'Blender', 'Motion'],
    summary:
      'Custom HUD interfaces, casual game economies, and Karachi-inspired urban tactical worldbuilding (Karachi Deadlock), blending Figma, Blender, Photoshop, and After Effects motion systems.',
    impact:
      'A body of game UI work spanning casual, simulation and tactical genres — each with its own visual language.',
    theme: { bg: '#1D1D1F', fg: '#FFFFFF', accent: '#F6B26B', soft: '#2C2C2F' },
    cover: 'game',
    worlds: [
      { name: 'Forest Fusion', genre: 'Casual puzzle', note: 'Soft, organic UI frames and a reward economy built around collection.' },
      { name: 'Pirate Bingo', genre: 'Casual bingo', note: 'Treasure-map lobbies, chunky buttons and celebratory win states.' },
      { name: 'Bar Tycoon', genre: 'Simulation / tycoon', note: 'Management HUD, upgrade trees and readable in-game economy panels.' },
      { name: 'Karachi Deadlock', genre: 'Urban tactical', note: 'Karachi-inspired streets, signage and a gritty tactical HUD.' },
    ],
    sections: {
      overview:
        'Alongside product work, I design interfaces and worlds for games. This collection spans four very different projects — from casual puzzle and bingo games to a management sim and a Karachi-inspired tactical concept — built with Figma, Blender, Photoshop and After Effects.',
      problem: [
        'Game UI has to do two jobs at once: disappear during play, and sell the world everywhere else.',
        'Each genre asks for a different balance — casual games need delight and clarity, tycoon games need dense but readable data, tactical games need speed under pressure.',
      ],
      research: {
        intro:
          'Every project starts with the player loop, then the screens that support it.',
        points: [
          'Core loop and economy mapping before HUD layout — currencies, rewards and upgrade paths.',
          'HUD hierarchy tuned per genre: what must be glanceable mid-action vs. what can live in menus.',
          'Mood boards and street references for Karachi Deadlock’s urban worldbuilding.',
          'Wireframes for lobbies, stores, progression and results screens.',
        ],
      },
      system: {
        intro:
          'A pipeline that blends 2D, 3D and motion.',
        points: [
          'Figma for UI layout and component kits; Photoshop and Illustrator for 2D assets.',
          'Blender for 3D props, environment blocking and rendered UI elements.',
          'After Effects for UI motion — button feedback, reward bursts and transitions.',
          'Genre-specific visual languages, each documented as a reusable kit.',
        ],
      },
      outcomes: [
        'Four distinct game UI identities across casual, simulation and tactical genres.',
        'Reusable HUD and economy UI kits.',
        'Karachi Deadlock — an original, locally rooted tactical world concept.',
      ],
    },
  },
]

export const getCaseStudy = (slug) => caseStudies.find((c) => c.slug === slug)

/* ------------------------------------------------------------------ */
/*  Who / experience                                                   */
/* ------------------------------------------------------------------ */
export const experience = [
  {
    role: 'UI/UX Design Team Lead',
    company: 'Cubix',
    period: 'Jan 2026 – Present',
    current: true,
    description:
      'Leading the UI design team, assigning tasks, mentoring 4 designers, and directing end-to-end product & UI/UX architecture across 15+ digital products.',
  },
  {
    role: 'Senior UI/UX Designer',
    company: 'Cubix',
    period: 'Feb 2025 – Dec 2025',
    description:
      'Architected scalable mobile and web products, design systems, and interactive prototypes for global enterprise and startup clients.',
  },
  {
    role: 'Independent Freelance Product & Game UI Designer',
    company: 'Upwork & Fiverr',
    period: '2020 – Present',
    current: true,
    description:
      'Delivering end-to-end mobile apps, SaaS dashboards, Framer/Webflow sites, and 2D/3D game UI kits for international clients on Upwork & Fiverr.',
  },
  {
    role: 'UI/UX Designer',
    company: 'Kardiya Technologies',
    period: 'Sep 2021 – Jun 2022',
    description:
      'Designed the end-to-end user experience and interface system for the Kamel Pay FinTech mobile application.',
  },
  {
    role: 'Graphic Designer',
    company: 'RS Softwire',
    period: 'Oct 2020 – Aug 2021',
    description: 'Crafted brand identities, marketing visuals, and digital UI assets.',
  },
]

export const education = {
  degree: '4-Year Diploma in Communication Design',
  school: 'Karachi School of Art',
  note: 'Accredited via Sindh Board of Technical Education',
}

export const certifications = [
  { name: 'Foundations of User Experience (UX) Design', year: '2022' },
  { name: 'Start the UX Design Process: Empathize, Define, and Ideate', year: '2023' },
  { name: 'Build Wireframes and Low-Fidelity Prototypes', year: '2023' },
  { name: 'Foundations of Project Management', year: '2023' },
  { name: 'Conduct UX Research and Test Early Concepts', year: '2026' },
]
export const certIssuer = 'Google · Coursera'

export const stack = [
  {
    group: 'Design & Prototyping',
    items: ['Figma — Design Systems, Variables, Auto-Layout', 'Adobe XD', 'Framer', 'Webflow'],
  },
  {
    group: 'Motion & 3D / Game Art',
    items: ['Adobe After Effects', 'Blender', 'Adobe Photoshop', 'Adobe Illustrator'],
  },
  {
    group: 'Frontend & AI Workflow',
    items: ['React', 'Tailwind CSS', 'HTML / CSS', 'AI-assisted prototyping — Claude Code, Google AI Studio, Midjourney'],
  },
]

export const principles = [
  { title: 'Every state designed', body: 'Empty, loading, error, success. If engineering has to guess, the design isn’t finished.' },
  { title: 'Systems over screens', body: 'Tokens, variables and components first, so the tenth screen is as consistent as the first.' },
  { title: 'Design that ships', body: 'I speak React and Tailwind, so hand-off is a conversation, not a translation.' },
]

/* ------------------------------------------------------------------ */
/*  Hire                                                               */
/* ------------------------------------------------------------------ */
export const services = [
  { title: 'Product design', body: 'End-to-end UX and UI for mobile apps and web products — from research and flows to polished, developer-ready screens.' },
  { title: 'Design systems', body: 'Figma libraries built on variables and auto-layout, documented and mapped to front-end components.' },
  { title: 'SaaS dashboards', body: 'Data-dense interfaces and onboarding flows that stay readable and convert.' },
  { title: 'Game UI & art', body: 'HUDs, menus, economies and 2D/3D UI kits for casual, simulation and tactical games.' },
  { title: 'Framer & Webflow sites', body: 'Marketing sites designed and built, with motion that feels considered.' },
  { title: 'Team leadership', body: 'Setting up design process, critique and hand-off for growing product teams.' },
]

export const process = [
  { step: '01', title: 'Say hi', body: 'Tell me what you’re building and where you’re stuck. I reply to every message.' },
  { step: '02', title: 'Frame it', body: 'We agree on goals, scope and the few screens that matter most.' },
  { step: '03', title: 'Design it', body: 'Flows, wireframes, then high fidelity — with a system underneath from day one.' },
  { step: '04', title: 'Ship it', body: 'Specs, prototypes and hand-off support until it’s live.' },
]

/* ------------------------------------------------------------------ */
/*  Playground                                                         */
/* ------------------------------------------------------------------ */
export const explorations = [
  { title: 'Karachi Deadlock', kind: 'World concept', tools: 'Blender · Photoshop', bg: '#1D1D1F', fg: '#F6B26B', art: 'city', span: 'md:col-span-2' },
  { title: 'Pirate Bingo', kind: 'Casual game UI', tools: 'Figma · Illustrator', bg: '#F59E0B', fg: '#1D1D1F', art: 'bingo' },
  { title: 'Forest Fusion', kind: 'Puzzle game UI', tools: 'Figma · Photoshop', bg: '#0B6B45', fg: '#D6FF3D', art: 'leaf' },
  { title: 'Bar Tycoon', kind: 'Tycoon HUD', tools: 'Figma · After Effects', bg: '#B93C0A', fg: '#FBFAF7', art: 'bars' },
  { title: 'Motion studies', kind: 'UI micro-interactions', tools: 'After Effects · Framer', bg: '#D6FF3D', fg: '#1D1D1F', art: 'motion' },
  { title: 'AI-assisted prototypes', kind: 'Design → code', tools: 'Claude Code · React · Tailwind', bg: '#E6F0E9', fg: '#0F2E22', art: 'code', span: 'md:col-span-2' },
]

export const palette = [
  { name: 'Ink', hex: '#1D1D1F' },
  { name: 'Lime', hex: '#D6FF3D' },
  { name: 'Leaf', hex: '#0B6B45' },
  { name: 'Forest', hex: '#0F2E22' },
  { name: 'Mint', hex: '#E6F0E9' },
  { name: 'Coral', hex: '#F9452D' },
]

/* ------------------------------------------------------------------ */
/*  Gatekeeper ("/" and "/who")                                        */
/* ------------------------------------------------------------------ */
// TODO(Zeeshan): confirm the "avg. lift" figure and the starting price before going live.
export const gate = {
  serial: 'SZ-0026',
  photo: '/images/zeeshan.jpg',
  statusTitle: 'Syed Zeeshan · UI/UX Design Team Lead',
  metrics: [
    { value: '5+', label: 'years' },
    { value: '15+', label: 'shipped' },
    { value: '40%', label: 'avg. lift' },
  ],
  plansFrom: '$1,999',
  passes: [
    {
      id: 'recruiter',
      n: '01',
      label: 'Recruiter',
      short: 'Recruiter',
      desc: 'The one-minute version: experience, impact, availability.',
      time: '1 min',
      to: '/recruiter',
      tone: 'dark',
    },
    {
      id: 'design-lead',
      n: '02',
      label: 'Design lead',
      short: 'Design lead',
      desc: 'The work itself: case studies, decisions, craft.',
      time: '10+ min',
      to: '/work',
      tone: 'lime',
    },
    {
      id: 'client',
      n: '03',
      label: 'Founder / client',
      short: 'Founder',
      desc: 'Services, process, pricing — and how to start.',
      time: '3 min',
      to: '/hire',
      tone: 'dark',
    },
  ],
}

/* ------------------------------------------------------------------ */
/*  Recruiter ("/recruiter")                                           */
/* ------------------------------------------------------------------ */
// TODO(Zeeshan): drop your CV at public/cv/Syed-Zeeshan-CV.pdf — the download buttons use this path.
export const recruiter = {
  cv: '/cv/Syed-Zeeshan-CV.pdf',
  status: 'Open to Senior Product Design & UI/UX Lead roles',
  where: 'Karachi / Global Remote',
  pitch:
    '5+ years leading end-to-end product architecture, mobile apps, SaaS platforms, and interactive game UI across 15+ shipped digital products. Currently leading UI/UX design & mentoring a 4-designer team at Cubix.',
  metrics: [
    { value: '5+', unit: 'Years', note: 'Commercial UI/UX & Product Design experience', tone: 'dark' },
    { value: '15+', unit: 'Products', note: 'Shipped across iOS, Android, SaaS & Games', tone: 'lime' },
    { value: '4', unit: 'Designers', note: 'Mentored & led in cross-functional agile sprints', tone: 'light' },
    { value: 'Live', unit: 'Apps', note: 'Shipped on Apple App Store & Google Play', tone: 'dark' },
  ],
  facts: [
    { label: 'Current role', value: 'UI/UX Design Team Lead, Cubix' },
    { label: 'Based in', value: 'Karachi, PK (GMT+5)' },
    { label: 'Open to', value: 'Senior Product Designer · UI/UX Lead · Founding Designer' },
    { label: 'Work mode', value: 'Remote, worldwide' },
    { label: 'Replies', value: 'Within 24 hours' },
  ],
  proof: [
    {
      slug: 'wedisphere',
      meta: 'Design Lead · Cubix · Live on iOS & Android',
      outcome:
        'Architected the end-to-end AI wedding industry networking & vendor discovery mobile ecosystem from zero to App Store & Google Play launch.',
      tags: ['Product Architecture', 'Design System', 'iOS & Android'],
    },
    {
      slug: 'kamel-pay',
      meta: 'UI/UX Designer · Kardiya Technologies · FinTech',
      outcome: 'Redesigned corporate payroll, digital wallet, and instant P2P remittance flows with frictionless KYC onboarding.',
      tags: ['FinTech', 'Mobile UX', 'High-Trust Flows'],
    },
    {
      slug: 'american-mahjong',
      meta: 'Lead Game UI/UX Designer · Multiplayer Mobile',
      outcome: 'Authored complete GDD, vertical mobile wireframes, scalable Figma UI system, and 2D tactile game art pipeline.',
      tags: ['Game UI/UX', 'Figma Variables', '2D Art Pipeline'],
    },
  ],
  timeline: [
    {
      role: 'UI/UX Design Team Lead',
      company: 'Cubix',
      period: 'Jan 2026 – Present · Karachi',
      current: true,
      body: 'Directing end-to-end UI/UX architecture across 15+ digital products, running design reviews, assigning sprint deliverables, and mentoring 4 UI/UX designers.',
    },
    {
      role: 'Senior UI/UX Designer',
      company: 'Cubix',
      period: 'Feb 2025 – Dec 2025 · Karachi',
      body: 'Led mobile & web product design, multi-brand Figma component libraries, and developer handoff workflows.',
    },
    {
      role: 'Independent Freelance Product & Game UI Designer',
      company: 'Upwork & Fiverr',
      period: '2020 – Present · Global Remote',
      current: true,
      body: 'Delivered 20+ commercial web, SaaS, Framer/Webflow, and 2D/3D game UI projects for international clients on Upwork & Fiverr.',
    },
    {
      role: 'UI/UX Designer',
      company: 'Kardiya Technologies',
      period: 'Sep 2021 – Jun 2022',
      body: 'Owned mobile UX/UI for the Kamel Pay FinTech app.',
    },
    {
      role: 'Graphic Designer',
      company: 'RS Softwire',
      period: 'Oct 2020 – Aug 2021',
      body: 'Built brand identities, marketing systems, and digital interface assets.',
    },
  ],
  strengths: [
    'End-to-End Product Design',
    'Scalable Design Systems (Figma Variables & Auto-Layout)',
    'Design Team Leadership & Mentorship',
    'Rapid Interactive Prototyping',
    'Developer Handoff & Frontend Fluency (React / Tailwind / Framer)',
  ],
  credentials: [
    { title: '4-Year Diploma in Communication Design', sub: 'Karachi School of Art (SBTE)' },
    { title: 'Google UX Design & Project Management Certifications', sub: 'Coursera, 2022–2026' },
  ],
}
