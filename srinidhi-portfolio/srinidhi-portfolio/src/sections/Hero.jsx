import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowDown, Sparkles, Menu, X } from 'lucide-react'
import { Magnetic } from '../components/ui'
import { me } from '../data'

export function Nav() {
  const [open, set] = useState(false)
  return <header className="glass fixed inset-x-3 top-3 z-50 mx-auto max-w-5xl !rounded-3xl bg-ink/70 px-5 py-3">
    <nav className="flex flex-wrap items-center justify-between gap-3" aria-label="Main">
      <a href="#home" className="font-display text-2xl font-extrabold grad">SN.</a>
      <button className="md:hidden" onClick={() => set(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      <div className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-3 md:flex md:w-auto md:flex-row md:items-center md:gap-6`}>
        {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map(l => <a key={l} href={'#' + l.toLowerCase()} onClick={() => set(false)} className="hover:text-lime transition-colors">{l}</a>)}
        <Magnetic href="#contact" onClick={() => set(false)} tone="bg-pink text-ink">Let’s talk</Magnetic>
      </div>
    </nav>
  </header>
}

const roles = ['Java Developer', 'Full Stack Developer', 'Problem Solver']
export function Hero() {
  const [i, set] = useState(0)
  const still = useReducedMotion()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, still ? 0 : 140])
  useEffect(() => { if (still) return; const t = setInterval(() => set(v => (v + 1) % 3), 2400); return () => clearInterval(t) }, [still])
  return <section id="home" className="relative grid min-h-screen items-center gap-12 pt-28 md:grid-cols-[1.4fr_1fr]">
    <div>
      <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime/50 px-4 py-1 text-lime"><span className="h-2 w-2 animate-pulse rounded-full bg-lime" />Open to Opportunities</p>
      <h1 className="text-6xl leading-[.95] sm:text-8xl">{['Hey,', 'I’m', 'Srinidhi.'].map((w, k) =>
        <motion.span key={w} className={`mr-4 inline-block pb-2 ${k === 2 ? 'grad' : ''}`} initial={{ opacity: 0, y: 60, rotate: 6 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: 1.5 + k * 0.15, type: 'spring' }}>{w}</motion.span>)}</h1>
      <p className="mt-4 text-2xl text-lav sm:text-3xl">I build things for the web.</p>
      <div className="mt-3 h-9 overflow-hidden text-2xl font-semibold text-cyan"><AnimatePresence mode="wait">
        <motion.p key={i} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }}>{roles[i]}</motion.p></AnimatePresence></div>
      <p className="my-6 max-w-xl text-lg text-paper/80">A Computer Science Engineering student who likes turning ideas into working applications. Turning ideas into interactive digital experiences.</p>
      <div className="flex flex-wrap gap-4">
        <Magnetic href="#projects">Explore my work <ArrowDown size={18} /></Magnetic>
        <Magnetic href="#contact" tone="border border-paper/40">Let’s connect</Magnetic>
        {me.resume && <Magnetic href={me.resume} download tone="bg-cyan text-ink">Resume</Magnetic>}
      </div>
    </div>
    <motion.div style={{ y }} className="relative mx-auto w-64 sm:w-80">
      <img src={me.photo} alt="Srinidhi Nayakwadi" width="400" height="480" className="aspect-[5/6] w-full rotate-3 rounded-t-full rounded-b-[2.5rem] border-4 border-paper object-cover shadow-[14px_14px_0_var(--color-cyan)]" />
      {[['{ code }', '-left-8 top-16 bg-lime'], ['Java ☕', '-right-6 top-1/2 bg-pink'], ['git push 🚀', '-bottom-5 left-4 bg-cyan']].map(([t, c], k) =>
        <motion.span key={t} drag={!still} dragSnapToOrigin animate={{ rotate: [-6, 6, -6] }} transition={{ repeat: Infinity, duration: 5 + k }} className={`absolute cursor-grab rounded-2xl px-4 py-2 font-semibold text-ink ${c}`}>{t}</motion.span>)}
      <Sparkles aria-hidden className="absolute -right-4 -top-4 text-lime" size={44} />
    </motion.div>
  </section>
}
