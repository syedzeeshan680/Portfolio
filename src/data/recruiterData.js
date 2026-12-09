/**
 * Content for /recruiter — the page is a 1:1 structural replica of the reference
 * recruiter page, populated with Syed Zeeshan's profile.
 * Anything marked DRAFT is wording inferred from the CV facts; confirm before sharing.
 */
import { profile } from './portfolioData'

export const rc = {
  greeting: 'Assalam-o-Alaikum,',
  role: 'UI/UX Design Team Lead',
  oneLiner: '5+ years designing mobile apps, SaaS, FinTech & game UI — from product architecture to shipped, developer-ready systems.',
  wins: [
    { value: '5+', label: 'years designing', at: 'since 2020' },
    { value: '15+', label: 'products directed', at: 'Cubix' },
    { value: '4', label: 'designers mentored', at: 'Cubix' },
  ],
  resume: '/cv/Syed-Zeeshan-CV.pdf',
  // Rotating captions at the bottom of the reel.
  captions: ['5+ years', '15+ products shipped', '4 designers led', 'Every state designed'],
  glance: [
    { label: 'Role', value: 'UI/UX Design Team Lead' },
    { label: 'Experience', value: '5+ years' },
    { label: 'Shipped', value: '15+ products' },
    { label: 'Based in', value: 'Karachi · Open to remote' },
    { label: 'Looking for', value: 'A remote product design leadership role' },
  ],
}

/** Weather + clock are for Karachi. */
export const place = { tz: 'Asia/Karachi', tzLabel: 'PKT', lat: 24.8607, lon: 67.0011 }

/* ------------------------------------------------------------------ */
/*  Experience (accordion)                                             */
/* ------------------------------------------------------------------ */
export const orgs = [
  {
    org: 'Cubix',
    initials: 'Cx',
    color: '#1D1D1F',
    role: 'UI/UX Design Team Lead',
    location: 'Karachi',
    years: '2025 – Present',
    current: true,
    roles: [
      { title: 'UI/UX Design Team Lead', when: 'Jan 2026 – Present', body: 'Directing end-to-end UI/UX architecture across 15+ digital products, running design reviews, assigning sprint deliverables, and mentoring 4 UI/UX designers.' },
      { title: 'Senior UI/UX Designer', when: 'Feb 2025 – Dec 2025', body: 'Led mobile & web product design, multi-brand Figma component libraries, and developer handoff workflows.' },
    ],
    projects: ['wedisphere', 'qiklyst'],
  },
  {
    org: 'Freelance',
    initials: 'Fr',
    color: '#0B6B45',
    role: 'Independent Product & Game UI Designer',
    location: 'Global remote',
    years: '2020 – Present',
    current: true,
    roles: [
      { title: 'Product & Game UI Designer', when: '2020 – Present', body: 'Delivered 20+ commercial web, SaaS, Framer/Webflow, and 2D/3D game UI projects for international clients on Upwork & Fiverr.' },
    ],
    projects: ['american-mahjong', 'game-ui-worlds'],
  },
  {
    org: 'Kardiya Technologies',
    initials: 'Kt',
    color: '#0F2E22',
    role: 'UI/UX Designer',
    location: 'Karachi',
    years: '2021 – 2022',
    roles: [
      { title: 'UI/UX Designer', when: 'Sep 2021 – Jun 2022', body: 'Owned mobile UX/UI for the Kamel Pay FinTech app — KYC onboarding, wallet, P2P transfers and remittance.' },
    ],
    projects: ['kamel-pay'],
  },
  {
    org: 'RS Softwire',
    initials: 'RS',
    color: '#B93C0A',
    role: 'Graphic Designer',
    location: 'Karachi',
    years: '2020 – 2021',
    roles: [
      { title: 'Graphic Designer', when: 'Oct 2020 – Aug 2021', body: 'Built brand identities, marketing systems, and digital interface assets.' },
    ],
    projects: [],
  },
]

/* ------------------------------------------------------------------ */
/*  Why the moves (staircase) — DRAFT wording                          */
/* ------------------------------------------------------------------ */
export const movesLead = 'Five steps since 2020. Here’s why I made each move.'
export const moves = [
  { at: 'RS Softwire', initials: 'RS', color: '#B93C0A', when: '2020 – 21', kind: 'Full-time', why: 'Where it started: brand & visual craft', impact: ['Brand', 'identities, marketing & UI assets'], skills: ['Brand identity', 'Marketing visuals', 'UI assets'] },
  { at: 'Freelance', initials: 'Fr', color: '#0B6B45', when: '2020 – now', kind: 'Independent', why: 'Went independent to design for international clients', impact: ['20+', 'commercial projects delivered'], skills: ['Mobile apps', 'SaaS dashboards', 'Game UI kits'] },
  { at: 'Kardiya', initials: 'Kt', color: '#0F2E22', when: '2021 – 22', kind: 'Full-time', why: 'Moved into product: a FinTech app, end to end', impact: ['1', 'FinTech app owned end to end'], skills: ['KYC onboarding', 'Wallet UX', 'Design system'] },
  { at: 'Cubix', initials: 'Cx', color: '#1D1D1F', when: '2025', kind: 'Full-time', why: 'Joined Cubix to design products at scale', impact: ['15+', 'digital products'], skills: ['Design systems', 'Prototyping', 'Dev handoff'] },
  { at: 'Cubix · Lead', initials: 'Cx', color: '#1D1D1F', when: '2026 – now', kind: 'Current', why: 'Promoted to lead the UI design team', impact: ['4', 'designers mentored'], skills: ['Design reviews', 'Sprint planning', 'Mentorship'] },
]
export const nextStep = 'A long-term remote role leading product design — where scope and title match.'

/* ------------------------------------------------------------------ */
/*  Product thinking                                                   */
/* ------------------------------------------------------------------ */
export const thinking = {
  lead: 'Happy paths are easy. The work is in the empty states, the failed payment, the slow network and the second-time user — so I design those first.',
  cards: [
    { k: 'Empty', title: 'Every state designed', body: 'Empty, loading, error, success — before hand-off, so engineering never has to guess.' },
    { k: 'Scale', title: 'Systems over screens', body: 'Variables, tokens and components first, so the tenth screen is as consistent as the first.' },
    { k: 'Trust', title: 'Trust is a material', body: 'On money flows, every review screen and receipt earns or loses the user’s confidence.' },
    { k: 'Ship', title: 'Design that ships', body: 'I speak React & Tailwind, so hand-off is a conversation, not a translation.' },
  ],
}

/* ------------------------------------------------------------------ */
/*  Skills / education / credentials                                  */
/* ------------------------------------------------------------------ */
export const skills = [
  { group: 'Product design', icon: 'product', items: ['End-to-end product design', 'UX architecture', 'User flows', 'Wireframing', 'High-fidelity UI', 'Interactive prototyping', 'Usability thinking'] },
  { group: 'Design systems', icon: 'system', items: ['Figma variables', 'Auto-layout', 'Component libraries', 'Multi-brand tokens', 'Documentation', 'Developer handoff'] },
  { group: 'Leadership', icon: 'lead', items: ['Design team leadership', 'Mentorship', 'Design reviews', 'Sprint planning', 'Task assignment'] },
  { group: 'Motion, 3D & game art', icon: 'motion', items: ['After Effects', 'Blender', 'Photoshop', 'Illustrator', 'HUD & game economy UI', 'GDD'] },
  { group: 'Code & AI workflow', icon: 'code', items: ['React', 'Tailwind CSS', 'HTML / CSS', 'Framer', 'Webflow', 'Claude Code', 'Google AI Studio', 'Midjourney'] },
]

export const education = {
  years: '4-year programme',
  degree: 'Diploma in Communication Design',
  field: 'Communication Design',
  school: 'Karachi School of Art',
  note: 'Accredited via Sindh Board of Technical Education',
}

export const certs = {
  ux: [
    { year: '2022', title: 'Foundations of User Experience (UX) Design', issuer: 'Google · Coursera' },
    { year: '2023', title: 'Start the UX Design Process: Empathize, Define, and Ideate', issuer: 'Google · Coursera' },
    { year: '2023', title: 'Build Wireframes and Low-Fidelity Prototypes', issuer: 'Google · Coursera' },
    { year: '2026', title: 'Conduct UX Research and Test Early Concepts', issuer: 'Google · Coursera' },
  ],
  pm: [{ year: '2023', title: 'Foundations of Project Management', issuer: 'Google · Coursera' }],
}

/* ------------------------------------------------------------------ */
/*  Impact — teams → case studies                                      */
/* ------------------------------------------------------------------ */
export const teams = [
  { name: 'Cubix', initials: 'Cx', color: '#1D1D1F', role: 'UI/UX Design Team Lead · 2025 – Present', slugs: ['wedisphere', 'qiklyst'] },
  { name: 'Kardiya', initials: 'Kt', color: '#0F2E22', role: 'UI/UX Designer · 2021 – 2022', slugs: ['kamel-pay'] },
  { name: 'Freelance', initials: 'Fr', color: '#0B6B45', role: 'Product & Game UI Designer · 2020 – Present', slugs: ['american-mahjong', 'game-ui-worlds'] },
]

/** The sentences that scroll sideways between sections. */
export const pathSentence = [
  'Every role',
  { s: 'added scope', tone: 'lime', rot: -2, sub: { s: 'every time', tone: 'leaf', rot: 4 } },
  '— from',
  { s: 'graphic design', tone: 'mint', rot: 2 },
  'to',
  { s: 'FinTech', tone: 'leaf', rot: -1.5 },
  'to',
  { s: 'leading a team', tone: 'forest', rot: 2 },
  { curve: true },
  'one',
  { wobble: 'step' },
  'at a time.',
]
export const impactSentence = [
  'Pick a',
  { s: 'team', tone: 'mint', rot: -2 },
  'then a',
  { s: 'project', tone: 'lime', rot: 2, sub: { s: 'real screens', tone: 'forest', rot: -4 } },
  { curve: true },
  'and see what',
  { wobble: 'changed' },
  'for its',
  { s: 'users.', tone: 'leaf', rot: -1.5 },
]

export const contact = {
  email: profile.email,
  phone: profile.phone,
  phoneHref: profile.phoneHref,
}
