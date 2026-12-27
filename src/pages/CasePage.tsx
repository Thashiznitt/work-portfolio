import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { CASES, WORK, type Block, type CaseSlug } from '../data/content'
import { Button, CaseSection, EASE, MediaFrame, MetaItem, Metric, Reveal, Tag, WorkCard } from '../components/ui'
import { Contact, Page, SiteNav } from '../components/chrome'
import { Diagram } from '../components/Diagrams'

export function CasePage() {
  const { slug } = useParams()
  const c = CASES[slug as CaseSlug]
  if (!c) return <Navigate to="/journey/1" replace />

  const up = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE, delay } })

  return (
    <Page key={c.slug}>
      <SiteNav />
      <section className="wrap case-hero">
        <motion.div {...up(0)}><Link to={c.chapter ? `/journey/${c.chapter}` : '/projects'} className="back ui-m muted">←  {c.chapter ? 'All work' : 'All projects'}</Link></motion.div>
        <motion.div className="tags" {...up(0.05)}>{c.tags.map((t) => <Tag key={t} label={t} />)}</motion.div>
        <motion.h1 className="display-xl case-hero__title" {...up(0.1)}>{c.title}</motion.h1>
        <motion.p className="body-l muted case-hero__intro" {...up(0.2)}>{c.intro}</motion.p>
        {c.links && <motion.div className="case-hero__links" {...up(0.25)}>{c.links.map((l, i) => <Button key={l.href} href={l.href} variant={i ? 'secondary' : 'primary'}>{l.label}</Button>)}</motion.div>}
        <motion.div className="meta" {...up(0.3)}>{c.meta.map((m) => <MetaItem key={m.label} {...m} />)}</motion.div>
      </section>

      {c.hero && <section className="wrap case-media"><MediaFrame {...c.hero} /></section>}

      <section className="wrap case-results">
        <div className="metrics">{c.metrics.map((m, i) => <Reveal key={m.label} delay={i * 0.08}><Metric {...m} /></Reveal>)}</div>
      </section>

      <section className="wrap case-story">
        {c.blocks.map((b, i) => <BlockView key={i} b={b} />)}
      </section>

      <section className="wrap case-next">
        <p className="label muted">{CASES[c.next].chapter ? 'Next case study' : 'Next project'}</p>
        <Reveal><WorkCard data={WORK[c.next]} size="large" /></Reveal>
      </section>

      <Contact />
    </Page>
  )
}

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case 'section': return <CaseSection {...b} />
    case 'media': return <MediaFrame {...b} />
    case 'diagram': return <Diagram name={b.name} caption={b.caption} />
    case 'photos':
      return (
        <Reveal className="media">
          <div className="photos">
            {b.items.map((it, i) => (
              <motion.img key={it.src} src={it.src} alt={it.alt} loading="lazy" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }} />
            ))}
          </div>
          <p className="body-m muted">{b.caption}</p>
        </Reveal>
      )
    case 'principles':
      return (
        <div className="principles">
          {b.items.map((p, i) => (
            <Reveal key={p.n} className="principle" delay={i * 0.08}>
              <p className="label accent">{p.n}</p>
              <h4 className="display-m">{p.title}</h4>
              <p className="body-m muted">{p.body}</p>
            </Reveal>
          ))}
        </div>
      )
    case 'stage':
      return (
        <Reveal className="media">
          <div className="stage" style={{ aspectRatio: `1280 / ${b.stageHeight}` }}>
            <motion.img
              src={b.src}
              alt={b.caption}
              loading="lazy"
              style={{ width: `${(b.width / 1280) * 100}%`, aspectRatio: `${b.width} / ${b.height}` }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE }}
            />
          </div>
          <p className="body-m muted">{b.caption}</p>
        </Reveal>
      )
    case 'screens':
      return (
        <Reveal className="media">
          <div className={`screens ${b.phone ? 'screens--phone' : ''}`}>
            {b.srcs.map((src, i) => (
              <motion.img
                key={src}
                src={src}
                alt={`Screen ${i + 1}`}
                loading="lazy"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ y: -8 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE, delay: Math.min(i, 4) * 0.06 }}
              />
            ))}
          </div>
          <p className="body-m muted">{b.caption}</p>
        </Reveal>
      )
  }
}
