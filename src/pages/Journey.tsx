import { asset } from '../data/base'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'motion/react'
import { CHAPTERS, DESTINATION, LINKS, type Chapter } from '../data/content'
import { Button, EASE } from '../components/ui'
import { Page } from '../components/chrome'

const TOTAL = 10 // 9 chapters + the destination

function useViewport() {
  const [vp, setVp] = useState({ w: window.innerWidth, h: window.innerHeight })
  useEffect(() => {
    const on = () => setVp({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return vp
}

const pad = (n: number) => String(n).padStart(2, '0')
const chapterHref = (c: Chapter) => (c.story ? `/story/${c.story}` : `/work/${c.caseSlug}`)

// ---------------------------------------------------------------- Intro

export function JourneyIntro() {
  return (
    <Page className="intro">
      <header className="hud hud--top">
        <Link to="/" className="brand">Remy Ngatia</Link>
        <p className="label muted hud__mid">HEAD OF UX &amp; PRODUCT · NAIROBI · OPEN TO REMOTE</p>
        <Button variant="secondary" arrow={false} href={LINKS.cv} className="hide-sm-text">
          <span className="only-lg">Download CV</span><span className="only-sm">CV</span>
        </Button>
      </header>

      <section className="intro__hero">
        <motion.p className="label accent" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}>
          A CAREER IN 9 STOPS · 2014 → NOW
        </motion.p>
        <h1 className="intro__title">
          {['12 years.', 'One road.'].map((line, i) => (
            <span key={line} className="intro__line">
              <motion.span
                className={i ? 'accent' : ''}
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.2 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div className="intro__side" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}>
          <p className="body-l muted">From art direction in Dubai to leading AI adoption at Safaricom. Travel the road, stop anywhere, and open the story behind each chapter.</p>
          <div className="intro__ctas">
            <Button to="/journey/1" className="intro__start">
              <span className="only-lg">Start the journey</span><span className="only-sm">Start the journey ↓</span>
            </Button>
            <Button to="/projects" variant="secondary">My projects</Button>
          </div>
        </motion.div>
      </section>

      <motion.div
        className="intro__road"
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        animate={{ clipPath: 'inset(0 0% 0 0)' }}
        transition={{ duration: 1.6, ease: EASE, delay: 0.4 }}
      >
        <img src={asset('/assets/road-intro.svg')} alt="" />
      </motion.div>
      <p className="label muted intro__hint">9 CHAPTERS · 1 NEXT STOP</p>
    </Page>
  )
}

// ---------------------------------------------------------------- Journey (router)

export function Journey() {
  const { w } = useViewport()
  return w < 820 ? <JourneyMobile /> : <JourneyDesktop />
}

// ---------------------------------------------------------------- Desktop: horizontal road

const PIN_X = (n: number) => 760 + (n - 1) * 640 // pin centre on the track (track starts at -40)
const DEST_X = 6680 + 260

function JourneyDesktop() {
  const { n: param } = useParams()
  const navigate = useNavigate()
  const n = Math.min(Math.max(parseInt(param ?? '1', 10) || 1, 1), TOTAL)
  const { w, h } = useViewport()

  const scale = Math.min(Math.max(h / 900, 0.62), 1.15)
  const focusX = n === TOTAL ? DEST_X : PIN_X(n)
  const x = w / 2 - (focusX - 40) * scale

  const go = (to: number) => navigate(`/journey/${Math.min(Math.max(to, 1), TOTAL)}`)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(n + 1)
      if (e.key === 'ArrowLeft') go(n - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const current = CHAPTERS[n - 1]
  const next = CHAPTERS[n]

  return (
    <Page className="journey">
      <header className="hud hud--top hud--glass">
        <Link to="/" className="brand">Remy Ngatia</Link>
        <p className="label muted hud__mid">THE JOURNEY · 2014 → NOW</p>
        <div className="hud__actions">
          <Button variant="secondary" arrow={false} href={LINKS.cv}>Download CV</Button>
          <Button arrow={false} to="/journey/10">Get in touch</Button>
        </div>
      </header>

      <div className="journey__stage">
        <motion.div
          className="track"
          style={{ height: 900, width: 7420 }}
          initial={false}
          animate={{ x, y: '-50%', scale }}
          transition={{ type: 'spring', stiffness: 60, damping: 18, mass: 1 }}
        >
          <motion.div
            className="track__words"
            initial={{ opacity: 0, x: 160 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            {CHAPTERS.map((c, i) => (
              <span key={c.word} style={{ left: c.wordX, top: i % 2 ? 600 : 20 }}>{c.word}</span>
            ))}
          </motion.div>

          <div className="track__road">
            <img className="road" src={asset('/assets/road.svg')} alt="" />
            <img className="road road--line" src={asset('/assets/road-line.svg')} alt="" />
            {CHAPTERS.map((c, i) => {
              const top = i % 2 === 0
              return (
                <div key={c.n}>
                  <motion.button
                    className={`pin ${c.n === n ? 'pin--on' : ''}`}
                    style={{ left: PIN_X(c.n) - 15, top: top ? 565 : 345 }}
                    onClick={() => go(c.n)}
                    aria-label={`Go to chapter ${c.n}: ${c.title}`}
                    whileHover={{ scale: 1.25 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <img src={asset(`/assets/pin-0${c.n}.svg`)} alt="" width={30} height={30} />
                  </motion.button>
                  <motion.div
                    className="stem"
                    style={{ left: PIN_X(c.n) - 1, top: top ? 460 : 375, originY: top ? 1 : 0 }}
                    initial={false}
                    animate={{ scaleY: c.n === n ? 1 : 0.6, opacity: c.n === n ? 1 : 0.35 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                </div>
              )
            })}
          </div>

          {CHAPTERS.map((c, i) => (
            <Milestone key={c.n} c={c} active={c.n === n} index={i} onFocus={() => go(c.n)} />
          ))}

          <motion.div
            className="destination"
            style={{ left: 6680, top: 234 }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: n === TOTAL ? 1 : 0.5, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            onClick={() => n !== TOTAL && go(TOTAL)}
          >
            <Destination />
          </motion.div>
        </motion.div>
      </div>

      <footer className="hud hud--bottom hud--glass">
        <motion.div animate={{ opacity: n > 1 ? 1 : 0, pointerEvents: n > 1 ? 'auto' : 'none' }}>
          <button className="btn btn--secondary btn--lg" onClick={() => go(n - 1)}>←  Back</button>
        </motion.div>
        <div className="progress">
          <p className="label">
            {n === TOTAL ? 'NEXT STOP · YOUR TEAM' : `CHAPTER ${pad(n)} / 09 · ${current.title.toUpperCase()}`}
          </p>
          <div className="progress__rail">
            <motion.div className="progress__fill" animate={{ width: `${(n / TOTAL) * 100}%` }} transition={{ duration: 0.6, ease: EASE }} />
          </div>
          <p className="label muted small">USE ← → KEYS, OR CLICK ANY PIN</p>
        </div>
        <motion.div animate={{ opacity: n < TOTAL ? 1 : 0, pointerEvents: n < TOTAL ? 'auto' : 'none' }}>
          <button className="btn btn--primary btn--lg" onClick={() => go(n + 1)}>
            <span className="truncate">Next: {next ? next.title : 'Next stop'}</span><span className="btn__arrow">→</span>
          </button>
        </motion.div>
      </footer>
    </Page>
  )
}

function Milestone({ c, active, index, onFocus }: { c: Chapter; active: boolean; index: number; onFocus: () => void }) {
  return (
    <motion.article
      className={`milestone ${active ? 'milestone--on' : ''}`}
      style={{ left: 580 + index * 640, top: c.cardTop }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: active ? 1 : 0.35, y: 0 }}
      whileHover={{ opacity: 1, y: -6 }}
      transition={{ duration: 0.6, ease: EASE }}
      onClick={() => !active && onFocus()}
    >
      <MilestoneBody c={c} active={active} />
    </motion.article>
  )
}

function MilestoneBody({ c, active }: { c: Chapter; active: boolean }) {
  return (
    <>
      <div className="milestone__top">
        <span className="pill label">{c.pill}</span>
        <span className="label muted">CHAPTER {pad(c.n)}</span>
      </div>
      <h3 className="milestone__title">{c.title}</h3>
      <p className="ui-m accent">{c.org}</p>
      <p className="body-s muted">{c.body}</p>
      <div className="milestone__foot">
        <span className="label">{c.footer}</span>
        <Link to={chapterHref(c)} className={`cta ${active ? 'cta--on' : ''}`} onClick={(e) => e.stopPropagation()}>
          Open chapter <span className="btn__arrow">→</span>
        </Link>
      </div>
    </>
  )
}

function Destination() {
  return (
    <>
      <p className="label">{DESTINATION.eyebrow}</p>
      <h2 className="display-l">{DESTINATION.title}</h2>
      <p className="body-l">{DESTINATION.body}</p>
      <div className="destination__btns">
        <a className="btn btn--white" href={LINKS.email}><span>Email me</span><span className="btn__arrow">→</span></a>
        <a className="btn btn--ghost" href={LINKS.cv}>Download CV</a>
        <Link className="btn btn--ghost" to="/projects">My projects</Link>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- Mobile: vertical road

function JourneyMobile() {
  const { n: param } = useParams()
  const n = parseInt(param ?? '1', 10) || 1
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 70%', 'end 80%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 80, damping: 20 })

  // Jump to the requested chapter on load (e.g. coming back from a case study).
  useLayoutEffect(() => {
    const el = document.getElementById(n >= TOTAL ? 'm-dest' : `m-ch-${n}`)
    if (el && n > 1) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90 })
    else window.scrollTo({ top: 0 })
  }, [n])

  const [active, setActive] = useState(1)
  const progress = active / TOTAL

  return (
    <Page className="journey-m">
      <header className="hud hud--top hud--glass">
        <Link to="/" className="brand">Remy Ngatia</Link>
        <Button variant="secondary" arrow={false} href={LINKS.cv}>CV</Button>
      </header>

      <div className="mtrack" ref={trackRef}>
        <svg className="mtrack__road" viewBox="0 0 88 1000" preserveAspectRatio="none" aria-hidden>
          <path d="M44 0 C 10 60, 78 120, 44 180 S 10 300, 44 360 S 78 480, 44 540 S 10 660, 44 720 S 78 840, 44 900 S 30 960, 44 1000" stroke="var(--fg)" strokeWidth="22" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <motion.path d="M44 0 C 10 60, 78 120, 44 180 S 10 300, 44 360 S 78 480, 44 540 S 10 660, 44 720 S 78 840, 44 900 S 30 960, 44 1000" stroke="#fff" strokeWidth="2" strokeDasharray="8 10" fill="none" vectorEffect="non-scaling-stroke" style={{ pathLength: draw }} />
        </svg>

        {CHAPTERS.map((c) => (
          <motion.section
            key={c.n}
            id={`m-ch-${c.n}`}
            className="mrow"
            onViewportEnter={() => setActive(c.n)}
            viewport={{ margin: '-45% 0px -45% 0px' }}
          >
            <span className="mrow__pin"><img src={asset(`/assets/pin-0${c.n}.svg`)} alt="" width={22} height={22} /></span>
            <span className="mrow__stem" />
            <motion.article
              className={`milestone milestone--m ${active === c.n ? 'milestone--on' : ''}`}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <MilestoneBody c={c} active={active === c.n} />
            </motion.article>
            <span className="mrow__word" aria-hidden>{c.word}</span>
          </motion.section>
        ))}

        <motion.div
          id="m-dest"
          className="destination destination--m"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          onViewportEnter={() => setActive(TOTAL)}
          viewport={{ once: false, margin: '0px 0px -20% 0px' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <Destination />
        </motion.div>
      </div>

      <footer className="hud hud--bottom-m hud--glass">
        <div className="progress__rail progress__rail--m"><motion.div className="progress__fill" animate={{ width: `${progress * 100}%` }} /></div>
        <p className="label muted">{active >= TOTAL ? 'NEXT STOP · YOUR TEAM' : `CHAPTER ${pad(active)} / 09 · SCROLL TO TRAVEL ↓`}</p>
      </footer>
    </Page>
  )
}
