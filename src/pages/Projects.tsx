import { motion } from 'motion/react'
import { PROJECTS, WORK } from '../data/content'
import { EASE, Reveal, WorkCard } from '../components/ui'
import { Contact, Page, SiteNav } from '../components/chrome'

/** My own products, one card each. */
export function Projects() {
  return (
    <Page>
      <SiteNav />
      <motion.section className="wrap case-hero" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
        <p className="label accent">Projects</p>
        <h1 className="display-xl case-hero__title">Products I design and build.</h1>
        <p className="body-l muted case-hero__intro">Alongside leading teams, I make my own products, from the first sketch to the App Store.</p>
      </motion.section>
      <section className="wrap work">
        {PROJECTS.map((slug) => <Reveal key={slug}><WorkCard data={WORK[slug]} size="large" /></Reveal>)}
      </section>
      <Contact />
    </Page>
  )
}
