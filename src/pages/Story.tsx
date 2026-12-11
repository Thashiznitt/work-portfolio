import { asset } from '../data/base'
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { STORIES } from '../data/content'
import { Button, EASE } from '../components/ui'
import { Page } from '../components/chrome'

export function Story() {
  const { n: param } = useParams()
  const n = parseInt(param ?? '', 10)
  const story = STORIES.find((s) => s.n === n)
  if (!story) return <Navigate to="/journey/1" replace />

  const pad = String(n).padStart(2, '0')
  const fade = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE, delay } })

  return (
    <Page className="story" key={n}>
      <motion.p className="story__word" aria-hidden initial={{ opacity: 0, x: -80 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease: EASE }}>
        {story.word}
      </motion.p>
      <header className="hud hud--top">
        <Link to="/" className="brand">Remy Ngatia</Link>
        <p className="label muted hud__mid">CHAPTER {pad} / 09</p>
        <Button variant="secondary" arrow={false} to={`/journey/${n}`}>←  Back to the road</Button>
      </header>

      <div className="story__grid">
        <motion.div className="story__text" {...fade(0.1)}>
          <p className="label accent">{story.eyebrow}</p>
          <h1 className="story__title">{story.title}</h1>
          <p className="story__org accent">{story.org}</p>
          <p className="body-l muted">{story.body}</p>
          <div className="facts">
            {story.facts.map((f, i) => (
              <motion.span key={f} className="fact" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.08, duration: 0.4 }}>
                {f}
              </motion.span>
            ))}
          </div>
          <div className="ctas">
            <Button to={n < 4 ? `/story/${n + 1}` : '/journey/5'}>Next chapter</Button>
            {story.link && <Button variant="secondary" href={story.link.href}>{story.link.label}</Button>}
          </div>
        </motion.div>

        {'gallery' in story.media ? (
          <motion.div className="story__gallery" {...fade(0.25)}>
            {story.media.gallery.map((g, i) => (
              <motion.figure key={g.src} className={`story__shot ${i === 0 ? 'story__shot--main' : ''}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: EASE }}>
                <img src={g.src} alt={g.caption} />
                <figcaption className="body-s muted">{g.caption}</figcaption>
              </motion.figure>
            ))}
            {story.media.clients && (
              <div className="story__clients">
                <p className="label accent">ALSO CAMPAIGNS FOR</p>
                <div className="clients">{story.media.clients.map((c) => <div key={c} className="client"><ClientMark name={c} /></div>)}</div>
              </div>
            )}
          </motion.div>
        ) : 'src' in story.media ? (
          <motion.figure className="story__figure" {...fade(0.25)}>
            <div className="story__img"><img src={story.media.src} alt={story.media.caption} /></div>
            <figcaption className="body-s muted">{story.media.caption}</figcaption>
          </motion.figure>
        ) : (
          <motion.div className="story__media" {...fade(0.25)}>
            <p className="label accent">CHAPTER {pad}</p>
            <p className="story__place">{story.media.place}</p>
            <p className="body-l muted">{story.media.note}</p>
          </motion.div>
        )}
      </div>
    </Page>
  )
}

/** Official logos: Coca-Cola and Safaricom from Wikimedia Commons, KCB, Equity and Britam from their own websites. Unknown names fall back to a wordmark. */
const LOGOS: Record<string, string> = {
  'Coca‑Cola': asset('/assets/clients/coca-cola.svg'),
  Safaricom: asset('/assets/clients/safaricom.svg'),
  'KCB Bank': asset('/assets/clients/kcb.png'),
  'Equity Bank': asset('/assets/clients/equity.png'),
  Britam: asset('/assets/clients/britam.png'),
}
const MARKS: Record<string, { color: string; font: string; style?: string; weight?: number }> = {
  'Coca‑Cola': { color: '#e41e2b', font: 'Georgia, serif', style: 'italic', weight: 700 },
  Safaricom: { color: '#3aaa35', font: 'Karla, sans-serif', weight: 700 },
  'KCB Bank': { color: '#00843d', font: 'Bakbak One, sans-serif', weight: 400 },
  'Equity Bank': { color: '#a32a29', font: 'Karla, sans-serif', weight: 700 },
  Britam: { color: '#0a4ea2', font: 'Karla, sans-serif', weight: 700 },
}
function ClientMark({ name }: { name: string }) {
  if (LOGOS[name]) return <img className="client__logo" src={LOGOS[name]} alt={name} />
  const m = MARKS[name] ?? { color: 'var(--fg)', font: 'Karla, sans-serif', weight: 700 }
  return (
    <svg viewBox="0 0 220 60" role="img" aria-label={name}>
      <text x="110" y="40" textAnchor="middle" fill={m.color} fontFamily={m.font} fontStyle={m.style} fontWeight={m.weight} fontSize={name.length > 9 ? 30 : 36} letterSpacing="-0.5">{name}</text>
    </svg>
  )
}
