import { asset } from './base'
// Copy for the whole site. Layout and structure come from the Figma file "Remy Portfolio".

/** Contact links. */
export const LINKS = {
  email: 'mailto:remyngatia@gmail.com',
  linkedin: 'https://www.linkedin.com/',
  youtube: 'https://www.youtube.com/',
  cv: asset('/Remy-Ngatia-CV.pdf'),
}

export type Gradient = 'blue' | 'green' | 'indigo' | 'orange' | 'soft'

export type CaseSlug = 'safaricom-ai' | 'safaricom-consumer' | 'im-bank' | 'leadership' | 'oneapp' | 'circle-studio' | 'sixty' | 'her-bible'

export interface Chapter {
  n: number
  word: string
  wordX: number
  pill: string
  title: string
  org: string
  body: string
  footer: string
  /** y position of the milestone card on the 900px tall desktop road */
  cardTop: number
  /** Story page (chapters 1 to 4) or case study (5 to 9) */
  story?: number
  caseSlug?: CaseSlug
}

export const CHAPTERS: Chapter[] = [
  { n: 1, word: 'BEGIN', wordX: 400.5, pill: 'DUBAI', title: 'Where it started', org: 'SAE Institute Dubai', body: 'BA in Interactive Animation: motion, storytelling and the craft of making things move.', footer: 'BA · SAE DUBAI', cardTop: 203, story: 1 },
  { n: 2, word: 'CRAFT', wordX: 1023, pill: '2014 → 2017', title: 'Art Director & Product Designer', org: 'WPP Scangroup · Mazakworld', body: 'Agency years: brands, campaigns and my first digital products.', footer: 'AGENCY', cardTop: 480, story: 2 },
  { n: 3, word: 'BERLIN', wordX: 1614.5, pill: '2017 → 2019', title: 'Product Design Lead', org: 'Don’t Be Silent · Berlin', body: 'Led product design in Berlin while completing an MA in Strategic Design at SRH.', footer: 'MA · SRH BERLIN', cardTop: 203, story: 3 },
  { n: 4, word: 'PRODUCT', wordX: 2114.5, pill: '2019 → 2020', title: 'Head of Products & Innovation Advisor', org: 'Contractor and advisor', body: 'Product strategy for Qhala, Microsoft and UBA Bank, and agent workflows that cut task time by 35%.', footer: '−35% TASK TIME', cardTop: 480, story: 4 },
  { n: 5, word: 'BANKING', wordX: 2781.5, pill: '2020 → 2024', title: 'Design & Research Lead', org: 'I&M Bank Kenya', body: 'Rebuilt digital banking journeys with service blueprints, research and short term digital lending.', footer: '+25% CROSS SELL', cardTop: 186, caseSlug: 'im-bank' },
  { n: 6, word: 'LEAD', wordX: 3651.5, pill: '2020 → 2024', title: 'The Product Development Framework', org: 'I&M Bank Kenya', body: 'One way of shipping for 7 squads: sprint cadence, delivery governance and outcome tracking.', footer: '7 SQUADS', cardTop: 480, caseSlug: 'leadership' },
  { n: 7, word: 'AI', wordX: 4480, pill: '2024 → 2026', title: 'Lead UX & Design Research, AI Adoption', org: 'Safaricom PLC', body: 'Designed AI agents for 8,000+ employees at 99.9% uptime, saving 10,000+ hours.', footer: '−40% MANUAL WORK', cardTop: 180, caseSlug: 'safaricom-ai' },
  { n: 8, word: 'SCALE', wordX: 4868.5, pill: '2024 → 2026', title: 'MySafaricom, ZiiDi and S‑Hook', org: 'Safaricom PLC', body: 'Consumer money products for 50M+ customers: a stock market inside M‑PESA, a KES 4B fund and a youth platform.', footer: '50M+ CUSTOMERS', cardTop: 480, caseSlug: 'safaricom-consumer' },
  { n: 9, word: 'TEAMS', wordX: 5524.5, pill: 'NOW', title: 'Leading teams that ship', org: 'Safaricom · I&M Bank', body: 'Budgets of KES 400M+, sprint velocity up 25%, and designers and researchers grown into leads.', footer: '+25% VELOCITY', cardTop: 209, caseSlug: 'leadership' },
]

export const DESTINATION = {
  eyebrow: 'NEXT STOP',
  title: 'Head of UX or Chief, on your team?',
  body: 'I build the research, design and product practice that ships to millions. I am on a career break since August 2026 and ready for the next team.',
}

export interface Story {
  n: number
  word: string
  eyebrow: string
  title: string
  org: string
  body: string
  facts: string[]
  media: { place: string; note: string } | { src: string; caption: string } | { gallery: { src: string; caption: string }[]; clients?: string[] }
  link?: { label: string; href: string }
}

export const STORIES: Story[] = [
  { n: 1, word: 'BEGIN', eyebrow: 'CHAPTER 01 · DUBAI', title: 'Where it started', org: 'SAE Institute Dubai', body: 'I studied Interactive Animation at SAE Institute in Dubai. Animation taught me timing, story and how movement explains what a screen is doing. I still design interfaces the way I learned to plan a scene: what the viewer needs to see first, and what happens next.', facts: ['BA Interactive Animation', 'SAE Institute Dubai', 'Motion and storytelling'], media: { place: 'Dubai', note: 'Where motion became a craft' }, link: { label: 'SAE Institute Dubai', href: 'https://dubai.sae.edu' } },
  { n: 2, word: 'CRAFT', eyebrow: 'CHAPTER 02 · 2014 → 2017', title: 'Art Director & Product Designer', org: 'WPP Scangroup · Mazakworld', body: 'At WPP Scangroup and Mazakworld I art directed campaigns for some of the biggest brands in Kenya: Coca‑Cola, Safaricom, KCB Bank, Equity Bank and Britam Insurance. I also designed my first digital products. Agency life taught me to work fast, defend an idea with evidence and design for the business goal behind every brief.', facts: ['Art direction', 'Brand campaigns', 'First digital products'], media: { gallery: [{ src: asset('/assets/ads.jpg'), caption: 'Print campaigns from the agency years: Del Monte, Jambojet, NIC Bank, Shell and the Business Registration Service.' }], clients: ['Coca‑Cola', 'Safaricom', 'KCB Bank', 'Equity Bank', 'Britam'] } },
  { n: 3, word: 'BERLIN', eyebrow: 'CHAPTER 03 · 2017 → 2019', title: 'Product Design Lead', org: 'Don’t Be Silent · Berlin', body: 'In Berlin I led product design at Don’t Be Silent, a social cause campaign against hate speech towards refugees, and steered an international squad through a platform turnaround, taking rough wireframes to polished web frontends that lifted engagement and adoption. At the same time I completed an MA in Strategic Design at SRH Berlin, where human centred design became my method. I also presented a sustainability concept to Coca‑Cola, and my thesis asked how mobile technology could improve financial services in Kenya, a question I have been answering in practice ever since.', facts: ['MA Strategic Design', 'SRH Berlin', 'Platform turnaround'], media: { gallery: [{ src: asset('/assets/dbs-team.jpg'), caption: 'Don’t Be Silent: a campaign against hate speech towards refugees.' }, { src: asset('/assets/dbs-brand.jpg'), caption: 'The Don’t Be Silent identity.' }, { src: asset('/assets/coke-briefing.jpg'), caption: 'Presenting a sustainability concept to Coca‑Cola in Berlin.' }] }, link: { label: 'SRH University', href: 'https://www.srh-university.de/en/' } },
  { n: 4, word: 'PRODUCT', eyebrow: 'CHAPTER 04 · 2019 → 2020', title: 'Head of Products & Innovation Advisor', org: 'IDAR Tech · Consultant', body: 'I worked as a contractor and advisor for Qhala, Microsoft and UBA Bank, through IDAR Tech and The Boardroom HQ. I tied service blueprints directly to business results, turned research on large customer datasets into clear product backlogs, and designed agent workflows that cut task time on enterprise tools by 35%.', facts: ['Qhala', 'Microsoft', 'UBA Bank', '−35% task time'], media: { src: asset('/assets/idar-about.jpg'), caption: 'The IDAR website: helping clients understand what IDAR does.' } },
]

export interface WorkCardData {
  slug: CaseSlug
  tags: string[]
  title: string
  body: string
  stat: string
  gradient?: Gradient
  image?: string
}

export const WORK: Record<CaseSlug, WorkCardData> = {
  'safaricom-ai': { slug: 'safaricom-ai', tags: ['Agentic AI', 'LLM · Google ADK'], title: 'Designing AI agents for 8,000 Safaricom employees', body: 'Research led agent workflows on LLM and Google ADK stacks, with evaluation frameworks for conversational and identity automation at 99.9% uptime.', stat: '−40% manual work  ·  10k+ hours saved', gradient: 'blue' },
  'safaricom-consumer': { slug: 'safaricom-consumer', tags: ['Consumer', 'Fintech'], title: 'MySafaricom, ZiiDi and S‑Hook: money products for 50M+ customers', body: 'ZiiDi Trader puts the Nairobi stock market inside M‑PESA. Alongside it: the ZiiDi savings engine, a youth platform for 2.5M early adopters and MySafaricom journeys.', stat: '50M+ customers  ·  KES 4B fund', gradient: 'green' },
  'im-bank': { slug: 'im-bank', tags: ['Banking', 'Service design'], title: 'Rebuilding a bank’s digital journeys', body: 'Onboarding, service blueprints and short term digital lending at I&M Bank, from research to launch.', stat: '+25% cross sell  ·  MSK Award 2023', image: asset('/assets/im-app.png') },
  leadership: { slug: 'leadership', tags: ['Leadership', 'Operating model'], title: 'Leading teams that ship', body: 'The Product Development Framework for 7 squads, KES 400M+ budgets, and how I grow designers and researchers into leads.', stat: '7 squads  ·  +25% velocity', gradient: 'indigo' },
  oneapp: { slug: 'oneapp', tags: ['OneApp', 'Consumer', 'Payments'], title: 'OneApp Lifestyle: find it, book it, pay for it', body: 'A lifestyle app for Kenya: events, tables, classes and trips in one place, with its own wallet and Leo, a concierge that asks before it spends.', stat: 'iPhone and web  ·  Live on the App Store', image: asset('/assets/projects/oneapp-cover.webp') },
  'circle-studio': { slug: 'circle-studio', tags: ['Circle Studio', 'Business tools', 'Credit score'], title: 'OneApp Circle Studio: business tools that build a credit score', body: 'The business side of OneApp. Venues, studios and creators take bookings, sell tickets and get paid, and their sales build a credit record they can see.', stat: '12 kinds of business  ·  Free to start', image: asset('/assets/projects/circle-cover.webp') },
  sixty: { slug: 'sixty', tags: ['Sixty', 'Habits', 'iPhone'], title: 'Sixty: build a habit by doing it 60 times', body: 'A habit builder with one big circle. Hold it when you have done the thing, and watch a journey of eight places light up.', stat: '60 times  ·  8 places', image: asset('/assets/projects/sixty-cover.webp') },
  'her-bible': { slug: 'her-bible', tags: ['Her Bible', 'Faith', 'Content'], title: 'Her Bible: the women of the Bible, one minute at a time', body: 'A quote each day, 83 short stories and a private journal, matched to what today needs: courage, peace, hope or rest.', stat: '83 stories  ·  14 themes', image: asset('/assets/projects/herbible-cover.webp') },
}

/** My own products, in the order the Projects page shows them. */
export const PROJECTS: CaseSlug[] = ['oneapp', 'circle-studio', 'sixty', 'her-bible']

export const HOME = {
  eyebrow: 'Head of UX & Product  ·  Nairobi  ·  Open to remote',
  intro: '12 years across fintech, banking and telecoms. Most recently I led UX and design research for AI adoption at Safaricom, where our products reach 50M+ customers, and I still prototype myself.',
  metrics: [
    { value: '50M+', label: 'Safaricom customers reached' },
    { value: '−40%', label: 'manual work, via AI agent workflows' },
    { value: 'KES 4B', label: 'ZiiDi fund grown' },
    { value: 'MSK 2023', label: 'Best New Product award' },
  ],
  experience: [
    { years: '2024 to 2026', role: 'Lead UX & Design Research, AI Adoption', company: 'Safaricom PLC' },
    { years: '2020 to 2024', role: 'Design & Research Lead', company: 'I&M Bank Kenya' },
    { years: '2019 to 2020', role: 'Head of Products & Innovation Advisor', company: 'Qhala · Microsoft · UBA Bank' },
    { years: '2017 to 2019', role: 'Product Design Lead', company: 'Don’t Be Silent, Berlin' },
    { years: '2014 to 2017', role: 'Art Director & Product Designer', company: 'WPP Scangroup · Mazakworld' },
  ],
  education: 'MA Strategic Design (Human Centred Design), SRH Berlin   ·   BA Interactive Animation, SAE Institute Dubai',
}

// ---------- Case studies ----------

export type Block =
  | { type: 'section'; eyebrow: string; heading: string; body: string }
  | { type: 'media'; placeholder?: string; caption: string; gradient?: Gradient; src?: string; fit?: 'cover' | 'contain' }
  | { type: 'stage'; src: string; caption: string; width: number; height: number; stageHeight: number }
  | { type: 'screens'; srcs: string[]; caption: string; phone?: boolean }
  | { type: 'principles'; items: { n: string; title: string; body: string }[] }
  | { type: 'diagram'; name: DiagramName; caption: string }
  | { type: 'photos'; items: { src: string; alt: string }[]; caption: string }

export type DiagramName =
  | 'pdf' | 'roles' | 'innovation' | 'roadmap' | 'kpi'
  | 'workshop' | 'validation' | 'insight' | 'blueprint' | 'agent' | 'ziidi' | 'squad' | 'budget' | 'cards' | 'credit'

export interface CaseStudy {
  slug: CaseSlug
  /** Stop on the journey. My own products have none and live on the Projects page. */
  chapter?: number
  links?: { label: string; href: string }[]
  tags: string[]
  title: string
  intro: string
  meta: { label: string; value: string }[]
  hero?: { caption: string; placeholder?: string; gradient?: Gradient; src?: string; fit?: 'cover' | 'contain' }
  metrics: { value: string; label: string }[]
  blocks: Block[]
  next: CaseSlug
}

const s = (eyebrow: string, heading: string, body: string): Block => ({ type: 'section', eyebrow, heading, body })


export const CASES: Record<CaseSlug, CaseStudy> = {
  'safaricom-ai': {
    slug: 'safaricom-ai', chapter: 7,
    tags: ['Agentic AI', 'LLM · Google ADK', 'Enterprise'],
    title: 'Designing AI agents for 8,000 Safaricom employees',
    intro: 'Safaricom’s internal teams ran on manual, repetitive workflows. I led the research and experience design for AI agent workflows built on LLM and Google ADK stacks, and set up the frameworks we used to evaluate them.',
    meta: [
      { label: 'Role', value: 'Lead UX & Design Research, AI Adoption' },
      { label: 'Company', value: 'Safaricom PLC' },
      { label: 'Timeline', value: '2024 to 2026' },
      { label: 'Team', value: 'Research, design, engineering, operations' },
      { label: 'Stack', value: 'LLM · Google ADK' },
    ],
    metrics: [
      { value: '−40%', label: 'manual operational overhead' },
      { value: '10,000+', label: 'hours saved a year' },
      { value: '8,000+', label: 'employees served' },
      { value: '99.9%', label: 'uptime maintained' },
    ],
    blocks: [
      s('01 · The problem', 'Manual work was slowing 8,000 people down', 'Employees spent hours every week on repetitive, rule based tasks: checking identities, routing requests and moving data between systems. Customer experience research showed where the time went and which steps an agent could safely take over.'),
      s('02 · My role', 'Leading research and design for AI adoption', 'I owned the research agenda and the experience design of the agent workflows, and managed the UX, technical research and journey innovation budget of KES 400M+. I worked side by side with engineering, security and operations, so every agent shipped with a clear owner.'),
      s('03 · Research', 'What we learned about trust', 'People trusted an agent when they could see what it was about to do, why, and with which data. They wanted to stay in charge of anything that touched money, identity or a customer, and they wanted a quick way to step back in.'),
      s('04 · Design', 'Designing how the agent behaves', 'Three rules decided when the agent acts, what it shows, and how people take back control.'),
      { type: 'principles', items: [
        { n: '01', title: 'Show what it did', body: 'Every action comes with a short receipt: what the agent did, the data it used and how to undo it.' },
        { n: '02', title: 'Keep a human path', body: 'When the agent is unsure, it stops and hands the case to a person with the full context attached, so nobody starts from zero.' },
        { n: '03', title: 'Automate step by step', body: 'Tasks begin as suggestions a person approves. Only once quality holds over time do they run on their own.' },
      ] },
      { type: 'diagram', name: 'agent', caption: 'How a task moves through an agent, and the moments a person stays in the loop.' },
      s('05 · Evaluation', 'Measuring agents before scaling them', 'I set up evaluation frameworks for the conversational and identity automation platforms, so we judged agent quality on evidence before rolling out further: task success, how often a case went back to a person, and how accurate each answer was. The platforms kept 99.9% uptime throughout.'),
      s('06 · Outcome', 'What changed', 'Agent workflows cut manual operational overhead by 40% and save more than 10,000 hours a year across 8,000+ employees. That time now goes to work that needs judgement.'),
      s('07 · Reflection', 'What I’d do next', 'I would bring frontline staff into evaluation even earlier. The best test cases came from the people doing the work, and agentic products earn trust one visible, reversible step at a time.'),
    ],
    next: 'safaricom-consumer',
  },
  'safaricom-consumer': {
    slug: 'safaricom-consumer', chapter: 8,
    tags: ['Consumer', 'Fintech', 'Investing'],
    title: 'MySafaricom, ZiiDi and S‑Hook: money products for 50M+ customers',
    intro: 'Consumer products at national scale: ZiiDi Trader, which brings the Nairobi stock market into M‑PESA, the ZiiDi savings engine that grew to KES 4B, a youth platform launched to 2.5M early adopters, and MySafaricom journeys for more than 50 million customers.',
    meta: [
      { label: 'Role', value: 'Lead UX & Design Research' },
      { label: 'Company', value: 'Safaricom PLC' },
      { label: 'Timeline', value: '2024 to 2026' },
      { label: 'Team', value: 'Research, design, product, engineering' },
      { label: 'Scope', value: 'Investing, savings, youth, MySafaricom' },
    ],
    metrics: [
      { value: '50M+', label: 'Safaricom customers' },
      { value: 'KES 4B', label: 'ZiiDi fund portfolio' },
      { value: '2.5M+', label: 'S‑Hook early adopters' },
      { value: 'KES 400M+', label: 'UX & research budget' },
    ],
    blocks: [
      s('01 · The challenge', 'Designing for 50 million customers', 'Safaricom reaches more than 50 million customers, and MySafaricom carries M‑PESA revenue lines, so every change lands with a huge, varied audience: first time smartphone users, small traders and seasoned investors on the same screen. The job was to make serious money tools feel simple.'),
      s('02 · ZiiDi Trader', 'Bringing the stock market into M‑PESA', 'ZiiDi Trader lets anyone buy and sell shares listed on the Nairobi Securities Exchange from inside M‑PESA, a few shares at a time. I shaped the experience around the three questions every new investor asks: what is my money worth, what is moving today, and how do I buy?'),
      { type: 'diagram', name: 'ziidi', caption: 'ZiiDi Trader: home, trade and portfolio. Live market data from the app, recreated here.' },
      { type: 'principles', items: [
        { n: '01', title: 'Value first', body: 'Home opens on what your portfolio is worth and how it moved today, with one tap to hide the number in public.' },
        { n: '02', title: 'A market you can scan', body: 'Trade lists every security with gainers, losers, volume and turnover filters, plus a personal watchlist one tap away.' },
        { n: '03', title: 'No surprises', body: 'Portfolio shows available and actual units side by side, so a pending order never looks like missing money.' },
      ] },
      s('03 · ZiiDi savings', 'A savings and investment engine', 'I designed the saving and investment engine for the ZiiDi money market fund, which grew the digital financial portfolio to KES 4B. Small, flexible deposits and visible daily growth made investing feel safe for first time savers.'),
      s('04 · S‑Hook', 'Launching a youth platform to 2.5M early adopters', 'I led the human centred strategy, experience design and launch of S‑Hook, a platform made for young customers that reached more than 2.5 million early adopters. We designed with young people, not just for them, testing language, tone and rewards in their own settings.'),
      s('05 · MySafaricom', 'Journeys that serve M‑PESA', 'I led the 2026 journey updates for the MySafaricom App, using research to find where people hesitated, dropped off or called for help, and simplifying those steps first. I also designed acquisition experiences for Safaricom Emerald, the premium digital tier.'),
      s('06 · Outcome', 'What changed', 'More than 50 million customers reached through updated journeys, a stock market that fits in M‑PESA, a KES 4B ZiiDi fund and 2.5 million S‑Hook early adopters.'),
      s('07 · Reflection', 'What I’d do next', 'Scale rewards restraint. The best changes we shipped removed a step, a word or a doubt. Next, I would test with first time investors even earlier, before a single screen is drawn.'),
    ],
    next: 'im-bank',
  },
  'im-bank': {
    slug: 'im-bank', chapter: 5,
    tags: ['Banking', 'Service design', 'Lending'],
    title: 'Rebuilding a bank’s digital journeys',
    intro: 'I&M Bank’s digital platform had fallen behind the younger customers it wanted to reach. I led design research and the redesign of its digital journeys, onboarding and short term lending products, from first interview to launch.',
    meta: [
      { label: 'Role', value: 'Design & Research Lead' },
      { label: 'Company', value: 'I&M Bank Kenya' },
      { label: 'Timeline', value: '2020 to 2024' },
      { label: 'Team', value: '7 squads · 5 direct reports' },
      { label: 'Budget', value: 'KES 300M+ a year' },
    ],
    hero: { src: asset('/assets/im-building.png'), fit: 'cover', caption: 'I&M Bank’s redesigned digital channels.' },
    metrics: [
      { value: '+25%', label: 'cross sell uplift' },
      { value: '+15%', label: 'retail loan book' },
      { value: '+40%', label: 'transaction performance' },
      { value: 'MSK 2023', label: 'Best New Product' },
    ],
    blocks: [
      s('01 · The problem', 'An outdated platform losing young customers', 'The platform looked and felt dated, it was out of step with the younger, digital first customers the bank wanted to win, and too many people gave up halfway through onboarding.'),
      { type: 'stage', src: asset('/assets/im-app.png'), caption: 'The redesigned app: welcome and savings screens.', width: 433.844, height: 648, stageHeight: 760 },
      s('02 · My role', 'Leading research and design across 7 squads', 'I led design research and the rebuild of digital journeys, onboarding and service blueprints, with 5 direct reports and an annual design budget of KES 300M+.'),
      s('03 · Research', 'Understanding customers in their own context', 'Through interviews, observation and fieldwork we built personas covering customers’ motivations, frustrations and the apps they already used. Three insights changed the design: people wanted one view of everything they held with the bank, clear fees before they committed, and far fewer details asked up front.'),
      { type: 'stage', src: asset('/assets/im-persona.png'), caption: 'An example persona from field research: motivations, frustrations and the apps they already use.', width: 1168, height: 624.282, stageHeight: 736.282 },
      { type: 'diagram', name: 'workshop', caption: 'From a customer journey workshop on credit cards with product, cards and service teams.' },
      { type: 'diagram', name: 'validation', caption: 'Every idea answered five questions before it reached a business case.' },
      s('04 · Define', 'Mapping journeys and service blueprints', 'Stakeholder maps, journey maps and service blueprints, underpinned by information architecture, showed exactly where journeys broke and what to fix first.'),
      { type: 'diagram', name: 'insight', caption: 'Making sense of findings: from scattered insights to clear journeys.' },
      s('05 · Design system', 'One system for every channel', 'A design system that served the brand and kept the design team consistent across every channel.'),
      { type: 'media', src: asset('/assets/im-type.png'), fit: 'contain', caption: 'Type scale and text styles from the I&M design system.' },
      s('06 · Lending', 'Short term digital lending', 'I led UX strategy and product delivery for short term retail lending, which grew the retail loan book 15% and won Best New Product at the MSK Awards 2023. All work stayed compliant with Central Bank of Kenya guidelines, data protection and AML law.'),
      { type: 'diagram', name: 'blueprint', caption: 'The service blueprint behind instant loans, with the open questions we had to close.' },
      { type: 'screens', srcs: Array.from({ length: 9 }, (_, i) => asset(`/assets/im-screen-${i + 1}.png`)), caption: 'Screens explored during ideation: onboarding, accounts, savings, lending and cards. Scroll sideways to see them all →' },
      s('07 · Outcome', 'What changed', 'Cross sell up 25%, transaction performance across P2P, B2C and C2B up 40%, the retail loan book up 15%, and an MSK Award for Best New Product. The bank closed FY 2023 with a KES 11.6B profit, with digital lending part of that story.'),
    ],
    next: 'leadership',
  },
  leadership: {
    slug: 'leadership', chapter: 6,
    tags: ['Leadership', 'Operating model', 'Agile'],
    title: 'Leading teams that ship',
    intro: 'How I set teams up to ship: the Product Development Framework I wrote at I&M Bank, and how I ran delivery, budgets and team growth at Safaricom.',
    meta: [
      { label: 'Roles', value: 'Design & Research Lead, then Lead UX at Safaricom' },
      { label: 'Scope', value: '7 squads · 5 direct reports' },
      { label: 'Budgets', value: 'KES 300M+ to 400M+ a year' },
      { label: 'Timeline', value: '2020 to 2026' },
      { label: 'Methods', value: 'Agile · Design thinking' },
    ],
    // No hero image here: the innovation process is shown once, as the diagram in section 03.
    metrics: [
      { value: '7', label: 'squads on one framework' },
      { value: '5', label: 'direct reports' },
      { value: '+25%', label: 'sprint velocity at Safaricom' },
      { value: 'KES 400M+', label: 'annual budget managed' },
    ],
    blocks: [
      s('01 · The problem', 'Squads shipping in different ways', 'Every squad ran its own way. Sprint lengths varied, ownership blurred between product, design and engineering, and nobody tracked whether a release moved the numbers it promised to move.'),
      s('02 · The framework', 'The Product Development Framework', 'I wrote a framework that standardised sprint intervals, technical delivery governance and outcome monitoring across 7 cross functional squads. It combines Agile delivery with design thinking, so discovery and delivery run side by side.'),
      { type: 'diagram', name: 'pdf', caption: 'The framework every squad used, from steering committee to app store.' },
      { type: 'diagram', name: 'roles', caption: 'A single page guide to what each stage owns.' },
      s('03 · Cadence', 'Running the product rhythm', 'Discovery, requirements, sprint reviews and launch readiness on a fixed rhythm. Every two weeks squads groomed, planned and demoed; every quarter we reviewed outcomes against the roadmap and reset priorities. At Safaricom this approach lifted sprint velocity 25% while keeping work aligned with design standards.'),
      { type: 'diagram', name: 'innovation', caption: 'How new ideas moved from a problem worth solving to a solution worth building.' },
      { type: 'diagram', name: 'roadmap', caption: 'Delivery cadence for the digital lending launch on OTG Personal Banking.' },
      s('04 · Innovation squad', 'Building an innovation squad for a bank', 'I helped turn a bank’s innovation hub of 33 people into a structured squad model. The plan grew it to 64: twelve hires asked for by the chapter leads, a new nine person squad building native apps for branch tablets, and ten specialist partners on the business banking platform. Design, engineering, product and agile worked as chapters across seven delivery teams.'),
      { type: 'diagram', name: 'squad', caption: 'Roles in each squad of the innovation hub, from the annual plan. Names and the bank are not shown.' },
      s('05 · Hub budget', 'Funding the year', 'I shaped the annual plan with the chapter leads and finance: KES 206.4M, two thirds of it on people. The rest paid for tools and platforms, a dedicated budget for experiments and go to market, and the rituals that keep a hub learning, from weekly lunch and learns to Innovation Week.'),
      { type: 'diagram', name: 'budget', caption: 'The hub’s annual budget, line by line, in KES millions. From the plan itself; the bank, people and vendors are not named.' },
      s('06 · Toolkit', 'A shared toolkit for strategic design', 'To make design thinking a daily habit rather than a workshop event, I built a deck of 44 strategic design cards. Each card is one method, from interviews and empathy maps to future scenarios and LEGO serious play, so any squad can pick the right tool for the moment.'),
      { type: 'diagram', name: 'cards', caption: 'A selection from the 44 card Strategic Design Tools deck. Hover or tap a card to see when to use it.' },
      { type: 'photos', items: [{ src: asset('/assets/workshop-wall.jpg'), alt: 'A wall of method cards arranged as mindset, principles, methods and tools' }, { src: asset('/assets/workshop-board.jpg'), alt: 'Method cards pinned along a double diamond' }], caption: 'Design thinking workshops: mapping mindset, principles, methods and tools.' },
      s('07 · Budgets and hiring', 'Planning money and people against outcomes', 'I planned budgets and resourcing against outcomes, from KES 300M+ a year at I&M Bank to KES 400M+ at Safaricom, and hired for the skills each project needed.'),
      s('08 · Growing people', 'Growing designers and researchers', 'Clear KPIs, regular mentoring and progress tracking for each person on the team, with a weighted scorecard that tied individual goals to product outcomes.'),
      { type: 'diagram', name: 'kpi', caption: 'The scorecard tied each person’s goals to product outcomes. Names removed.' },
      s('09 · Reflection', 'What I’d do next', 'I would share the framework earlier and let squads shape it. The rules people help write are the ones they keep, and leading at scale is mostly about making good decisions easy to repeat.'),
    ],
    next: 'oneapp',
  },
  oneapp: {
    slug: 'oneapp',
    tags: ['Consumer', 'Payments', 'AI concierge'],
    title: 'OneApp Lifestyle: find it, book it, pay for it',
    intro: 'A night out in Nairobi can take five apps and a few phone calls. OneApp Lifestyle puts finding something to do, booking it and paying for it in one place.',
    meta: [
      { label: 'Role', value: 'Product, design and build' },
      { label: 'Company', value: 'DINARO' },
      { label: 'Timeline', value: '2026 to now' },
      { label: 'Platforms', value: 'iPhone · Web, also used on Android' },
      { label: 'Status', value: 'Live on the App Store' },
    ],
    links: [{ label: 'App Store', href: 'https://apps.apple.com/app/id6758300910' }, { label: 'Website', href: 'https://www.oneapplifestyle.com' }],
    hero: { src: asset('/assets/projects/oneapp-cover.webp'), fit: 'cover', caption: 'Home, Discover and the wallet.' },
    metrics: [
      { value: '1', label: 'app to find, book and pay' },
      { value: '5', label: 'ways to pay: M‑Pesa, card, bank, crypto, Apple Pay' },
      { value: 'Offline', label: 'tickets still open at the gate' },
      { value: 'You', label: 'confirm every booking and payment' },
    ],
    blocks: [
      s('01 · The problem', 'Plans fall apart between apps', 'You see an event on social media, buy the ticket somewhere else, book the table by phone and pay by M‑Pesa. Each step asks for the same details again, and each one is a place to give up.'),
      s('02 · The product', 'One place for the whole plan', 'OneApp covers concerts and movies, restaurant tables, padel, Pilates and fitness classes, salons, coaches, flights and trips. The same steps repeat everywhere: choose, check the details, pick how to pay. Learn it once and you can book anything.'),
      { type: 'screens', phone: true, srcs: Array.from({ length: 5 }, (_, i) => asset(`/assets/projects/oneapp-${i + 1}.webp`)), caption: 'OneApp Lifestyle on iPhone: home, Discover, an event, the wallet and sending money. Scroll sideways to see them all →' },
      s('03 · Leo', 'A concierge that asks first', 'Leo plans an evening and gets each booking and payment ready. Nothing goes through until you confirm.'),
      { type: 'principles', items: [
        { n: '01', title: 'You confirm', body: 'Leo prepares, you decide. No booking or payment happens without a yes.' },
        { n: '02', title: 'One way to pay', body: 'The same Pay with sheet appears everywhere, so paying for a flight feels like paying for a coffee.' },
        { n: '03', title: 'Works at the gate', body: 'Tickets are kept in the app and open without a connection, where it matters most.' },
      ] },
      s('04 · Two sides', 'Businesses are part of it', 'Venues, studios, travel operators and creators join as Circles and run their side from Circle Studio. Booking requests also reach them on WhatsApp, so there is no new software to install.'),
    ],
    next: 'circle-studio',
  },
  'circle-studio': {
    slug: 'circle-studio',
    tags: ['Business tools', 'Credit score', 'Payments'],
    title: 'OneApp Circle Studio: business tools that build a credit score',
    intro: 'Circle Studio is the business side of OneApp. A salon, gym, venue or creator runs bookings, tickets, a shop and payouts from one app, and every sale builds a credit record they can see and use.',
    meta: [
      { label: 'Role', value: 'Product, design and build' },
      { label: 'Company', value: 'DINARO' },
      { label: 'Timeline', value: '2026 to now' },
      { label: 'Platforms', value: 'iPhone · Web' },
      { label: 'For', value: 'Venues, studios, shops, creators' },
    ],
    links: [{ label: 'Circle Studio', href: 'https://circles.oneapplifestyle.com' }],
    hero: { src: asset('/assets/projects/circle-cover.webp'), fit: 'cover', caption: 'Running a class studio: today’s classes, the numbers and setup. Sample data.' },
    metrics: [
      { value: '12', label: 'kinds of business' },
      { value: '6', label: 'steps to get started' },
      { value: '4', label: 'levels to unlock credit' },
      { value: 'KES 0', label: 'monthly fee' },
    ],
    blocks: [
      s('01 · The problem', 'Good businesses that lenders cannot see', 'Many small businesses run on a phone, a notebook and M‑Pesa. The work is scattered, and when they need money for stock there is no record that shows how well they sell.'),
      s('02 · Business tools', 'Run the day from one app', 'Circle Studio brings together events and check in, bookings, venue floor plans, vouchers, trips, creator videos, a wallet, and a team where each person sees only what they need. A business picks what it does and gets the tools that fit.'),
      { type: 'screens', phone: true, srcs: Array.from({ length: 4 }, (_, i) => asset(`/assets/projects/circle-${i + 1}.webp`)), caption: 'Tools for a class studio: check in, numbers, class credits and setup. Sample data. Scroll sideways to see them all →' },
      s('03 · Credit score', 'A score you earn by selling', 'Most credit scores are a number someone else keeps about you. Here it is a path. The levels come from the price of what a business already sells, so a target reads “120 sales”, not a formula, and each level says what it unlocks.'),
      { type: 'diagram', name: 'credit', caption: 'The credit path for a business whose price is KES 500. Amounts are what it could apply for; a lender makes the decision.' },
      { type: 'principles', items: [
        { n: '01', title: 'Sales you can count', body: 'Targets are whole sales at the business’s own price. Anyone can tell how far there is to go.' },
        { n: '02', title: 'Only what it can repay', body: 'An amount is offered only if the daily repayment fits what the business takes in a day now.' },
        { n: '03', title: 'Straight to the supplier', body: 'The money is meant for stock, so the lender pays the supplier directly.' },
      ] },
      s('04 · Where it stands', 'Honest about what is still by hand', 'OneApp does not lend. A business applies from its credit path and the match with a lender is made by hand for now. Until a lender says yes, the sales record keeps growing.'),
    ],
    next: 'sixty',
  },
  sixty: {
    slug: 'sixty',
    tags: ['Habits', 'iPhone', 'Motion'],
    title: 'Sixty: build a habit by doing it 60 times',
    intro: 'Most habit trackers are long lists that make you feel behind. Sixty shows one habit, one big circle and one goal: do it 60 times.',
    meta: [
      { label: 'Role', value: 'Product, design and build' },
      { label: 'Type', value: 'Own product' },
      { label: 'Timeline', value: 'December 2026' },
      { label: 'Platforms', value: 'iPhone, with widgets' },
      { label: 'Status', value: 'Getting ready to launch' },
    ],
    hero: { src: asset('/assets/projects/sixty-cover.webp'), fit: 'cover', caption: 'Done for today, the journey and the year.' },
    metrics: [
      { value: '60', label: 'times to build a habit' },
      { value: '8', label: 'places on the journey' },
      { value: '1', label: 'gesture: hold the circle' },
      { value: '0', label: 'accounts, emails or ads' },
    ],
    blocks: [
      s('01 · The idea', 'Do one small thing, 60 times', 'Name a habit, pick the days and a time. When it is done, hold the big circle until it fills. Holding takes about a second, long enough to feel like you meant it, and holding again undoes a mistake.'),
      { type: 'screens', phone: true, srcs: Array.from({ length: 6 }, (_, i) => asset(`/assets/projects/sixty-${i + 1}.webp`)), caption: 'Sixty on iPhone: today, streaks, the journey, the year and both looks. Scroll sideways to see them all →' },
      s('02 · Motivation', 'Progress that forgives', 'Each time lights up one of eight places a little more, from The Stone to The Sun. Missing a day never takes anything back.'),
      { type: 'principles', items: [
        { n: '01', title: 'One at a time', body: 'Finish a habit and the next slides in by itself. There is no list to face.' },
        { n: '02', title: 'Streaks with a safety net', body: 'Every 7 in a row earns a freeze, which saves the streak by itself on a missed day.' },
        { n: '03', title: 'Private by default', body: 'Habits stay on the phone and in the person’s own iCloud. There is no sign in.' },
      ] },
      s('03 · Look', 'Black or white, nothing else', 'Two looks, big type and one shape. With colour gone, motion, sound and touch carry the reward.'),
    ],
    next: 'her-bible',
  },
  'her-bible': {
    slug: 'her-bible',
    tags: ['Faith', 'Content', 'iPhone'],
    title: 'Her Bible: the women of the Bible, one minute at a time',
    intro: 'Ruth stayed. Hannah prayed. Esther went to the king. Her Bible brings their words to the day you are having, with a daily quote, short stories and a quiet place to write.',
    meta: [
      { label: 'Role', value: 'Product, design and build' },
      { label: 'Company', value: 'DINARO' },
      { label: 'Timeline', value: '2026 to now' },
      { label: 'Platforms', value: 'iPhone · iPad' },
      { label: 'Status', value: 'Live on the App Store' },
    ],
    links: [{ label: 'App Store', href: 'https://apps.apple.com/app/id6759246707' }, { label: 'Website', href: 'https://herbible.dinaro.co.ke' }],
    hero: { src: asset('/assets/projects/herbible-cover.webp'), fit: 'cover', caption: 'The daily quote, the stories and one of them, Ruth.' },
    metrics: [
      { value: '83', label: 'short stories of women' },
      { value: '14', label: 'themes to choose from' },
      { value: '1 min', label: 'to read a story' },
      { value: 'Free', label: 'to start' },
    ],
    blocks: [
      s('01 · The start', 'From True North to Her Bible', 'The app began as True North, with communities, events and a journal for many beliefs. It did a lot, for everyone. I rebuilt it around one reader and one question: what do you need today?'),
      s('02 · The design', 'One choice sets the day', 'Pick a theme such as courage, peace, waiting or rest. The quote, verses, stories and journal all follow it, so there is one decision to make and nothing to search for.'),
      { type: 'screens', phone: true, srcs: Array.from({ length: 5 }, (_, i) => asset(`/assets/projects/herbible-${i + 1}.webp`)), caption: 'Her Bible on iPhone: the daily quote, themes, stories, Ruth and the journal. Scroll sideways to see them all →' },
      { type: 'principles', items: [
        { n: '01', title: 'Open to one thing', body: 'A full screen picture and a single quote. Tap it to read the verse behind it.' },
        { n: '02', title: 'Told simply', body: 'Each story takes about a minute, with the verse beside it.' },
        { n: '03', title: 'Yours alone', body: 'The journal stays on the device, so people can write what they cannot say out loud.' },
      ] },
      s('03 · Outcome', 'A smaller app with a clearer promise', 'The communities and events are gone. What stayed is a quote, a verse, a story and a page to write on, in three tabs: Faith, Inspiration and Journal.'),
    ],
    next: 'safaricom-ai',
  },
}
