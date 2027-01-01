import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, AnimatePresence, MotionConfig, useScroll } from 'framer-motion'
import './index.css'
import { Cursor } from './components/ui'
import { Nav, Hero } from './sections/Hero'
import { About, Skills } from './sections/Profile'
import { Projects, Experience, Achievements, Contact } from './sections/Work'
import { me } from './data'

function App() {
  const [loading, set] = useState(true)
  const { scrollYProgress } = useScroll()
  useEffect(() => { const t = setTimeout(() => set(false), 1500); return () => clearTimeout(t) }, [])
  return <MotionConfig reducedMotion="user">
    <AnimatePresence>{loading && <motion.div exit={{ y: '-100%' }} transition={{ duration: 0.6, ease: 'easeInOut' }} className="fixed inset-0 z-[80] grid place-items-center bg-ink">
      <motion.p initial={{ scale: 0.3, rotate: -20, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ type: 'spring' }} className="grad font-display text-9xl font-extrabold">SN.</motion.p></motion.div>}</AnimatePresence>
    <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[75] h-1 origin-left bg-gradient-to-r from-cyan via-pink to-lime" />
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10"><div className="blob left-0 top-10 h-80 w-80 bg-grape" /><div className="blob right-0 top-1/3 h-72 w-72 bg-pink" /><div className="blob bottom-0 left-1/3 h-72 w-72 bg-cyan/60" /></div>
    <Cursor /><Nav />
    <main className="mx-auto max-w-6xl px-5"><Hero /><About /><Skills /><Projects /><Experience /><Achievements /><Contact /></main>
    <footer className="border-t border-white/10 px-5 py-10 text-center"><p className="font-display text-xl">Srinidhi Nayakwadi</p>
      <p className="my-3 flex justify-center gap-5"><a href={me.github} target="_blank" rel="noreferrer">GitHub</a>{me.linkedin && <a href={me.linkedin}>LinkedIn</a>}{me.email && <a href={`mailto:${me.email}`}>Email</a>}</p>
      <p className="text-paper/60">© {new Date().getFullYear()} · while (alive) {'{ learn(); build(); }'} ✨</p></footer>
  </MotionConfig>
}
createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
