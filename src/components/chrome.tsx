import { asset } from '../data/base'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { LINKS } from '../data/content'
import { Button, EASE, Reveal } from './ui'

const NAV = [
  { label: 'The journey', to: '/journey/1' },
  { label: 'Projects', to: '/projects' },
  { label: 'Leadership', to: '/work/leadership' },
]

/** Top nav used on the case study pages. */
export function SiteNav() {
  const [open, setOpen] = useState(false)
  // Full-screen drawer: lock the page behind it and close on Escape.
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open])
  return (
    <motion.header
      className={`site-nav ${open ? 'site-nav--open' : ''}`}
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <Link to="/" className="ui-m site-nav__name">Remy Ngatia</Link>
      <nav className="site-nav__links body-m muted" aria-label="Main">
        {NAV.map((l) => <Link key={l.label} to={l.to} className="link">{l.label}</Link>)}
        <a href={LINKS.cv} className="link">CV</a>
      </nav>
      <div className="site-nav__right">
        <div className="status">
          <span className="status__dot" aria-hidden>
            <img src={asset('/assets/dot.svg')} alt="" width={8} height={8} />
          </span>
          <span className="label muted">Open to Head of UX / Chief roles</span>
        </div>
        <Button variant="secondary" href={LINKS.email}>Get in touch</Button>
      </div>
      <button className="menu-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className={open ? 'is-open' : ''} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <nav className="mobile-menu__links" aria-label="Menu">
              {[...NAV.map((l) => ({ ...l, href: undefined as string | undefined })), { label: 'CV', to: '', href: LINKS.cv }].map((l, i) => (
                <motion.div key={l.label} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE, delay: 0.12 + i * 0.05 }}>
                  {l.href
                    ? <a href={l.href} className="mobile-menu__link">{l.label}</a>
                    : <Link to={l.to} onClick={() => setOpen(false)} className="mobile-menu__link">{l.label}</Link>}
                </motion.div>
              ))}
            </nav>
            <motion.div className="mobile-menu__foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <div className="status">
                <span className="status__dot" aria-hidden><img src={asset('/assets/dot.svg')} alt="" width={8} height={8} /></span>
                <span className="label muted">Open to Head of UX / Chief roles</span>
              </div>
              <Button href={LINKS.email} className="mobile-menu__cta">Get in touch</Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export function Contact() {
  return (
    <footer className="contact" id="contact">
      <Reveal><h2 className="display-xl">Let’s build what’s next.</h2></Reveal>
      <Reveal className="ctas" delay={0.1}>
        <Button href={LINKS.email}>Email me</Button>
        <Button variant="secondary" href={LINKS.linkedin}>LinkedIn</Button>
        <Button variant="secondary" href={LINKS.youtube}>YouTube channel</Button>
      </Reveal>
      <div className="contact__legal label muted">
        <p>© 2026 Remy Ngatia · <Link to="/90s">View the 90s edition</Link></p>
        <p>Nairobi, Kenya</p>
      </div>
    </footer>
  )
}

/** Wraps each route so pages fade between each other. */
export function Page({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.main
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      {children}
    </motion.main>
  )
}
