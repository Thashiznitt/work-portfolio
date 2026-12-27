import { useEffect, useRef } from 'react'
import { CASES, PROJECTS, WORK, LINKS, type Block, type CaseSlug } from '../data/content'
import { Diagram } from '../components/Diagrams'

export const CASE_ORDER: CaseSlug[] = ['leadership', 'safaricom-ai', 'safaricom-consumer', 'im-bank', ...PROJECTS]
export const CASE_FILE: Record<CaseSlug, string> = {
  leadership: 'leadership.htm',
  'safaricom-ai': 'ai_agents.htm',
  'safaricom-consumer': 'ziidi.htm',
  'im-bank': 'im_bank.htm',
  oneapp: 'oneapp.htm',
  'circle-studio': 'circle_studio.htm',
  sixty: 'sixty.htm',
  'her-bible': 'her_bible.htm',
}

/** A 90s web browser window that shows one case study as a homemade homepage. */
export function RetroBrowser({ slug, go, history }: { slug: CaseSlug; go: (s: CaseSlug) => void; history: { back?: CaseSlug; fwd?: CaseSlug; onBack: () => void; onFwd: () => void } }) {
  const c = CASES[slug]
  const page = useRef<HTMLDivElement>(null)
  useEffect(() => { page.current?.scrollTo({ top: 0 }) }, [slug])
  const i = CASE_ORDER.indexOf(slug)
  const prev = CASE_ORDER[(i + CASE_ORDER.length - 1) % CASE_ORDER.length]
  const next = CASE_ORDER[(i + 1) % CASE_ORDER.length]

  return (
    <div className="r-nav">
      <div className="r-nav__bar">
        <button className="r-tbtn" disabled={!history.back} onClick={history.onBack}><span aria-hidden>◀</span>Back</button>
        <button className="r-tbtn" disabled={!history.fwd} onClick={history.onFwd}><span aria-hidden>▶</span>Forward</button>
        <button className="r-tbtn" onClick={() => go('leadership')}><span aria-hidden>⌂</span>Home</button>
        <a className="r-tbtn" href={LINKS.cv} download><span aria-hidden>⎙</span>CV</a>
        <div className="r-throbber" aria-hidden><span>R</span></div>
      </div>
      <div className="r-toolbar r-nav__addr">
        <span>Location:</span>
        <div className="r-field">http://www.remyngatia.com/~remy/work/{CASE_FILE[slug]}</div>
      </div>
      <div className="r-nav__links">
        {CASE_ORDER.map((s) => (
          <button key={s} className={s === slug ? 'is-on' : ''} onClick={() => go(s)}>{WORK[s].tags[0]}</button>
        ))}
      </div>

      <div className="r-page" ref={page}>
        <div className="r-page__inner">
          <p className="r-page__tags">{c.tags.map((t) => <span key={t}>{t}</span>)}{slug === 'leadership' && <span className="r-new">NEW!</span>}</p>
          <h1 className="r-page__h1">{c.title}</h1>
          <p className="r-page__intro">{c.intro}</p>
          {c.links && <p style={{ textAlign: 'center' }}>{c.links.map((l) => <span key={l.href}>[ <a href={l.href} target="_blank" rel="noreferrer">{l.label}</a> ] </span>)}</p>}

          <table className="r-page__meta">
            <tbody>{c.meta.map((m) => <tr key={m.label}><th>{m.label}</th><td>{m.value}</td></tr>)}</tbody>
          </table>

          {c.hero?.src && <Frame src={c.hero.src} caption={c.hero.caption} />}

          <div className="r-page__metrics">
            {c.metrics.map((m) => <div key={m.label}><b>{m.value}</b><span>{m.label}</span></div>)}
          </div>

          {c.blocks.map((b, k) => <RetroBlock key={k} b={b} />)}

          <hr className="r-hr" />
          <p className="r-page__ring">
            [ <button onClick={() => go(prev)}>&lt;&lt; {WORK[prev].tags[0]}</button> |{' '}
            <span>Remy’s Case Study Webring</span> |{' '}
            <button onClick={() => go(next)}>{WORK[next].tags[0]} &gt;&gt;</button> ]
          </p>
          <p className="r-page__foot">
            Made with Notepad · Best viewed in RemyNet Navigator at 800×600 ·{' '}
            <a href={LINKS.email}>Email me!</a>
          </p>
        </div>
      </div>
      <div className="r-status"><span>Document: Done</span><span>{c.blocks.length} sections</span></div>
    </div>
  )
}

function Frame({ src, caption, contain }: { src: string; caption: string; contain?: boolean }) {
  return (
    <figure className={`r-frame ${contain ? 'is-contain' : ''}`}>
      <img src={src} alt={caption} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function RetroBlock({ b }: { b: Block }) {
  switch (b.type) {
    case 'section': {
      const [num, label] = b.eyebrow.split(' · ')
      return (
        <section className="r-sec">
          <hr className="r-hr" />
          <p className="r-sec__eyebrow"><span>{num}</span> {label}</p>
          <h2 className="r-sec__h2">{b.heading}</h2>
          <p>{b.body}</p>
        </section>
      )
    }
    case 'principles':
      return (
        <table className="r-principles">
          <tbody>
            {b.items.map((p) => (
              <tr key={p.n}><td className="r-principles__n">{p.n}</td><td><b>{p.title}</b><br />{p.body}</td></tr>
            ))}
          </tbody>
        </table>
      )
    case 'diagram':
      return (
        <div className="r-legacy">
          <Diagram name={b.name} caption={b.caption} />
        </div>
      )
    case 'media':
      return b.src
        ? <Frame src={b.src} caption={b.caption} contain={b.fit === 'contain'} />
        : <figure className="r-frame"><div className="r-frame__ph">{b.placeholder ?? 'Image loading…'}</div><figcaption>{b.caption}</figcaption></figure>
    case 'stage':
      return <Frame src={b.src} caption={b.caption} contain />
    case 'photos':
      return (
        <figure className="r-frame">
          <div className="r-frame__row">{b.items.map((it) => <img key={it.src} src={it.src} alt={it.alt} loading="lazy" />)}</div>
          <figcaption>{b.caption}</figcaption>
        </figure>
      )
    case 'screens':
      return (
        <figure className="r-frame">
          <div className="r-frame__strip">{b.srcs.map((s, i) => <img key={s} src={s} alt={`Screen ${i + 1}`} loading="lazy" />)}</div>
          <figcaption>{b.caption}</figcaption>
        </figure>
      )
  }
}
