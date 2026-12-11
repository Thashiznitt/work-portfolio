import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CHAPTERS, HOME, LINKS, WORK, DESTINATION, CASES, type CaseSlug } from '../data/content'
import { RetroBrowser, CASE_FILE } from './RetroCase'
import '../retro.css'

type WinId = 'about' | 'work' | 'journey' | 'toolbox' | 'contact' | 'case'

const WINDOWS: Record<WinId, { title: string; icon: IconName; x: number; y: number; w: number }> = {
  about: { title: 'About_Remy.txt', icon: 'doc', x: 140, y: 36, w: 520 },
  work: { title: 'My Projects', icon: 'folder', x: 690, y: 150, w: 600 },
  journey: { title: 'Career.exe', icon: 'globe', x: 200, y: 80, w: 560 },
  toolbox: { title: 'Toolbox', icon: 'disk', x: 420, y: 60, w: 470 },
  contact: { title: 'Guestbook', icon: 'mail', x: 520, y: 170, w: 400 },
  case: { title: 'RemyNet Navigator', icon: 'net', x: 150, y: 34, w: 900 },
}
const ORDER: WinId[] = ['about', 'work', 'journey', 'toolbox', 'contact']
const ALL: WinId[] = [...ORDER, 'case']
const ICON_LABEL: Record<WinId, string> = { about: 'About me', work: 'Projects', journey: 'Career.exe', toolbox: 'Toolbox', contact: 'Guestbook', case: 'Case studies' }

type IconName = 'doc' | 'folder' | 'globe' | 'disk' | 'mail' | 'cv' | 'modern' | 'net' | 'lead'

/** Chunky 16px pixel icons, scaled up with crisp edges. */
function Icon({ name, size = 32 }: { name: IconName; size?: number }) {
  const p: Record<IconName, React.ReactNode> = {
    doc: (<><path d="M3 1h7l3 3v11H3z" fill="#fff" stroke="#000" /><path d="M5 6h6M5 8h6M5 10h6M5 12h4" stroke="#000080" /></>),
    folder: (<><path d="M1 4h5l1 1h8v9H1z" fill="#ffd34e" stroke="#000" /><path d="M1 7h14" stroke="#c89b00" /></>),
    globe: (<><circle cx="8" cy="8" r="6.5" fill="#3fa9f5" stroke="#000" /><path d="M4 5h3v2H5v3H3M9 4h3v3h-2v4H8" fill="#2fb34a" stroke="#1d7a30" /></>),
    disk: (<><path d="M2 2h11l1 1v11H2z" fill="#2b2bd6" stroke="#000" /><path d="M5 2h6v4H5z" fill="#d9d9d9" /><path d="M4 9h8v5H4z" fill="#fff" /></>),
    mail: (<><path d="M1 4h14v9H1z" fill="#fff" stroke="#000" /><path d="M1 4l7 5 7-5" fill="none" stroke="#000" /></>),
    cv: (<><path d="M3 1h7l3 3v11H3z" fill="#fff" stroke="#000" /><rect x="4" y="9" width="8" height="4" fill="#c00" /><path d="M5 4h4M5 6h6" stroke="#000" /></>),
    net: (<><circle cx="8" cy="8" r="6.5" fill="#0b2e8a" stroke="#000" /><path d="M1.5 8h13M8 1.5c-3 3-3 10 0 13M8 1.5c3 3 3 10 0 13" fill="none" stroke="#9fd3ff" /><path d="M3 13l10-10" stroke="#ffd400" strokeWidth="1.5" /></>),
    lead: (<><path d="M3 1h7l3 3v11H3z" fill="#fff" stroke="#000" /><circle cx="6" cy="7" r="1.5" fill="#3346ff" /><circle cx="10" cy="7" r="1.5" fill="#3346ff" /><path d="M4.5 11.5c0-2 3-2 3 0M8.5 11.5c0-2 3-2 3 0" fill="none" stroke="#3346ff" /><path d="M5 3h4" stroke="#000" /></>),
    modern: (<><rect x="1.5" y="2.5" width="13" height="9" fill="#3346ff" stroke="#000" /><path d="M6 14h4M8 11.5v2.5" stroke="#000" /><path d="M4 9l2-3 2 2 2-3 2 4" fill="none" stroke="#fff" /></>),
  }
  return <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden>{p[name]}</svg>
}

function useIsSmall() {
  const [s, set] = useState(() => typeof window !== 'undefined' && window.innerWidth < 760)
  useEffect(() => {
    const on = () => set(window.innerWidth < 760)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return s
}

function Clock() {
  const [t, setT] = useState(() => new Date())
  useEffect(() => { const i = setInterval(() => setT(new Date()), 15000); return () => clearInterval(i) }, [])
  return <span className="r-tray">{t.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
}

function Boot({ done }: { done: () => void }) {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const i = setInterval(() => setPct((p) => { if (p >= 100) { clearInterval(i); setTimeout(done, 250); return 100 } return p + 7 }), 70)
    return () => clearInterval(i)
  }, [done])
  return (
    <motion.div className="r-boot" exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={done}>
      <p className="r-boot__logo">RemyOS <span>98</span></p>
      <p className="r-boot__sub">Loading 12 years of work…</p>
      <div className="r-progress"><div style={{ width: `${pct}%` }} /></div>
      <p className="r-boot__skip">click to skip</p>
    </motion.div>
  )
}

type WinProps = {
  id: WinId; z: number; focus: () => void; close: () => void; minimise: () => void; small: boolean
  desk: React.RefObject<HTMLDivElement | null>; children: React.ReactNode
}

/** Navy title bar with the three classic buttons. Double click maximises. */
function TitleBar({ title, icon, close, minimise, max, toggleMax, small }: { title: string; icon: IconName; close: () => void; minimise: () => void; max: boolean; toggleMax: () => void; small: boolean }) {
  return (
    <header className="r-title" onDoubleClick={small ? undefined : toggleMax}>
      <Icon name={icon} size={16} />
      <span className="r-title__text">{title}</span>
      <div className="r-title__btns">
        <button className="r-btn r-btn--tiny" aria-label="Minimise" onClick={minimise}>_</button>
        {!small && <button className="r-btn r-btn--tiny" aria-label={max ? 'Restore' : 'Maximise'} onClick={toggleMax}>{max ? '❐' : '□'}</button>}
        <button className="r-btn r-btn--tiny" aria-label="Close" onClick={close}>×</button>
      </div>
    </header>
  )
}

function About() {
  return (
    <div className="r-about">
      <div className="r-about__head">
        <div className="r-avatar" aria-hidden>RN</div>
        <div>
          <h1 className="r-h1">Remy Ngatia</h1>
          <p className="r-sub">Head of UX · Design Research · Product</p>
          <span className="r-blink">● On a career break · open to Head of UX / Chief roles</span>
        </div>
      </div>
      <p>{HOME.intro}</p>
      <div className="r-stats">
        {HOME.metrics.map((m) => (
          <div key={m.label} className="r-inset"><b>{m.value}</b><span>{m.label}</span></div>
        ))}
      </div>
      <fieldset className="r-group">
        <legend>Experience</legend>
        <table className="r-table">
          <tbody>{HOME.experience.map((e) => <tr key={e.years}><td>{e.years}</td><td><b>{e.role}</b><br />{e.company}</td></tr>)}</tbody>
        </table>
      </fieldset>
      <p className="r-small">{HOME.education}</p>
    </div>
  )
}

function Work({ onOpen }: { onOpen: (s: CaseSlug) => void }) {
  const [sel, setSel] = useState<string>('safaricom-ai')
  const items = Object.values(WORK)
  const cur = items.find((i) => i.slug === sel)!
  return (
    <div className="r-explorer">
      <div className="r-toolbar"><span>Address</span><div className="r-field">C:\Remy\Projects\{cur.slug}</div></div>
      <div className="r-explorer__grid">
        <ul className="r-list r-inset" role="listbox" aria-label="Projects">
          {items.map((i) => (
            <li key={i.slug} role="option" aria-selected={i.slug === sel} className={i.slug === sel ? 'is-sel' : ''} onClick={() => setSel(i.slug)} onDoubleClick={() => onOpen(i.slug)}>
              <Icon name="folder" size={16} /> {i.tags[0]}
            </li>
          ))}
        </ul>
        <div className="r-preview">
          <h2 className="r-h2">{cur.title}</h2>
          <p>{cur.body}</p>
          <p className="r-marquee-wrap"><span className="r-badge">★ {cur.stat}</span></p>
          <div className="r-wizard__btns" style={{ justifyContent: 'flex-start' }}>
            <button className="r-btn r-btn--default" onClick={() => onOpen(cur.slug)}>Open {CASE_FILE[cur.slug]}</button>
            <Link className="r-btn" to={`/work/${cur.slug}`}>Modern version</Link>
          </div>
        </div>
      </div>
      <div className="r-status"><span>{items.length} object(s)</span><span>Double click to open</span></div>
    </div>
  )
}

function Journey() {
  const [i, setI] = useState(0)
  const c = CHAPTERS[i]
  return (
    <div className="r-wizard">
      <div className="r-wizard__side" aria-hidden><span>{c.word}</span></div>
      <div className="r-wizard__main">
        <p className="r-small">Step {i + 1} of {CHAPTERS.length} · {c.pill.replace('→', 'to')}</p>
        <h2 className="r-h2">{c.title}</h2>
        <p className="r-org">{c.org}</p>
        <p>{c.body}</p>
        <div className="r-progress r-progress--small"><div style={{ width: `${((i + 1) / CHAPTERS.length) * 100}%` }} /></div>
        <div className="r-wizard__btns">
          <button className="r-btn" disabled={i === 0} onClick={() => setI(i - 1)}>&lt; Back</button>
          {i < CHAPTERS.length - 1
            ? <button className="r-btn r-btn--default" onClick={() => setI(i + 1)}>Next &gt;</button>
            : <a className="r-btn r-btn--default" href={LINKS.email}>Finish</a>}
        </div>
        {i === CHAPTERS.length - 1 && <p className="r-small">{DESTINATION.title}</p>}
      </div>
    </div>
  )
}

const TOOLS = ['Interviews', 'Stakeholder Maps', 'Empathy Map', 'Persona', 'Experience Map', 'HMW Questions', 'Brainstorming', 'Heaven & Hell', 'Future Scenarios', '2 by 2 Axis', 'Feedback Grid', 'LEGOs']
const SKILLS = [['Design research', 95], ['Service design', 90], ['Product strategy', 88], ['AI agent UX', 85], ['Prototyping in code', 75]] as const

function Toolbox() {
  return (
    <div>
      <fieldset className="r-group">
        <legend>Skills</legend>
        {SKILLS.map(([s, v]) => (
          <div key={s} className="r-skill"><span>{s}</span><div className="r-progress r-progress--small"><motion.div initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 0.9, ease: 'easeOut' }} /></div></div>
        ))}
      </fieldset>
      <fieldset className="r-group">
        <legend>Strategic Design Tools · 12 of 44 cards</legend>
        <div className="r-cards">{TOOLS.map((t) => <span key={t} className="r-card">{t}</span>)}</div>
      </fieldset>
    </div>
  )
}

function Contact() {
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const href = `${LINKS.email}?subject=${encodeURIComponent(`Hello from ${name || 'your guestbook'}`)}&body=${encodeURIComponent(msg)}`
  return (
    <div className="r-form">
      <p>Thanks for stopping by! Sign my guestbook and it will open in your email app.</p>
      <label>Your name<input className="r-field" value={name} onChange={(e) => setName(e.target.value)} /></label>
      <label>Message<textarea className="r-field" rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
      <div className="r-wizard__btns">
        <a className="r-btn" href={LINKS.cv} download>Download CV</a>
        <a className="r-btn r-btn--default" href={href}>Send</a>
      </div>
    </div>
  )
}


export function Retro() {
  const small = useIsSmall()
  const desk = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const params = useParams<{ slug?: string }>()
  const routeSlug = params.slug && params.slug in CASES ? (params.slug as CaseSlug) : null
  const [booted, setBooted] = useState(() => typeof sessionStorage !== 'undefined' && sessionStorage.getItem('remyos') === '1')
  const [open, setOpen] = useState<WinId[]>(routeSlug ? ['about', 'work', 'case'] : ['about', 'work'])
  const [mini, setMini] = useState<WinId[]>([])
  const [stack, setStack] = useState<WinId[]>(routeSlug ? ['work', 'about', 'case'] : ['work', 'about'])
  const [hist, setHist] = useState<{ list: CaseSlug[]; i: number }>({ list: [routeSlug ?? 'leadership'], i: 0 })
  const caseSlug = hist.list[hist.i]
  const finishBoot = () => { sessionStorage.setItem('remyos', '1'); setBooted(true) }
  const [start, setStart] = useState(false)
  const [hits] = useState(() => 4096 + Math.floor((Date.now() / 86400000) % 1000))

  useEffect(() => { document.title = 'RemyOS 98 · Remy Ngatia' }, [])

  const focus = (id: WinId) => setStack((s) => [...s.filter((x) => x !== id), id])
  const launch = (id: WinId) => {
    setOpen((o) => (o.includes(id) ? o : [...o, id]))
    setMini((m) => m.filter((x) => x !== id))
    focus(id)
    setStart(false)
    if (small) setTimeout(() => document.querySelector(`.r-win[aria-label="${WINDOWS[id].title}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }
  const close = (id: WinId) => {
    setOpen((o) => o.filter((x) => x !== id)); setMini((m) => m.filter((x) => x !== id))
    if (id === 'case') navigate('/90s', { replace: true })
  }
  const showCase = (i: number, list = hist.list) => {
    setHist({ list, i })
    navigate(`/90s/work/${list[i]}`, { replace: true })
    launch('case')
  }
  const openCase = (slug: CaseSlug) => {
    if (open.includes('case') && slug === caseSlug) return launch('case')
    const list = open.includes('case') ? [...hist.list.slice(0, hist.i + 1), slug] : [slug]
    showCase(list.length - 1, list)
  }
  const minimise = (id: WinId) => setMini((m) => [...m, id])
  const taskClick = (id: WinId) => {
    const top = stack[stack.length - 1] === id && !mini.includes(id)
    if (top) minimise(id); else launch(id)
  }

  const visible = ALL.filter((id) => open.includes(id) && !mini.includes(id))
  const ordered = small ? [...visible].sort((a, b) => stack.indexOf(b) - stack.indexOf(a)) : visible

  return (
    <main className="retro">
      <AnimatePresence>{!booted && <Boot done={finishBoot} />}</AnimatePresence>

      <div className="r-desk" ref={desk} onPointerDown={(e) => { if (e.target === e.currentTarget) setStart(false) }}>
        <div className="r-marquee" aria-hidden><span>★ Welcome to Remy’s homepage ★ Best viewed at 800×600 ★ 12 years of UX, research and product ★ Now with 50M+ customers ★ Sign the guestbook! ★</span></div>

        <nav className="r-icons" aria-label="Desktop">
          {ORDER.map((id) => (
            <button key={id} className="r-icon" onDoubleClick={() => launch(id)} onClick={() => small && launch(id)}>
              <Icon name={WINDOWS[id].icon} /><span>{ICON_LABEL[id]}</span>
            </button>
          ))}
          <button className="r-icon" onDoubleClick={() => openCase('leadership')} onClick={() => small && openCase('leadership')}><Icon name="lead" /><span>Leadership.htm</span></button>
          <a className="r-icon" href={LINKS.cv} download><Icon name="cv" /><span>CV.pdf</span></a>
          <Link className="r-icon" to="/"><Icon name="modern" /><span>Modern site</span></Link>
        </nav>

        <div className={small ? 'r-stack' : undefined}>
          <AnimatePresence>
            {ordered.map((id) => {
              const body = id === 'about' ? <About /> : id === 'work' ? <Work onOpen={openCase} /> : id === 'journey' ? <Journey />
                : id === 'toolbox' ? <Toolbox /> : id === 'contact' ? <Contact />
                : <RetroBrowser slug={caseSlug} go={openCase} history={{ back: hist.list[hist.i - 1], fwd: hist.list[hist.i + 1], onBack: () => showCase(hist.i - 1), onFwd: () => showCase(hist.i + 1) }} />
              return (
                <DraggableWin key={id} id={id} caseTitle={CASE_FILE[caseSlug]} z={10 + stack.indexOf(id)} small={small} desk={desk}
                  focus={() => focus(id)} close={() => close(id)} minimise={() => minimise(id)}>
                  {body}
                </DraggableWin>
              )
            })}
          </AnimatePresence>
        </div>

        <div className="r-badges" aria-hidden>
          <span className="r-construction">🚧 UNDER CONSTRUCTION 🚧</span>
          <span className="r-counter">You are visitor <b>{String(hits).padStart(6, '0')}</b></span>
        </div>
      </div>

      <AnimatePresence>
        {start && (
          <motion.div className="r-start" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.12 }}>
            <div className="r-start__side"><span>RemyOS 98</span></div>
            <ul>
              {ORDER.map((id) => <li key={id}><button onClick={() => launch(id)}><Icon name={WINDOWS[id].icon} size={24} /> {ICON_LABEL[id]}</button></li>)}
              <li><button onClick={() => openCase('leadership')}><Icon name="net" size={24} /> Leadership.htm</button></li>
              <li className="r-sep" />
              <li><a href={LINKS.cv} download><Icon name="cv" size={24} /> Download CV</a></li>
              <li><Link to="/"><Icon name="modern" size={24} /> Shut down (back to 2026)</Link></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="r-taskbar">
        <button className={`r-btn r-start-btn ${start ? 'is-down' : ''}`} onClick={() => setStart((s) => !s)} aria-expanded={start}>
          <span className="r-flag" aria-hidden /> Start
        </button>
        <div className="r-tasks">
          {ALL.filter((id) => open.includes(id)).map((id) => (
            <button key={id} className={`r-btn r-task ${stack[stack.length - 1] === id && !mini.includes(id) ? 'is-down' : ''}`} onClick={() => taskClick(id)}>
              <Icon name={WINDOWS[id].icon} size={16} /><span>{WINDOWS[id].title}</span>
            </button>
          ))}
        </div>
        <Clock />
      </footer>
    </main>
  )
}

/** A window that drags by its title bar only. */
function DraggableWin(props: WinProps & { caseTitle?: string }) {
  const { id, z, focus, close, minimise, small, desk, children, caseTitle } = props
  const w = WINDOWS[id]
  const [max, setMax] = useState(id === 'case')
  const [pos, setPos] = useState({ x: w.x, y: w.y })
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null)

  const onDown = (e: React.PointerEvent) => {
    if (small || max || (e.target as HTMLElement).closest('button')) return
    focus()
    drag.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d) return
    const r = desk.current?.getBoundingClientRect()
    const maxX = (r?.width ?? 1200) - 120
    const maxY = (r?.height ?? 800) - 40
    setPos({ x: Math.min(maxX, Math.max(-w.w + 120, d.ox + e.clientX - d.sx)), y: Math.min(maxY, Math.max(0, d.oy + e.clientY - d.sy)) })
  }
  const onUp = () => { drag.current = null }

  return (
    <motion.section
      className={`r-win ${max ? 'is-max' : ''}`}
      style={small || max ? { zIndex: z } : { zIndex: z, left: pos.x, top: pos.y, width: w.w }}
      initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.14, ease: 'easeOut' }}
      onPointerDown={focus}
      aria-label={w.title}
    >
      <div onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <TitleBar title={id === 'case' ? `${w.title} · ${caseTitle ?? ''}` : w.title} icon={w.icon} close={close} minimise={minimise} max={max} toggleMax={() => setMax((m) => !m)} small={small} />
      </div>
      <div className="r-win__body">{children}</div>
    </motion.section>
  )
}
