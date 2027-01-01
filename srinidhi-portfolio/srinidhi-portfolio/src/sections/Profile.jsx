import { motion } from 'framer-motion'
import { Database, Cpu, Network, Boxes, Code2, Sparkles } from 'lucide-react'
import { FaJava } from 'react-icons/fa6'
import { VscVscode } from 'react-icons/vsc'
import * as S from 'react-icons/si'
import { Reveal, Title } from '../components/ui'
import { skills } from '../data'

export function About() {
  const card = 'glass p-7 h-full'
  return <section id="about" className="py-24"><Title>A little about <span className="grad">me</span></Title>
    <div className="grid gap-4 md:grid-cols-3">
      <Reveal className="md:col-span-2"><div className={card}><p className="text-2xl leading-snug">Hey! I’m Srinidhi, a Computer Science Engineering student passionate about software development, problem-solving and building practical web applications.</p></div></Reveal>
      <Reveal delay={0.1}><div className="h-full rounded-[1.75rem] bg-lime p-7 text-ink"><h3 className="text-2xl">B.Tech, CSE</h3><p>St. Martin’s Engineering College, Hyderabad</p></div></Reveal>
      <Reveal><div className="h-full rounded-[1.75rem] bg-gradient-to-br from-grape to-pink p-7"><h3 className="mb-2 text-2xl">My journey</h3><p>From Java, OOP and web fundamentals training to design and web development internships at InAmigos.</p></div></Reveal>
      <Reveal delay={0.1} className="md:col-span-2"><div className={card}><h3 className="mb-2 text-2xl text-cyan">What I enjoy building</h3><p>Functional applications that solve practical problems, using Java and full-stack development, backed by data structures and algorithms. Code. Create. Break things. Build better.</p></div></Reveal>
    </div>
  </section>
}

const icons = { Java: [FaJava, '#ff8a3d'], JavaScript: [S.SiJavascript, '#f7df1e'], Python: [S.SiPython, '#5aa9e6'], HTML5: [S.SiHtml5, '#ff6b3d'], CSS3: [S.SiCss, '#2DE2FF'], 'React.js': [S.SiReact, '#61dafb'], 'Spring Boot': [S.SiSpringboot, '#7ee05a'], MySQL: [S.SiMysql, '#5ab4d6'], PostgreSQL: [S.SiPostgresql, '#8fb4ff'], 'H2 Database': [Database], Git: [S.SiGit, '#ff6a4d'], GitHub: [S.SiGithub], Postman: [S.SiPostman, '#ff7a45'], 'VS Code': [VscVscode, '#3ea6ff'], 'IntelliJ IDEA': [S.SiIntellijidea, '#FF3D9A'], Ollama: [S.SiOllama], Mistral: [S.SiMistralai, '#ff9f1c'], DBMS: [Database], 'Operating Systems': [Cpu], 'Computer Networks': [Network], OOP: [Boxes], 'AI-assisted development': [Sparkles] }

export function Skills() {
  return <section id="skills" className="py-24"><Title>My tech <span className="grad">stack</span></Title>
    <p className="-mt-6 mb-8 text-paper/70">Dashed outlines mean fundamentals I’m still developing.</p>
    <div className="columns-1 gap-4 md:columns-2 lg:columns-3">{skills.map(([group, list], g) =>
      <Reveal key={group} delay={g % 3 * 0.1} className="mb-4 break-inside-avoid"><div className="glass p-6"><h3 className="mb-4 text-xl" style={{ color: ['#2DE2FF', '#FF3D9A', '#C6FF3D', '#C9B6FF'][g % 4] }}>{group}</h3>
        <ul className="flex flex-wrap gap-2">{list.map(s => { const learning = s.endsWith('*'), name = s.replace('*', ''), [Icon, color] = icons[name] || [Code2]
          return <motion.li key={s} whileHover={{ y: -5, rotate: -3 }} className={`flex items-center gap-2 rounded-xl border bg-white/5 px-3 py-2 ${learning ? 'border-dashed border-lav' : 'border-white/15'}`}><Icon aria-hidden style={{ color }} />{name}{learning && <span className="sr-only"> (learning)</span>}</motion.li> })}</ul></div></Reveal>)}</div>
  </section>
}
