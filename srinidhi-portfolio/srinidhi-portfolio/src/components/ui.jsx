import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring, useReducedMotion, animate } from 'framer-motion'

const fine = () => window.matchMedia('(pointer:fine)').matches

export const Reveal = ({ children, className = '', delay = 0, x = 0 }) => (
  <motion.div className={className} initial={{ opacity: 0, y: x ? 0 : 40, x }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay, duration: 0.6 }}>{children}</motion.div>
)

export function Magnetic({ href, children, tone = 'bg-lime text-ink', ...rest }) {
  const still = useReducedMotion()
  const x = useSpring(0), y = useSpring(0)
  const move = e => {
    if (still || !fine()) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.25); y.set((e.clientY - r.top - r.height / 2) * 0.35)
  }
  return <motion.a href={href} style={{ x, y }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }} whileTap={{ scale: 0.95 }}
    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold ${tone}`} {...rest}>{children}</motion.a>
}

export function Tilt({ children, className }) {
  const still = useReducedMotion()
  const rx = useSpring(0), ry = useSpring(0)
  return <motion.article style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} className={className}
    onMouseMove={e => { if (still || !fine()) return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 9); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 9) }}
    onMouseLeave={() => { rx.set(0); ry.set(0) }}>{children}</motion.article>
}

export function Count({ to, suffix = '' }) {
  const ref = useRef(null), seen = useInView(ref, { once: true }), still = useReducedMotion()
  const [n, set] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (still) return set(to)
    const a = animate(0, to, { duration: 1.6, onUpdate: v => set(Math.round(v)) })
    return () => a.stop()
  }, [seen, to, still])
  return <span ref={ref}>{n}{suffix}</span>
}

export function Cursor() {
  const still = useReducedMotion()
  const x = useMotionValue(-99), y = useMotionValue(-99)
  const sx = useSpring(x, { stiffness: 300, damping: 28 }), sy = useSpring(y, { stiffness: 300, damping: 28 })
  useEffect(() => {
    const f = e => { x.set(e.clientX - 16); y.set(e.clientY - 16) }
    window.addEventListener('pointermove', f); return () => window.removeEventListener('pointermove', f)
  }, [x, y])
  if (still || !fine()) return null
  return <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[70] h-8 w-8 rounded-full border-2 border-lime mix-blend-difference" />
}

export const Title = ({ children }) => <Reveal><h2 className="mb-10 text-4xl sm:text-6xl">{children}</h2></Reveal>
