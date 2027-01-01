import { useRef, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Mail, Trophy, Award, Rocket, Users, Flag } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa6'
import { Reveal, Title, Tilt, Count, Magnetic } from '../components/ui'
import { projects, jobs, me } from '../data'

function Project({ p, i }) {
  const [open, set] = useState(false)
  const bg = ['from-grape to-cyan', 'from-pink to-grape', 'from-cyan to-lime'][i]
  return <Reveal delay={i * 0.1}><Tilt className="glass flex h-full flex-col overflow-hidden">
    <div aria-hidden className={`bg-gradient-to-br ${bg} px-8 pt-8`}><div className="rounded-t-2xl bg-ink p-4"><div className="flex gap-1">{['bg-pink', 'bg-lime', 'bg-cyan'].map(c => <i key={c} className={`h-2 w-2 rounded-full ${c}`} />)}</div><div className="py-6 text-center text-6xl">{p.art}</div></div></div>
    <div className="flex grow flex-col gap-4 p-6"><h3 className="text-2xl">{p.name}</h3><p className="text-paper/80">{p.text}</p>
      {open && <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="text-lav">{p.more}</motion.p>}
      <ul className="flex flex-wrap gap-2 text-sm">{p.tech.map(t => <li key={t} className="rounded-full bg-white/10 px-3 py-1">{t}</li>)}</ul>
      <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
        <button onClick={() => set(!open)} aria-expanded={open} className="rounded-full bg-lime px-5 py-2 font-semibold text-ink transition hover:scale-105">{open ? 'Hide project' : 'View project'}</button>
        {p.url ? <a href={p.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-cyan"><SiGithub />GitHub</a> : <span className="text-paper/60">GitHub link coming soon</span>}
      </div></div></Tilt></Reveal>
}

export const Projects = () => <section id="projects" className="py-24"><Title>Featured <span className="grad">projects</span></Title><div className="grid gap-5 lg:grid-cols-3">{projects.map((p, i) => <Project key={p.name} p={p} i={i} />)}</div></section>

export function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  return <section id="experience" className="py-24"><Title>Where I’ve <span className="grad">worked</span></Title>
    <div ref={ref} className="relative space-y-6 pl-8"><motion.div style={{ scaleY: scrollYProgress }} className="absolute left-1 top-0 h-full w-1 origin-top rounded bg-gradient-to-b from-cyan via-grape to-pink" />
      {jobs.map(([role, org, when, list]) => <Reveal key={role} x={40}><div className="glass p-6"><h3 className="text-2xl">{role}</h3><p className="text-cyan">{org}{when && `, ${when}`}</p><ul className="mt-3 list-disc pl-5 text-paper/80">{list.map(l => <li key={l}>{l}</li>)}</ul></div></Reveal>)}</div>
  </section>
}

export function Achievements() {
  const items = [[Trophy, <Count to={200} suffix="+" />, 'coding problems solved on LeetCode and GeeksforGeeks', 'bg-lime text-ink md:col-span-2'], [Rocket, <>Top <Count to={10} suffix="%" /></>, 'Pilot cohort, Skillioma EDGE', 'bg-pink text-ink'], [Award, 'Cisco', 'Networking Academy: Introduction to Data Science (2026)', 'bg-cyan text-ink'], [Flag, 'COSMOB', 'Technical Head / Event Head', 'bg-grape'], [Users, 'Involved', 'Technical and college-level activities', 'glass']]
  return <section id="achievements" className="py-24"><Title>Wins and <span className="grad">highlights</span></Title><div className="grid gap-4 md:grid-cols-3">{items.map(([Icon, big, text, c], i) =>
    <Reveal key={i} className={c.includes('span') ? 'md:col-span-2' : ''}><motion.div whileHover={{ rotate: i % 2 ? 2 : -2, scale: 1.02 }} className={`h-full rounded-[1.75rem] p-7 ${c}`}><Icon aria-hidden /><p className="mt-4 font-display text-5xl font-extrabold">{big}</p><p>{text}</p></motion.div></Reveal>)}</div></section>
}

export function Contact() {
  const off = 'rounded-full border border-dashed border-paper/50 px-6 py-3 text-paper/70'
  return <section id="contact" className="py-24"><Reveal><div className="glass bg-gradient-to-br from-grape/40 to-pink/30 p-8 text-center sm:p-16">
    <h2 className="mx-auto max-w-3xl text-4xl sm:text-6xl">Got an idea? Let’s build <span className="grad">something cool!</span></h2>
    <div className="mt-10 flex flex-wrap justify-center gap-4">
      {me.email ? <Magnetic href={`mailto:${me.email}`}><Mail size={18} />Email me</Magnetic> : <span className={off}>Email coming soon</span>}
      {me.linkedin ? <Magnetic href={me.linkedin} target="_blank" rel="noreferrer" tone="bg-cyan text-ink"><FaLinkedin />LinkedIn</Magnetic> : <span className={off}>LinkedIn coming soon</span>}
      <Magnetic href={me.github} target="_blank" rel="noreferrer" tone="bg-paper text-ink"><SiGithub />GitHub</Magnetic>
    </div></div></Reveal></section>
}
