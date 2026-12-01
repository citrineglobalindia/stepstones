import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform, animate } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Logo({ small = false, className = '' }: { small?: boolean; className?: string }) {
  return (
    <Link to="/" className={`group flex shrink-0 items-center ${className}`} aria-label="StepStones Solutions home">
      {small ? (
        <img src="/brand/mark-256.png" alt="StepStones Solutions" className="h-10 w-10 object-contain transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110" />
      ) : (
        <img src="/brand/header-light.png" alt="StepStones Solutions" width={720} height={144} className="h-9 w-auto transition duration-500 group-hover:drop-shadow-[0_0_18px_rgba(46,230,192,0.45)] sm:h-11" />
      )}
    </Link>
  )
}

export function Reveal({ children, delay = 0, y = 40, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SplitText({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden>
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function SectionHeading({ eyebrow, title, accent, text, center = true }: { eyebrow?: string; title: string; accent?: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && (
        <Reveal y={20}>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <h2 className="mt-5 text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
        <SplitText text={title} />
        {accent && <SplitText text={accent} className="text-gradient" delay={0.15} />}
      </h2>
      {text && (
        <Reveal delay={0.2} y={20}>
          <p className="mt-5 text-lg text-slate-400">{text}</p>
        </Reveal>
      )}
    </div>
  )
}

/** Animates a stat like "25+", "₹5Cr+", "4.5x", "<2s" from 0 to its number when in view. */
export function CountUp({ value, className = '' }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const m = value.match(/^([^\d]*)([\d.,]+)(.*)$/)
  const [display, setDisplay] = useState(m ? `${m[1]}0${m[3]}` : value)
  useEffect(() => {
    if (!inView || !m) return
    const grouped = m[2].includes(',')
    const target = parseFloat(m[2].replace(/,/g, ''))
    const decimals = (m[2].replace(/,/g, '').split('.')[1] || '').length
    const c = animate(0, target, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(`${m[1]}${grouped ? Math.round(v).toLocaleString('en-IN') : v.toFixed(decimals)}${m[3]}`),
    })
    return () => c.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView])
  return <span ref={ref} className={className}>{display}</span>
}

export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 200, damping: 15 })
  const y = useSpring(0, { stiffness: 200, damping: 15 })
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className="inline-block"
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * strength)
        y.set((e.clientY - r.top - r.height / 2) * strength)
      }}
      onMouseLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </motion.div>
  )
}

/** Card that tilts in 3D and shows a spotlight following the cursor. */
export function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 150, damping: 20 })
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 150, damping: 20 })
  const bg = useTransform([mx, my], ([x, y]) => `radial-gradient(500px circle at ${(x as number) * 100}% ${(y as number) * 100}%, rgba(14,165,233,0.15), transparent 40%)`)
  return (
    <motion.div
      ref={ref}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width)
        my.set((e.clientY - r.top) / r.height)
      }}
      onMouseLeave={() => { mx.set(0.5); my.set(0.5) }}
      className={`group relative overflow-hidden card transition-colors hover:border-brand-500/40 ${className}`}
    >
      <motion.div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: bg }} />
      <div className="relative">{children}</div>
    </motion.div>
  )
}

export function Marquee({ children, reverse = false, speed = 30 }: { children: ReactNode; reverse?: boolean; speed?: number }) {
  return (
    <div className="relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="flex shrink-0 animate-marquee items-center" style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
        {children}
        {children}
      </div>
    </div>
  )
}

export function Accordion({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="space-y-3">
      {items.map(([q, a], i) => (
        <Reveal key={q} delay={i * 0.05} y={20}>
          <div className={`card overflow-hidden transition-colors ${open === i ? 'border-brand-500/40' : ''}`}>
            <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-white" aria-expanded={open === i}>
              {q}
              <ChevronDown className={`h-5 w-5 shrink-0 text-brand-500 transition-transform ${open === i ? 'rotate-180' : ''}`} />
            </button>
            <motion.div initial={false} animate={{ height: open === i ? 'auto' : 0, opacity: open === i ? 1 : 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
              <p className="px-5 pb-5 text-slate-400">{a}</p>
            </motion.div>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

export function PageHero({ eyebrow, title, accent, text, children }: { eyebrow: string; title: string; accent?: string; text?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-20 pt-40">
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[120px]" />
      <div className="container-x relative text-center">
        <Reveal y={20}><span className="eyebrow">{eyebrow}</span></Reveal>
        <h1 className="mx-auto mt-6 max-w-5xl text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
          <SplitText text={title} />
          {accent && <SplitText text={accent} className="text-gradient" delay={0.2} />}
        </h1>
        {text && <Reveal delay={0.3} y={20}><p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">{text}</p></Reveal>}
        {children && <Reveal delay={0.4} y={20}><div className="mt-10">{children}</div></Reveal>}
      </div>
    </section>
  )
}

export function Initials({ name, className = '' }: { name: string; className?: string }) {
  const i = name.split(' ').map((p) => p[0]).join('').slice(0, 2)
  return <span className={`grid place-items-center rounded-full bg-brand-gradient font-display font-bold text-white ${className}`}>{i}</span>
}
