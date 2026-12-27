import { useEffect } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Journey, JourneyIntro } from './pages/Journey'
import { Story } from './pages/Story'
import { CasePage } from './pages/CasePage'
import { Projects } from './pages/Projects'
import { Retro } from './pages/Retro'

/** Scroll to the top on page change, or to the #hash target when there is one. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (pathname.startsWith('/journey')) return
    const t = setTimeout(() => {
      const el = hash ? document.getElementById(hash.slice(1)) : null
      if (el) el.scrollIntoView({ behavior: 'smooth' })
      else window.scrollTo({ top: 0 })
    }, hash ? 80 : 0)
    return () => clearTimeout(t)
  }, [pathname, hash])
  return null
}

export default function App() {
  const location = useLocation()
  // Journey chapters share one page so the road can glide between them.
  const key = location.pathname.startsWith('/journey') ? 'journey' : location.pathname.startsWith('/90s') ? '90s' : location.pathname
  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <AnimatePresence mode="wait">
        <Routes location={location} key={key}>
          <Route path="/" element={<JourneyIntro />} />
          <Route path="/journey" element={<Navigate to="/journey/1" replace />} />
          <Route path="/journey/:n" element={<Journey />} />
          <Route path="/story/:n" element={<Story />} />
          <Route path="/overview" element={<Navigate to="/journey/1" replace />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/work/:slug" element={<CasePage />} />
          <Route path="/90s" element={<Retro />} />
          <Route path="/90s/work/:slug" element={<Retro />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </MotionConfig>
  )
}
