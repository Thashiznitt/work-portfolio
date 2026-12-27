import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'
import type { DiagramName } from '../data/content'
import { EASE, Reveal } from './ui'

// Diagrams from the Leadership and I&M Bank case studies, rebuilt as real markup
// from the Figma layers so they stay crisp and readable at every size.

function Shell({ eyebrow, title, body, children, caption, wide = 1100 }: { eyebrow: string; title: string; body: string; children: ReactNode; caption: string; wide?: number }) {
  return (
    <Reveal className="diagram-wrap">
      <div className="diagram">
        <div className="diagram__header">
          <p className="label accent">{eyebrow}</p>
          <h3 className="display-m">{title}</h3>
          <p className="body-m muted">{body}</p>
        </div>
        <div className="diagram__scroll">
          <div className="diagram__body" style={{ minWidth: wide }}>{children}</div>
        </div>
      </div>
      <p className="body-m muted">{caption}</p>
    </Reveal>
  )
}

/** Children of this list animate in one after another. */
function Stagger({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{ show: { transition: { staggerChildren: 0.06 } } }}
    >
      {children}
    </motion.div>
  )
}
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }
const Item = ({ children, className, style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) => (
  <motion.div className={className} style={style} variants={item}>{children}</motion.div>
)

const Chips = ({ items }: { items: string[] }) => (
  <div className="chips">{items.map((c) => <span key={c} className="chip">{c}</span>)}</div>
)
const Dots = ({ items }: { items: string[] }) => (
  <ul className="dots">{items.map((c) => <li key={c}>{c}</li>)}</ul>
)

// ---------------- Leadership ----------------

const PHASES = [
  { name: 'PHASE 01 · APPROVE', color: 'var(--accent)', stages: [
    ['01', 'Steerco', 'STEERCO', 'What does the business want?', []],
    ['02', 'Idea validation', 'ALL', 'How do we validate it?', ['Project validation']],
    ['03', 'Business approval', 'STEERCO', 'What documents are required?', ['Business case', 'Internal / external build']],
    ['04', 'Inception', 'STEERCO', 'Kick off and planning', ['Planning']],
  ] },
  { name: 'PHASE 02 · DEFINE', color: '#8a5cf6', stages: [
    ['05', 'Product requirements', 'LEADS', 'What are the requirements?', ['Requirement analysis', 'Feasibility', 'Market validation', 'Competitive analysis']],
    ['06', 'Service blueprint', 'PRODUCT · LEGAL · ISO · MARKETING · ARCHITECT', 'How do we get it done?', ['Customer journey', 'Touchpoints', 'Backstage actions', 'Systems', 'Owners', 'Metrics', 'Blockers']],
  ] },
  { name: 'PHASE 03 · BUILD', color: '#e0902a', stages: [
    ['07', 'Refinements', 'ENGINEERING · PO · DESIGN', 'Polishing', ['Tech refinements', 'UX research', 'UI design', 'Marketing / UX testing']],
    ['08', 'Sponsor review', 'BUSINESS OWNER', 'Is this what we need?', ['Prototype walkthrough', 'Development approval']],
    ['09', 'Backlog grooming', 'ENGINEERING · PO · DESIGN · SM', 'Ready for sprint', ['Technical grooming', 'Story grooming']],
    ['10', 'Sprint planning', 'DELIVERY', 'Story points', ['Jira', 'Development']],
  ] },
  { name: 'PHASE 04 · SHIP', color: '#2f9e62', stages: [
    ['11', 'QA testing', 'QA · DESIGN', 'Does it work?', ['QA / PO / SME testing', 'UI / UX testing']],
    ['12', 'Demo', 'SPONSOR', 'Go live approval', ['Go live approval']],
    ['13', 'Deployment', 'DEVOPS · ENGINEERING', 'App store and web', ['CI/CD pipeline']],
  ] },
] as const

function PdfDiagram({ caption }: { caption: string }) {
  return (
    <Shell eyebrow="FRAMEWORK · I&M BANK" title="Product Development Framework" body="13 stages from idea to app store, grouped into four phases. Each stage has a clear owner, a guiding question and its outputs." caption={caption}>
      <Stagger className="pdf">
        {PHASES.map((p) => (
          <div key={p.name} className="pdf__phase">
            <div className="pdf__head label"><span className="dot" style={{ background: p.color }} />{p.name}</div>
            <div className="pdf__rule" style={{ background: p.color }} />
            {p.stages.map(([n, name, owner, q, outs]) => (
              <Item key={n} className="pdf__stage">
                <p className="label muted">{n}</p>
                <p className="diagram__title">{name}</p>
                <p className="label accent small">{owner}</p>
                <p className="body-s muted">{q}</p>
                {outs.length > 0 && <Chips items={[...outs]} />}
              </Item>
            ))}
          </div>
        ))}
      </Stagger>
      <div className="pdf__flow label muted"><span>IDEA</span><span className="pdf__line" /><span>APP STORE · WEB →</span></div>
    </Shell>
  )
}

const ROLES = [
  ['Business case', 'WHAT DOES THE BUSINESS WANT?', 'A clear vision, a unique value proposition and the target segment. Revenue streams and key metrics to judge viability.'],
  ['Product requirements', 'WHAT ARE THE REQUIREMENTS?', 'Purpose, objectives and features tied to user needs. Technical constraints, quality standards and a timeline with milestones.'],
  ['Service blueprint', 'HOW DO WE GET IT DONE?', 'Maps customer actions, backstage processes and supporting systems end to end, so gaps show up before build.'],
  ['Refinements', 'POLISHING', 'Design and tech check that the system supports the designs, including the APIs it depends on.'],
  ['Backlog grooming', 'READY FOR SPRINT', 'Prioritise stories by value and user need, split large items, estimate and keep the roadmap current.'],
  ['Sprint planning', 'STORY POINTS', 'The team picks work from the backlog, estimates it, sets a sprint goal and defines a shippable increment.'],
  ['QA testing', 'DOES IT WORK?', 'Confirms acceptance criteria, checks for regressions and reviews code quality before release.'],
  ['Deployment', 'APP STORE AND WEB', 'Release notes, a runbook and clear communication, so releases go out with little disruption.'],
  ['Inception', 'KICK OFF', 'Vision, goals and key features, a first roadmap, and a readiness check on people and resources.'],
  ['Sponsor review', 'IS THIS WHAT WE NEED?', 'Sponsors and stakeholders see progress, give feedback and confirm the work still matches the goals.'],
  ['Demo', 'SHOW THE WORK', 'Shows capabilities to stakeholders or users, gathers feedback and confirms the product meets expectations.'],
]

function RolesDiagram({ caption }: { caption: string }) {
  return (
    <Shell eyebrow="ROLES · WHO DOES WHAT" title="Roles and responsibilities" body={'A single page guide to each stage, so every squad knows what it owns and what "done" looks like.'} caption={caption} wide={0}>
      <Stagger className="roles">
        {ROLES.map(([t, q, b]) => (
          <Item key={t} className="roles__card">
            <span className="roles__accent" />
            <p className="diagram__title">{t}</p>
            <p className="label muted small">{q}</p>
            <p className="body-s muted">{b}</p>
          </Item>
        ))}
      </Stagger>
    </Shell>
  )
}

const INNOVATION = [
  { n: '01', t: 'Problem identification', list: ['What is the problem?', 'When does it occur?', 'Where is the problem?', 'Who is affected?', 'How are they affected?'], group: 'SOURCES', chips: ['Staff', 'Customers', 'Email', 'Reviews', 'Calls', 'Other projects'] },
  { n: '02', t: 'Pick a problem', list: ['Why does the problem exist?', 'Can it scale?'], group: 'INNOVATION COMMITTEE', chips: ['Designer', 'Dev', 'Business', 'PO', 'Other stakeholders'] },
  { n: '03', t: 'Synthesis', list: ['Gather insights', 'Spot gaps'], group: 'DT WORKSHOP', chips: ['Various stakeholders'] },
  { n: '04', t: 'Ideate', list: ['Idea workshop'], group: 'DT WORKSHOP', chips: ['Innovation team', 'Designer', 'PO', 'Stakeholders'] },
  { n: '05', t: 'Solution', list: ['What does the idea solve?', 'Who is it for?', 'What is the benefit?'], group: 'METRICS', chips: ['Engagement', 'Retention', 'Reach', 'Duration'] },
]

function InnovationDiagram({ caption }: { caption: string }) {
  return (
    <Shell eyebrow="PROCESS · DOUBLE DIAMOND" title="Innovation Process" body="Two rounds of diverge and converge: first to find the right problem, then to find the right solution. Every stage names its questions and who is in the room." caption={caption}>
      <div className="dd">
        <svg viewBox="0 0 1184 210" className="dd__svg" aria-hidden>
          <motion.path
            d="M0 90 L235 0 L470 90 L235 180 Z M470 90 L705 0 L940 90 L705 180 Z"
            fill="var(--accent)"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE }}
            style={{ transformOrigin: '470px 90px' }}
          />
          <motion.line x1="940" y1="90" x2="1100" y2="90" stroke="var(--accent)" strokeWidth="2" strokeDasharray="6 6"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.5 }} />
          {[['DIVERGE', 117], ['CONVERGE', 352], ['DIVERGE', 587], ['CONVERGE', 822]].map(([l, x], i) => (
            <text key={i} x={x} y="95" textAnchor="middle" className="dd__lbl">{l}</text>
          ))}
          <text x="235" y="205" textAnchor="middle" className="dd__cap">THE RIGHT PROBLEM</text>
          <text x="705" y="205" textAnchor="middle" className="dd__cap">THE RIGHT SOLUTION</text>
        </svg>
        <span className="dd__pill">Solution</span>
      </div>
      <Stagger className="inno">
        {INNOVATION.map((s) => (
          <Item key={s.n} className="inno__stage">
            <p className="label muted">{s.n}</p>
            <p className="diagram__title">{s.t}</p>
            <Dots items={s.list} />
            <div className="inno__foot">
              <p className="label muted small">{s.group}</p>
              <Chips items={s.chips} />
            </div>
          </Item>
        ))}
      </Stagger>
    </Shell>
  )
}

type Kind = 'planned' | 'testing' | 'delayed' | 'bugs'
const SPRINTS = [['Sprint 33', '20 Jan to 2 Feb'], ['Sprint 34', '3 to 16 Feb'], ['Sprint 35', '17 Feb to 2 Mar'], ['Sprint 36', '3 to 16 Mar'], ['Sprint 37', '17 to 30 Mar'], ['Sprint 38', 'From 31 Mar']]
// [label, startColumn (1-based), span, row, kind]
const BARS: [string, number, number, number, Kind][] = [
  ['Document upload · 8 sp', 1, 1, 1, 'planned'], ['SME testing: digital lending', 2, 1, 1, 'testing'], ['Backbase upgrade', 3, 3, 1, 'testing'], ['Loan repayment · 8 sp', 6, 1, 1, 'delayed'],
  ['Notifications · 8 sp', 1, 1, 2, 'planned'], ['Backbase inception', 2, 1, 2, 'testing'], ['Card transactions · 21 sp', 3, 2, 2, 'planned'], ['SME testing: cards', 5, 1, 2, 'testing'],
  ['Deposit initiation · 13 sp', 2, 1, 3, 'planned'], ['Card statements · 21 sp', 3, 2, 3, 'planned'], ['Credit card payment · 21 sp', 5, 1, 3, 'planned'],
  ['Deposit amendments · 13 sp', 2, 1, 4, 'planned'], ['Backbase certifications', 3, 1, 4, 'testing'], ['Prepaid card loading · 34 sp', 4, 2, 4, 'planned'],
  ['Deposit liquidation · 13 sp', 2, 2, 5, 'planned'], ['SME testing: fixed deposit', 4, 1, 5, 'testing'],
  ['Production bugs: 20% of average velocity', 1, 5, 6, 'bugs'],
]

function RoadmapDiagram({ caption }: { caption: string }) {
  return (
    <Shell eyebrow="ROADMAP · OTG PERSONAL BANKING" title="Sprint roadmap: digital lending go live" body="Six sprints at an average velocity of 40 story points. 20% of each sprint is held back for production bugs, and testing and upgrades are planned in, not squeezed in." caption={caption}>
      <div className="gantt">
        {SPRINTS.map(([s, d], i) => (
          <div key={s} className="gantt__sprint" style={{ gridColumn: i + 1, gridRow: 1 }}>
            <p className="diagram__title small">{s}</p>
            <p className="label muted small">{d}</p>
          </div>
        ))}
        {BARS.map(([l, c, span, r, k], i) => (
          <motion.div
            key={l}
            className={`gantt__bar gantt__bar--${k}`}
            style={{ gridColumn: `${c} / span ${span}`, gridRow: r + 1, transformOrigin: 'left center' }}
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.04 * i }}
          >
            {l}
          </motion.div>
        ))}
        <div className="gantt__golive" style={{ gridColumn: 3, gridRow: '2 / 9' }}>
          <span className="gantt__golive-pill label">GO LIVE · DIGITAL LENDING</span>
        </div>
      </div>
      <div className="legend body-s">
        <span><i className="gantt__bar--planned" />Planned</span>
        <span><i className="gantt__bar--testing" />Testing and upgrades</span>
        <span><i className="gantt__bar--delayed" />Delayed</span>
        <span><i className="gantt__bar--bugs" />Bug allowance</span>
      </div>
    </Shell>
  )
}

const KPI = [
  ['Revenue from digital transactions', 'Grow net digital revenue', '15%', ['99%', '104%', '109%', '125%', '143%', '159%']],
  ['Share of retail transactions on digital', '90% of transactions available on digital', '15%', ['99.2%', '99.3%', '102.1%', '104.3%', '108.8%', '109%']],
  ['Customer service SLA', '90% of complaints resolved within SLA', '0%', ['108.6%', '107.3%', '107.3%', '109.1%', '108.3%', '106.4%']],
  ['System reliability', '99% transaction success rate', '30%', ['100.1%', '99.9%', '100.1%', '99.9%', '100.1%', '100%']],
  ['Innovation: feature delivery', '90% of the quarterly roadmap on time', '40%', ['93.3%', '97.8%', '101.1%', '81%', '99%', '103%']],
] as const
const TOTALS = ['97.11%', '99.54%', '102.21%', '96.81%', '107.36%', '111.53%']
const tone = (v: string) => { const n = parseFloat(v); return n >= 100 ? 'hit' : n < 90 ? 'miss' : 'near' }

function KpiDiagram({ caption }: { caption: string }) {
  return (
    <Shell eyebrow="PERFORMANCE · TEAM SCORECARD" title="Success metrics and KPIs" body="Every team member had a weighted scorecard tied to product outcomes. Monthly performance against target, January to June, names removed." caption={caption}>
      <table className="kpi">
        <thead>
          <tr>{['COMPONENT', 'WEIGHT', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'].map((h) => <th key={h} className="label muted">{h}</th>)}</tr>
        </thead>
        <tbody>
          {KPI.map(([t, sub, w, vals]) => (
            <tr key={t}>
              <td><p className="diagram__title small">{t}</p><p className="body-s muted">{sub}</p></td>
              <td className="body-s">{w}</td>
              {vals.map((v, i) => <td key={i} className={`kpi__v kpi__v--${tone(v)}`}>{v}</td>)}
            </tr>
          ))}
          <tr className="kpi__total">
            <td><p className="diagram__title small">Weighted score</p></td>
            <td className="body-s">100%</td>
            {TOTALS.map((v, i) => <td key={i} className={`kpi__v kpi__v--total-${tone(v)}`}>{v}</td>)}
          </tr>
        </tbody>
      </table>
    </Shell>
  )
}

// ---------------- I&M Bank ----------------

const WORKSHOP = [
  { t: 'Discovery', q: 'Why do they even start the journey?', color: '#2f9e62', say: ['A single view to cross sell our products on the app', 'A way to request an item or service from the bank', 'Simple ways to get their needs met', 'Meet a need other banks cannot'], pain: ['None raised'] },
  { t: 'Purpose', q: 'Why would they trust us?', color: 'var(--accent)', say: ['The brand', 'Visa Infinite perks: lounges, cashback', 'Relationship managers who walk them through it', 'Several card options that work locally and abroad', 'Fast turnaround and loyalty value'], pain: ['Annual fee not disclosed', 'Loyalty points are unclear', 'Not enough card info for each persona', 'Too many details asked for when applying'] },
  { t: 'Outcome', q: 'How can they feel successful?', color: '#e0a32a', say: ['Balances settle in real time', 'They get the limit they expected', 'Self service card management', 'Cards work 99.9% of the time', 'Card arrives within 4.5 days'], pain: ['Manual limit increases', 'Settlement is not real time', 'Slower turnaround than competitors', 'System downtime'] },
  { t: 'Sharing', q: 'Why would they keep using it?', color: '#e0533a', say: ['Perks they can feel every month', 'A card that just works when travelling', 'Rewards worth telling friends about'], pain: ['Points that expire quietly', 'No easy way to refer a friend'] },
]

function WorkshopDiagram({ caption }: { caption: string }) {
  return (
    <Shell eyebrow="WORKSHOP · CREDIT CARDS" title="Customer journey workshop" body="Run with product, cards and service teams. Four journey steps, what customers do and think at each one, and the pain points they want to avoid." caption={caption}>
      <Stagger className="workshop">
        {WORKSHOP.map((s) => (
          <Item key={s.t} className="workshop__col">
            <div className="workshop__head">
              <p className="diagram__title"><span className="sq" style={{ background: s.color }} />{s.t}</p>
              <p className="body-s muted">{s.q}</p>
            </div>
            <p className="label muted small">CUSTOMERS SAY</p>
            {s.say.map((n) => <p key={n} className="note">{n}</p>)}
            <p className="label muted small">PAIN POINTS</p>
            {s.pain.map((n) => <p key={n} className="note note--pain">{n}</p>)}
          </Item>
        ))}
      </Stagger>
    </Shell>
  )
}

const QUESTIONS = [
  ['Q1', 'What is the problem?', ['Trust', 'Fraud and fake ads', 'Product quality', 'Payment obligations', 'Deal hunters and brokers', 'Unregulated market, weak legislation', 'No return policy', 'No independent legal agent']],
  ['Q2', 'When does it occur?', ['During a transaction, especially online with no upfront check of goods', 'During service delivery at a distance', 'During phased payments', 'During refunds when a buyer is unhappy']],
  ['Q3', 'Where does it occur?', ['Online shops', 'Social media sellers', 'Real estate agents', 'Imports', 'Strangers with no binding contract', 'Point of delivery']],
  ['Q4', 'Who does it affect?', ['Buyers and sellers', 'Couriers', 'Parent companies', 'Prospective clients', 'Payment providers: gateways, banks, fintechs', 'Society and law enforcement']],
  ['Q5', 'How does it happen?', ['Impersonation', 'Intent to defraud', 'No tangible measures of service or quality', 'Geographic separation', 'Anonymous sellers']],
] as const

function ValidationDiagram({ caption }: { caption: string }) {
  return (
    <Shell eyebrow="IDEA VALIDATION · BIZPAY" title="Project Validation" body="Five questions every idea answers before it reaches the business case. This one is BizPay, a buyer and seller escrow concept." caption={caption} wide={0}>
      <Stagger className="validation">
        {QUESTIONS.map(([n, q, list], i) => (
          <Item key={n} className={`validation__card ${i > 2 ? 'validation__card--wide' : ''}`}>
            <p className="validation__top"><span className="validation__num label">{n}</span><span className="diagram__title">{q}</span></p>
            <Dots items={[...list]} />
          </Item>
        ))}
      </Stagger>
    </Shell>
  )
}

const INSIGHT = [
  ['01', 'Gather', 'What we heard and saw', ['Customer interviews', 'Branch and field observation', 'App analytics', 'Call centre logs']],
  ['02', 'Synthesise', 'Patterns, not anecdotes', ['Affinity mapping', 'Personas', 'Jobs to be done']],
  ['03', 'Map', 'Where journeys break', ['Stakeholder maps', 'Journey maps', 'Service blueprints', 'Information architecture']],
  ['04', 'Decide', 'What to fix first', ['Pain points ranked by impact', 'Prioritised backlog', 'Success metrics per fix']],
] as const

function InsightDiagram({ caption }: { caption: string }) {
  return (
    <Shell eyebrow="SYNTHESIS · FROM INSIGHT TO JOURNEY" title="How research turned into decisions" body="Raw findings went through four steps, so every journey fix could be traced back to something a customer said or did." caption={caption}>
      <Stagger className="insight">
        {INSIGHT.map(([n, t, sub, chips], i) => (
          <Item key={n} className="insight__cell">
            {i > 0 && <span className="insight__arrow display-m" aria-hidden>→</span>}
            <div className={`insight__step ${i === 3 ? 'insight__step--on' : ''}`}>
              <p className="label">{n}</p>
              <p className="display-m">{t}</p>
              <p className="body-s">{sub}</p>
              <div className="insight__chips">{chips.map((c) => <span key={c} className="chip">{c}</span>)}</div>
            </div>
          </Item>
        ))}
      </Stagger>
    </Shell>
  )
}

const STEPS = ['Get an instant loan', 'Choose loan type', 'Enter loan details', 'Select account', 'Review', 'Disbursement']
const LANES: [string, string[]][] = [
  ['Customer touchpoints', ['Taps "Get loan"', 'Selects the loan type', 'Enters amount and repayment period', 'Picks the deposit account and adds contact details', 'Reviews terms and conditions', 'Loan account created and funds paid out']],
  ['Backstage actions', ['Customer limit API', 'Customer limit API: eligible amount', 'Product API, customer limit API', 'Kastle API, customer summary API', 'Customer summary API', '?']],
  ['Systems', ['3i, OTG', '3i, OTG, Finacle', '3i, OTG, Finacle, Fintrans', '3i, OTG, Finacle', '?', 'OTG, Finacle']],
  ['Owners', ['3i Azentio', '3i Azentio, Operations, Credit', '3i Azentio, Operations, Credit, ICT, Innovation hub', '3i Azentio, Operations, Credit, ICT, Innovation hub', 'Risk, Legal', 'Credit, ICT, Operations']],
  ['Problems and opportunities', ['None yet', 'Where does customer data come from? Show who qualifies and why', 'An API for repayment and EMI calculation. Latency?', 'Bureau checks? How do we verify marital status?', 'What happens if the customer cancels?', 'What if 3i drops off here?']],
]
const LANE_COLORS = ['var(--accent)', '#8a5cf6', '#2f9e62', '#e0a32a', '#e0533a']

function BlueprintDiagram({ caption }: { caption: string }) {
  return (
    <Shell eyebrow="SERVICE BLUEPRINT · DIGITAL LENDING" title="Digital lending service blueprint" body="The instant loan journey from tap to disbursement, with the APIs, systems and owners behind every step, and the open questions we had to close." caption={caption}>
      <div className="blueprint">
        <div className="blueprint__corner label muted">JOURNEY →</div>
        {STEPS.map((s, i) => (
          <div key={s} className="blueprint__step">
            <p className="label">{String(i + 1).padStart(2, '0')}</p>
            <p className="ui-s">{s}</p>
          </div>
        ))}
        {LANES.map(([lane, cells], li) => (
          <Lane key={lane} lane={lane} cells={cells} color={LANE_COLORS[li]} last={li === LANES.length - 1} />
        ))}
      </div>
    </Shell>
  )
}
function Lane({ lane, cells, color, last }: { lane: string; cells: string[]; color: string; last: boolean }) {
  return (
    <>
      <div className="blueprint__label"><span style={{ background: color }} /><p className="ui-s">{lane}</p></div>
      {cells.map((c, i) => <div key={i} className={`blueprint__cell body-s ${last ? 'blueprint__cell--q' : ''}`}>{c}</div>)}
    </>
  )
}

// ---------------- Safaricom ----------------

const AGENT_STEPS = [
  { n: '01', t: 'Trigger', b: 'A request lands: an identity check, a routing ask, a record to update.', who: 'SYSTEM' },
  { n: '02', t: 'Suggest', b: 'The agent drafts the action and shows the data it used.', who: 'AGENT' },
  { n: '03', t: 'Approve', b: 'A person confirms, edits or rejects. Every choice trains the next run.', who: 'PERSON', on: true },
  { n: '04', t: 'Act', b: 'Once quality holds, trusted tasks run on their own with a receipt.', who: 'AGENT' },
  { n: '05', t: 'Hand over', b: 'Unsure or risky? The case goes to a person with full context.', who: 'PERSON', on: true },
]

function AgentDiagram({ caption }: { caption: string }) {
  return (
    <Shell eyebrow="AGENT FLOW · HUMAN IN THE LOOP" title="How an agent earns the right to act" body="Every workflow followed the same five steps. People stay in charge of the moments that matter, and autonomy grows only with evidence." caption={caption}>
      <Stagger className="agent">
        {AGENT_STEPS.map((st, i) => (
          <Item key={st.n} className="agent__cell">
            {i > 0 && <span className="insight__arrow display-m" aria-hidden>→</span>}
            <div className={`agent__step ${st.on ? 'agent__step--person' : ''}`}>
              <p className="label muted">{st.n}</p>
              <p className="diagram__title">{st.t}</p>
              <p className="body-s muted">{st.b}</p>
              <span className="chip agent__who">{st.who}</span>
            </div>
          </Item>
        ))}
      </Stagger>
    </Shell>
  )
}

// ZiiDi Trader screens, rebuilt from the app (dark UI, green accent).
const TICKER = [['COOP', '36.50', '+1.37%'], ['CRWN', '59.75', '+5.02%'], ['CTUM', '17.25', '−1.45%'], ['DNTE', '56.50', '+1.33%']]
const SECURITIES = [
  ['ABSA', 'ABSA Bank Kenya Plc', '30.00', '0.000%'],
  ['AMAC', 'Africa Mega Agri Corp PLC', '277.00', '−6.891%'],
  ['BAT', 'British American Tobacco Kenya', '497.50', '+0.709%'],
  ['BKG', 'BK Group PLC', '62.75', '+7.265%'],
  ['BRIT', 'Britam Holdings Ltd', '17.70', '−0.282%'],
  ['CARB', 'Carbacid Investments Ltd', '33.90', '+0.148%'],
  ['CIC', 'CIC Insurance Group Ltd', '4.45', '+1.598%'],
]
const dir = (v: string) => (v.startsWith('+') ? 'up' : v.startsWith('−') ? 'down' : 'flat')
const Nav = ({ on }: { on: number }) => (
  <div className="zd__nav">{['Home', 'Trade', 'Portfolio', 'Account'].map((t, i) => <span key={t} className={i === on ? 'is-on' : ''}><i />{t}</span>)}</div>
)

function Phone({ children, title, on }: { children: ReactNode; title: string; on: number }) {
  return (
    <Item className="zd__phone">
      <div className="zd__screen">
        <p className="zd__title">{title}</p>
        <div className="zd__body">{children}</div>
        <Nav on={on} />
      </div>
    </Item>
  )
}

function ZiidiDiagram({ caption }: { caption: string }) {
  return (
    <Shell eyebrow="PRODUCT · ZIIDI TRADER" title="The stock market, inside M‑PESA" body="Three screens carry the whole experience: what your money is worth, what the market is doing, and exactly what you hold." caption={caption} wide={980}>
      <Stagger className="zd">
        <Phone title="ZiiDi Trader" on={0}>
          <div className="zd__ticker">{TICKER.map(([t, p, c]) => <span key={t}>{t} {p}<b className={`zd--${dir(c)}`}>{c}</b></span>)}</div>
          <p className="zd__alert">Market is closed for today.</p>
          <div className="zd__card">
            <p className="zd__muted">Your portfolio value</p>
            <p className="zd__big">KSH 86.70</p>
            <div className="zd__row"><span className="zd__muted">Value lost: KSH 4.45</span><span className="zd__pill">−4.88%</span></div>
          </div>
          <p className="zd__muted">Your watchlist is empty!</p>
          <span className="zd__btn">Create your watchlist</span>
          <span className="zd__btn zd__btn--float">Buy stocks</span>
        </Phone>
        <Phone title="Trade" on={1}>
          <p className="zd__search">What are you looking for today?</p>
          <div className="zd__tabs">{['All', 'Gainers', 'Losers', 'Volumes'].map((t, i) => <span key={t} className={i === 0 ? 'is-on' : ''}>{t}</span>)}</div>
          {SECURITIES.map(([t, n, p, c]) => (
            <div key={t} className="zd__sec">
              <span className="zd__logo">{t.slice(0, 2)}</span>
              <span className="zd__name"><b>{t}</b><small>{n}</small></span>
              <span className="zd__price"><b>KSH {p}</b><small className={`zd--${dir(c)}`}>{c}</small></span>
            </div>
          ))}
        </Phone>
        <Phone title="ZiiDi Trader" on={2}>
          <div className="zd__seg"><span className="is-on">Portfolio</span><span>Performance</span></div>
          <div className="zd__ring">
            <svg viewBox="0 0 120 120" aria-hidden>
              <motion.circle cx="60" cy="60" r="50" fill="none" stroke="#7a3ce6" strokeWidth="14" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE }} style={{ rotate: -90, transformOrigin: '60px 60px' }} />
            </svg>
            <div><small className="zd__muted">Portfolio value</small><b>KSH 86.7</b><span className="zd__pill">−4.45</span></div>
          </div>
          <div className="zd__hold">
            <div className="zd__sec"><span className="zd__logo">AB</span><span className="zd__name"><b>ABSA</b><small>3 shares</small></span><span className="zd__price"><b>KSH 86.70</b><small className="zd--down">−4.88%</small></span></div>
            {[['Stock price', 'KSH 28.90'], ['Available stocks', '3 units'], ['Actual stocks', '3 units'], ['Available market value', 'KSH 86.70']].map(([a, b]) => (
              <div key={a} className="zd__row"><span className="zd__muted">{a}</span><span>{b}</span></div>
            ))}
            <span className="zd__btn zd__btn--line">View performance</span>
          </div>
        </Phone>
      </Stagger>
    </Shell>
  )
}

// ---------------- Innovation hub: squads and budget (from the annual plan; bank, people and vendors unnamed) ----------------

type Chapter = 'eng' | 'design' | 'product' | 'agile'
const CH: Record<Chapter, { label: string; color: string }> = {
  eng: { label: 'Engineering', color: 'var(--accent)' },
  design: { label: 'Design', color: '#2f9e62' },
  product: { label: 'Product', color: '#8a5cf6' },
  agile: { label: 'Agile and quality', color: '#e0a32a' },
}
const SQUADS: { name: string; tag: string; note: string; roles: [string, number, Chapter][] }[] = [
  {
    name: 'Core hub', tag: 'EXISTING · 7 TEAMS', note: 'The team I started with, spread across seven delivery teams.',
    roles: [['Developers', 13, 'eng'], ['Data scientists', 2, 'eng'], ['Data engineer', 1, 'eng'], ['Designers', 3, 'design'], ['Product owners', 3, 'product'], ['Business translators', 2, 'product'], ['Innovation manager', 1, 'product'], ['Digital manager', 1, 'product'], ['Commercialisation lead', 1, 'product'], ['Scrum masters', 3, 'agile'], ['Quality analysts', 2, 'agile'], ['Delivery admin', 1, 'agile']],
  },
  {
    name: 'Chapter growth', tag: 'NEW HIRES', note: 'Hires asked for by the chapter leads to close skill gaps.',
    roles: [['Senior developers', 3, 'eng'], ['Intermediate developers', 2, 'eng'], ['Junior developers', 2, 'eng'], ['Senior designer', 1, 'design'], ['Junior UI and UX designer', 1, 'design'], ['Scrum master', 1, 'agile'], ['Quality analysts', 2, 'agile']],
  },
  {
    name: 'Branch tablet app', tag: 'NEW SQUAD', note: 'A full squad building native apps that run on tablets in branches.',
    roles: [['Android and iOS developers', 4, 'eng'], ['Back end engineer', 1, 'eng'], ['UI and UX designer', 1, 'design'], ['Quality assurance', 2, 'agile'], ['Scrum master', 1, 'agile']],
  },
  {
    name: 'Specialist partners', tag: 'CONTRACTED', note: 'Partner engineers on the business banking platform, plus onboarding and lending systems.',
    roles: [['Partner developers', 4, 'eng'], ['Core banking specialists', 2, 'eng'], ['Infrastructure, part time', 2, 'eng'], ['Database, part time', 1, 'eng'], ['Onboarding and lending systems', 1, 'eng']],
  },
]
const HEADCOUNT = SQUADS.reduce((a, q) => a + q.roles.reduce((b, [, n]) => b + n, 0), 0)

function SquadDiagram({ caption }: { caption: string }) {
  return (
    <Shell eyebrow="INNOVATION HUB · WHO IS IN EACH SQUAD" title={`From 33 to ${HEADCOUNT} people, squad by squad`} body="The plan kept the existing hub, grew each chapter, stood up a new squad for branch tablets and brought in specialist partners for the platform work. Every square is one person, coloured by chapter." caption={caption} wide={0}>
      <div className="legend body-s">{(Object.keys(CH) as Chapter[]).map((k) => <span key={k}><i style={{ background: CH[k].color }} />{CH[k].label}</span>)}</div>
      <Stagger className="squad">
        {SQUADS.map((q) => {
          const count = q.roles.reduce((a, [, n]) => a + n, 0)
          return (
            <Item key={q.name} className="squad__chapter">
              <div className="squad__head"><p className="label muted">{q.tag}</p></div>
              <div className="squad__title"><p className="diagram__title">{q.name}</p><p className="display-m">{count}</p></div>
              <div className="squad__people" aria-hidden>
                {q.roles.flatMap(([r, n, c]) => Array.from({ length: n }, (_, i) => <i key={r + i} title={r} style={{ background: CH[c].color }} />))}
              </div>
              <ul className="squad__roles body-s muted">{q.roles.map(([r, n, c]) => <li key={r}><span><i style={{ background: CH[c].color }} />{r}</span><b>{n}</b></li>)}</ul>
              <p className="body-s muted squad__note">{q.note}</p>
            </Item>
          )
        })}
      </Stagger>
      <div className="squad__rhythm">
        {[['7', 'delivery teams sharing one way of working'], ['8', 'proofs of concept a year, two every quarter'], ['5', 'MVPs with a go to market budget'], ['52', 'lunch and learns, one every week']].map(([n, l]) => <div key={l}><p className="display-m accent">{n}</p><p className="body-s muted">{l}</p></div>)}
      </div>
    </Shell>
  )
}

/** Annual plan in KES millions. Line items sum to the sheet's grand total of KES 206.39M. */
const BUDGET: { group: string; color: string; lines: { name: string; capex?: boolean; items: [string, number][] }[] }[] = [
  { group: 'People', color: 'var(--accent)', lines: [
    { name: 'Specialist partners', items: [['4 partner developers', 25.36], ['2 core banking specialists', 24.85], ['Onboarding and lending systems specialist', 7.31], ['2 infrastructure engineers, part time', 6.62], ['Database engineer, part time', 1.99]] },
    { name: 'New hires across chapters', items: [['7 engineers: 3 senior, 2 intermediate, 2 junior', 21.44], ['Agile: 1 scrum master, 2 quality analysts', 10.91], ['Design: 1 senior, 1 junior', 5.97]] },
    { name: 'Branch tablet app squad', items: [['4 Android and iOS developers', 14.55], ['2 quality assurance', 7.27], ['UI and UX designer', 3.64], ['Back end engineer', 3.64], ['Scrum master', 3.64]] },
  ] },
  { group: 'Tools and platforms', color: '#2f9e62', lines: [
    { name: 'Software', items: [['Engineering and cloud: code, builds, containers, testing, hosting, IDEs', 14.45], ['Planning and docs: Jira and Confluence', 2.27], ['Learning platforms for 36 people', 2.01], ['Design tools: Sketch, Zeplin, InVision, Framer, Miro, Adobe', 1.48], ['Collaboration and messaging', 1.37]] },
    { name: 'Hardware', capex: true, items: [['23 MacBook Pros for developers and designers', 7.72], ['10 laptops for QA, analysts and scrum masters', 0.99], ['20 monitors', 0.99], ['Adapters and cables', 0.29], ['Meeting room phones', 0.22]] },
    { name: 'Digital banking platform support', items: [['Vendor support for the digital banking platform', 8.0]] },
  ] },
  { group: 'Innovation and growth', color: '#8a5cf6', lines: [
    { name: 'Experiments', items: [['Proofs of concept', 4.0], ['Innovation training and coaching', 1.0], ['Regional engagement', 0.8], ['Innovation Week and culture', 0.5], ['Industry forums', 0.32], ['Research subscriptions', 0.09]] },
    { name: 'Digital initiatives', capex: true, items: [['Fintech partnerships across the value chain', 5.5], ['Agile adoption', 1.0]] },
    { name: 'Go to market', items: [['Launch budget for five MVPs', 2.9], ['Email and SMS for cross sell', 0.88], ['Product analytics', 0.46]] },
  ] },
  { group: 'Culture and learning', color: '#e0a32a', lines: [
    { name: 'Training and conferences', items: [['Conferences and meetups', 2.14], ['Product owner certifications', 1.56], ['Travel to learn', 1.4], ['Scrum master certifications and team rewards', 1.15], ['Design chapter learning', 0.65]] },
    { name: 'Food', items: [['Weekly lunch for 80 colleagues', 2.5], ['Fruit and snacks', 0.85]] },
    { name: 'Hub rituals', items: [['Weekly lunch and learns', 1.04], ['20 training sessions', 0.4], ['Rewards and recognition', 0.3]] },
  ] },
]
const sum = (xs: [string, number][]) => xs.reduce((a, [, v]) => a + v, 0)
const fmt = (v: number) => (v >= 1 ? v.toFixed(1) : v.toFixed(2)).replace(/\.0+$/, '')

function BudgetDiagram({ caption }: { caption: string }) {
  const [open, setOpen] = useState<string | null>('Specialist partners')
  const lines = BUDGET.flatMap((g) => g.lines.map((l) => ({ ...l, color: g.color, total: sum(l.items) })))
  const total = lines.reduce((a, l) => a + l.total, 0)
  const max = Math.max(...lines.map((l) => l.total))
  const capex = lines.filter((l) => l.capex).reduce((a, l) => a + l.total, 0)
  return (
    <Shell eyebrow="INNOVATION HUB · ANNUAL BUDGET" title={`Where KES ${total.toFixed(1)}M went`} body="Every line of the year’s plan, grouped four ways. Two thirds went on people. Open any line to see what it paid for." caption={caption} wide={0}>
      <div className="budget__top">
        {BUDGET.map((g) => {
          const v = g.lines.reduce((a, l) => a + sum(l.items), 0)
          return <div key={g.group}><p className="display-m" style={{ color: g.color }}>{Math.round((v / total) * 100)}%</p><p className="body-s"><b>{g.group}</b></p><p className="body-s muted">KES {v.toFixed(1)}M</p></div>
        })}
      </div>
      <div className="squad__bar" aria-hidden>
        {BUDGET.map((g, i) => (
          <motion.span key={g.group} style={{ background: g.color, flexGrow: g.lines.reduce((a, l) => a + sum(l.items), 0) }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }} />
        ))}
      </div>
      <p className="body-s muted">Running costs KES {(total - capex).toFixed(1)}M · equipment and one off investments KES {capex.toFixed(1)}M</p>
      <div className="budget">
        {BUDGET.map((g) => (
          <div key={g.group} className="budget__group">
            <p className="label" style={{ color: g.color }}>{g.group}</p>
            {g.lines.map((l) => {
              const t = sum(l.items)
              const isOpen = open === l.name
              return (
                <div key={l.name} className={`budget__line ${isOpen ? 'is-open' : ''}`}>
                  <button className="budget__row" onClick={() => setOpen(isOpen ? null : l.name)} aria-expanded={isOpen}>
                    <span className="budget__name">{l.name}{l.capex && <em> one off</em>}</span>
                    <span className="budget__track"><motion.span style={{ background: g.color }} initial={{ width: 0 }} whileInView={{ width: `${(t / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }} /></span>
                    <span className="budget__val">{fmt(t)}M</span>
                    <span className="budget__chev" aria-hidden>{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <motion.ul className="budget__items body-s" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.35, ease: EASE }}>
                      {l.items.map(([n, v]) => <li key={n}><span>{n}</span><span className="budget__dots" /><b>KES {fmt(v)}M</b></li>)}
                    </motion.ul>
                  )}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </Shell>
  )
}

// ---------------- Strategic design cards ----------------

const CARDS: [string, string, string][] = [
  ['Interviews', 'DISCOVER', 'Hear the story in people’s own words before you assume anything.'],
  ['Stakeholder Maps', 'DISCOVER', 'See who has power, who is affected and who is missing from the room.'],
  ['People Shadowing', 'DISCOVER', 'Watch what people do, not what they say they do.'],
  ['Culture Probes', 'DISCOVER', 'Diaries and kits that let people show their world when you are not there.'],
  ['Empathy Map', 'DEFINE', 'What they say, think, do and feel, on one page.'],
  ['Persona', 'DEFINE', 'Turn research into someone the whole team can design for.'],
  ['Experience Map', 'DEFINE', 'Lay out every step, feeling and touchpoint to find where it breaks.'],
  ['HMW Questions', 'DEFINE', 'Reframe a problem as “How might we…” so ideas can start.'],
  ['Brainstorming', 'DEVELOP', 'Go wide first. Quantity now, judgement later.'],
  ['Heaven & Hell', 'DEVELOP', 'Design the worst version to find what the best one must do.'],
  ['Future Scenarios', 'DEVELOP', 'Picture plausible futures and test ideas against each one.'],
  ['Idea Napkin', 'DEVELOP', 'Fit an idea on a napkin: who, what, why it wins.'],
  ['2 by 2 Axis', 'DELIVER', 'Plot ideas on two axes to choose what to build first.'],
  ['Feedback Grid', 'DELIVER', 'Likes, criticism, questions and ideas, captured after every test.'],
  ['Elevator Pitch', 'DELIVER', 'If you cannot say it in 30 seconds, it is not ready.'],
  ['LEGOs', 'DELIVER', 'Build it with your hands to think it through together.'],
]

function CardsDiagram({ caption }: { caption: string }) {
  return (
    <Shell eyebrow="TOOLKIT · 44 CARDS" title="Strategic Design Tools" body="One method per card, grouped by the moment you need it: discover, define, develop and deliver. Teams pick a card, run the method and pin the output to the wall." caption={caption} wide={0}>
      <Stagger className="sdcards">
        {CARDS.map(([t, phase, when]) => (
          <Item key={t} className="sdcard">
            <div className="sdcard__inner" tabIndex={0}>
              <div className="sdcard__face">
                <span className="sdcard__corner sdcard__corner--tr" /><span className="sdcard__corner sdcard__corner--bl" />
                <p className="sdcard__title">{t}</p>
                <p className="sdcard__foot">Strategic Design Tools</p>
              </div>
              <div className="sdcard__back">
                <p className="label accent">{phase}</p>
                <p className="sdcard__when">{when}</p>
              </div>
            </div>
          </Item>
        ))}
      </Stagger>
    </Shell>
  )
}

// ---------------- Circle Studio: the credit path (example price KES 500) ----------------

const CREDIT: [string, string, string, string][] = [
  ['01', 'Till activated', '5 customers', 'Your record starts'],
  ['02', 'Steady sales', '120 sales', 'KES 40,000'],
  ['03', 'Supplier verified', '280 sales', 'KES 93,000'],
  ['04', 'Credit unlocked', '400 sales', 'KES 133,000'],
]

function CreditDiagram({ caption }: { caption: string }) {
  return (
    <Shell eyebrow="CIRCLE STUDIO · CREDIT PATH" title="Every sale moves you up" body="Four levels, built from the price of what the business already sells. Each one shows what to do and what it opens." caption={caption} wide={0}>
      <Stagger className="credit">
        {CREDIT.map(([n, title, need, get], i) => (
          <Item key={n} className="credit__level">
            <p className="label accent">LEVEL {n}</p>
            <div className="credit__bar"><motion.div initial={{ width: 0 }} whileInView={{ width: `${(i + 1) * 25}%` }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE, delay: 0.2 + i * 0.12 }} /></div>
            <h4 className="credit__title">{title}</h4>
            <p className="body-m muted">{need}</p>
            <p className="credit__get">{get}</p>
          </Item>
        ))}
      </Stagger>
    </Shell>
  )
}

export function Diagram({ name, caption }: { name: DiagramName; caption: string }) {
  switch (name) {
    case 'pdf': return <PdfDiagram caption={caption} />
    case 'roles': return <RolesDiagram caption={caption} />
    case 'innovation': return <InnovationDiagram caption={caption} />
    case 'roadmap': return <RoadmapDiagram caption={caption} />
    case 'kpi': return <KpiDiagram caption={caption} />
    case 'workshop': return <WorkshopDiagram caption={caption} />
    case 'validation': return <ValidationDiagram caption={caption} />
    case 'insight': return <InsightDiagram caption={caption} />
    case 'blueprint': return <BlueprintDiagram caption={caption} />
    case 'agent': return <AgentDiagram caption={caption} />
    case 'ziidi': return <ZiidiDiagram caption={caption} />
    case 'squad': return <SquadDiagram caption={caption} />
    case 'budget': return <BudgetDiagram caption={caption} />
    case 'cards': return <CardsDiagram caption={caption} />
    case 'credit': return <CreditDiagram caption={caption} />
  }
}
