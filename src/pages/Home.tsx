import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Code2, Megaphone, TrendingUp, Play, Quote, Star, Mail, Phone, MapPin, Check, ChevronLeft, ChevronRight } from 'lucide-react'
import HeroCanvas from '../components/HeroCanvas'
import { CountUp, Initials, Magnetic, Marquee, Reveal, SectionHeading, SplitText, TiltCard } from '../components/ui'
import { useLead } from '../components/lead'
import heroBg from '../assets/hero-bg.jpg'
import { CASE_STUDIES, CLIENTS, CONTACT, HOME_SERVICES, STAGES, STATS_FALLBACK, TESTIMONIALS_FALLBACK, VALUES } from '../data'
import { usePublicContent } from '../lib/supabase'

const WORDS = ['DIGITAL', 'CREATIVE', 'SCALABLE', 'SMARTER', 'INNOVATIVE', 'MEASURABLE']
// Size the rotating word so the longest one fits the viewport (Montserrat caps run ~0.8em wide).
const LONGEST = Math.max(...WORDS.map((w) => w.length))
const HERO_SIZE = `min(9.5rem, calc(88vw / ${(LONGEST * 0.8).toFixed(2)}))`

function Hero() {
  const lead = useLead()
  const [i, setI] = useState(0)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '60%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % WORDS.length), 3200)
    return () => clearInterval(id)
  }, [])
  const word = WORDS[i]
  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden">
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <img src={heroBg} alt="" className="h-full w-full scale-110 object-cover opacity-20 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600/25 via-transparent to-brand-400/15" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/60 via-ink-900/70 to-ink-900" />
      </motion.div>
      <HeroCanvas />
      <motion.img src="/brand/mark-512.png" alt="" aria-hidden initial={{ opacity: 0, scale: 0.8, rotate: -10 }} animate={{ opacity: 0.07, scale: 1, rotate: 0 }} transition={{ delay: 1.6, duration: 1.6 }} className="pointer-events-none absolute -right-24 top-1/2 hidden w-[620px] -translate-y-1/2 lg:block" />
      <div className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <motion.div style={{ y: textY, opacity: fade }} className="container-x relative z-10 pb-24 pt-32 text-center">
        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8 }} className="eyebrow">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-400" /> Software · Digital Marketing · Real Growth
        </motion.span>
        <h1 className="mt-6 select-none">
          <span className="relative block h-[1em] overflow-hidden font-display font-extrabold leading-none tracking-tight" style={{ fontSize: HERO_SIZE }} aria-label={word}>
            <AnimatePresence mode="popLayout">
              <motion.span key={word} className="flex justify-center" aria-hidden>
                {word.split('').map((ch, k) => (
                  <motion.span
                    key={k}
                    className="inline-block bg-gradient-to-br from-white via-sky-200 to-brand-400/50 bg-clip-text text-transparent"
                    initial={{ y: '100%', rotateX: -80, opacity: 0 }}
                    animate={{ y: 0, rotateX: 0, opacity: 1 }}
                    exit={{ y: '-100%', rotateX: 80, opacity: 0 }}
                    transition={{ duration: 0.7, delay: k * 0.035, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </motion.span>
            </AnimatePresence>
          </span>
          <motion.span initial={{ opacity: 0, letterSpacing: '0.6em' }} animate={{ opacity: 1, letterSpacing: '0.18em' }} transition={{ delay: 1.7, duration: 1.2 }} className="mt-2 block font-display text-2xl font-light text-slate-200 sm:text-4xl">
            EXPERIENCES
          </motion.span>
        </h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2 }} className="mx-auto mt-6 max-w-xl text-lg text-slate-300 sm:text-xl">
          Software, websites and marketing engineered to move your business forward, one step at a time.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.15 }} className="mt-10 flex flex-wrap justify-center gap-4">
          <Magnetic><button onClick={() => lead.open()} className="btn-primary px-8 py-4">Let's Talk <ArrowRight className="h-4 w-4" /></button></Magnetic>
          <Magnetic><Link to="/case-studies" className="btn-ghost px-8 py-4">View Portfolio</Link></Magnetic>
        </motion.div>
      </motion.div>

      <div className="container-x absolute inset-x-0 bottom-8 z-10 flex items-end justify-between">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3 }} className="flex gap-8">
          {[['25+', 'Projects Shipped'], ['100%', 'Client Success']].map(([v, l]) => (
            <div key={l} className="flex items-center gap-3">
              <CountUp value={v} className="font-display text-3xl font-bold text-brand-400 sm:text-4xl" />
              <span className="max-w-[4rem] text-xs leading-tight text-slate-400">{l}</span>
            </div>
          ))}
        </motion.div>
        <div className="hidden flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-brand-500 md:flex">
          Scroll
          <span className="relative h-12 w-px overflow-hidden bg-white/10">
            <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-brand-500" animate={{ y: ['-100%', '200%'] }} transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }} />
          </span>
        </div>
        <div className="flex items-center gap-3 font-display text-sm tabular-nums text-slate-400">
          <span className="text-white">{String(i + 1).padStart(2, '0')}</span>
          <span className="relative h-px w-16 bg-white/15">
            <motion.span key={i} className="absolute inset-y-0 left-0 bg-brand-500" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 3.2, ease: 'linear' }} />
          </span>
          {String(WORDS.length).padStart(2, '0')}
        </div>
      </div>
    </section>
  )
}

function Pillars() {
  const items = [
    { k: '01', t: 'Software', d: 'Custom web apps, mobile apps and cloud platforms built to scale with you.', to: '/services/software-development', I: Code2 },
    { k: '02', t: 'Digital Marketing', d: 'SEO, performance ads and content that turn attention into qualified leads.', to: '/services/digital-marketing', I: Megaphone },
    { k: '03', t: 'Real Growth', d: 'Strategy, analytics and branding tied to the numbers that matter to you.', to: '/services/marketing-strategy', I: TrendingUp },
  ]
  return (
    <section className="relative -mt-px border-y border-white/5 bg-ink-950/60 backdrop-blur">
      <div className="container-x grid divide-y divide-white/5 md:grid-cols-3 md:divide-x md:divide-y-0">
        {items.map(({ k, t, d, to, I }, i) => (
          <Reveal key={t} delay={i * 0.1}>
            <Link to={to} className="group relative block h-full overflow-hidden px-2 py-10 md:px-8">
              <span className="bg-brand-gradient absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
              <div className="flex items-center gap-4">
                <span className="text-gradient font-display text-4xl font-black">{k}</span>
                <I className="h-6 w-6 text-brand-400 transition group-hover:rotate-12" />
              </div>
              <h3 className="mt-4 text-2xl font-extrabold uppercase tracking-wide text-white">{t}</h3>
              <p className="mt-2 text-slate-400">{d}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60])
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 90])
  return (
    <section className="relative py-28 sm:py-36">
      <div ref={ref} className="container-x grid items-center gap-16 lg:grid-cols-2">
        <div className="relative grid h-[420px] grid-cols-2 gap-5 sm:h-[480px]">
          {[['01', 'Office Space', y1, 'object-left'], ['02', 'Our Team', y2, 'object-right']].map(([n, l, y, pos]) => (
            <motion.div key={n as string} style={{ y: y as never }} className="card group relative h-[85%] self-start overflow-hidden last:self-end">
              <img src={heroBg} alt="" className={`absolute inset-0 h-full w-full object-cover ${pos} opacity-25 transition duration-700 group-hover:scale-110 group-hover:opacity-40`} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent" />
              <div className="relative flex h-full flex-col items-center justify-center">
                <span className="font-display text-7xl font-bold text-brand-500/30">{n as string}</span>
                <span className="mt-1 text-sm text-slate-300">{l as string}</span>
              </div>
            </motion.div>
          ))}
          <Link to="/about" aria-label="Discover our story" className="absolute left-1/2 top-1/2 z-10 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-[0_0_60px_-5px_rgba(14,165,233,0.8)] transition hover:scale-110">
            <span className="absolute inset-0 animate-ping rounded-full bg-brand-500/30" />
            <Play className="relative ml-1 h-8 w-8 fill-current" />
          </Link>
        </div>
        <div>
          <Reveal y={20}><span className="eyebrow">About Us</span></Reveal>
          <h2 className="mt-5 text-4xl font-bold leading-[1.08] sm:text-5xl">
            <SplitText text="Discover how we bring ideas to life for" /> <SplitText text="our customers" className="text-gradient" delay={0.3} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg leading-relaxed text-slate-400">At StepStones Solutions, we're passionate about creating digital experiences that drive results. We offer complete solutions, from impactful website development and SEO to performance-driven digital marketing and creative ad campaigns.</p>
            <p className="mt-4 leading-relaxed text-slate-400">Our team is dedicated to enhancing your brand's identity, expanding your reach and helping you stand out in the digital space. Let's bring your vision to life and build something extraordinary together.</p>
            <Link to="/about" className="btn-primary mt-8">Discover Now <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </div>
      <div className="container-x mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.map((v, k) => (
          <Reveal key={v.title} delay={k * 0.1}>
            <TiltCard className="h-full p-7">
              <span className="absolute right-0 top-0 font-display text-5xl font-bold text-white/[0.05] transition group-hover:text-brand-500/20">0{k + 1}</span>
              <v.icon className="h-8 w-8 text-brand-500" />
              <h3 className="mt-6 text-xl font-semibold text-white">{v.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{v.text}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/** Scroll-pinned journey: the StepStones mark climbs a rising staircase, one stone per stage. */
function Journey() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(STAGES.length - 1, Math.floor(v * STAGES.length))))
  const glowX = useTransform(scrollYProgress, [0, 1], ['10%', '90%'])
  const s = STAGES[active]
  const n = STAGES.length
  const stepH = (k: number) => 18 + k * 15 // % of stair area height
  return (
    <section ref={ref} className="relative" style={{ height: `${n * 70 + 60}vh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <motion.div style={{ left: glowX }} className="absolute bottom-0 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-brand-500/15 blur-[120px]" />
        <div className="container-x relative">
          <div className="text-center">
            <span className="eyebrow">Our Process</span>
            <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl lg:text-6xl">One Step at a Time to <span className="text-gradient">Real Growth</span></h2>
            <p className="mt-3 text-slate-400">Scroll to climb our six-stone path from idea to scale.</p>
          </div>

          <div className="mt-10 grid items-end gap-10 lg:grid-cols-[1fr_1.35fr]">
            <div className="relative order-2 h-52 lg:order-1">
              <AnimatePresence mode="wait">
                <motion.div key={s.key} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ duration: 0.4 }} className="border-gradient absolute inset-0 rounded-3xl p-7 shadow-[0_30px_80px_-30px_rgba(14,165,233,0.45)]">
                  <div className="flex items-center gap-4">
                    <span className="bg-brand-gradient grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white shadow-[0_10px_30px_-8px_rgba(46,230,192,0.6)]"><s.icon className="h-7 w-7" /></span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-400">Step {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</p>
                      <h3 className="text-3xl font-extrabold text-white">{s.title}</h3>
                    </div>
                  </div>
                  <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-slate-300">{s.subtitle}</p>
                  <p className="mt-2 text-slate-400">{s.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative order-1 h-64 sm:h-80 lg:order-2" aria-hidden>
              {STAGES.map((st, k) => {
                const on = k <= active
                return (
                  <div key={st.key} className="absolute bottom-0" style={{ left: `${(k / n) * 100}%`, width: `${100 / n}%`, height: `${stepH(k)}%` }}>
                    <motion.div
                      initial={false}
                      animate={{ opacity: on ? 1 : 0.35, y: k === active ? -6 : 0 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                      className={`absolute inset-x-1 bottom-0 top-0 overflow-hidden rounded-t-xl sm:inset-x-1.5 ${on ? 'bg-brand-gradient shadow-[0_0_40px_-6px_rgba(46,230,192,0.55)]' : 'border border-white/10 bg-white/[0.03]'}`}
                      style={on ? { backgroundSize: `${n * 100}% 100%`, backgroundPosition: `${(k / (n - 1)) * 100}% 0` } : undefined}
                    >
                      <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/25 to-transparent" />
                      <st.icon className={`absolute bottom-3 left-1/2 h-5 w-5 -translate-x-1/2 sm:h-6 sm:w-6 ${on ? 'text-white/90' : 'text-slate-600'}`} />
                    </motion.div>
                    <span className={`absolute -bottom-7 left-0 right-0 hidden text-center text-[10px] font-semibold uppercase tracking-widest sm:block ${k === active ? 'text-brand-400' : 'text-slate-600'}`}>{st.title}</span>
                  </div>
                )
              })}
              <motion.img
                src="/brand/mark-256.png"
                alt=""
                className="absolute z-10 h-14 w-14 -translate-x-1/2 drop-shadow-[0_10px_25px_rgba(14,165,233,0.7)] sm:h-20 sm:w-20"
                initial={false}
                animate={{ left: `${((active + 0.5) / n) * 100}%`, bottom: `calc(${stepH(active)}% + 22px)`, rotate: [0, -12, 0] }}
                transition={{ type: 'spring', stiffness: 140, damping: 14, rotate: { duration: 0.5 } }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading eyebrow="Our Services" title="Everything You Need to" accent="Succeed Online" text="A full spectrum of digital services designed to help your business thrive." />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {HOME_SERVICES.map((s, k) => (
            <Reveal key={s.title} delay={(k % 3) * 0.1}>
              <TiltCard className="h-full p-8">
                <div className="flex items-start justify-between">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-500/10 text-brand-400 ring-1 ring-brand-500/20 transition group-hover:bg-brand-500 group-hover:text-white">
                    <s.icon className="h-7 w-7" />
                  </div>
                  <span className="font-display text-sm text-slate-600">0{k + 1}</span>
                </div>
                <h3 className="mt-7 text-2xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-slate-400">{s.text}</p>
                <ul className="mt-5 space-y-2">
                  {s.points.map((p) => <li key={p} className="flex items-center gap-2 text-sm text-slate-300"><Check className="h-4 w-4 text-brand-500" />{p}</li>)}
                </ul>
                <Link to={s.to} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand-400">
                  Learn More <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function StatsBand() {
  const stats = usePublicContent('website_stats', STATS_FALLBACK)
  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-ink-950 py-16">
      <Marquee speed={40}>
        {['Software', 'Digital Marketing', 'Real Growth', 'Website Design', 'Mobile Apps', 'Branding', 'AI Dashboards', 'SEO'].map((t) => (
          <span key={t} className="mx-8 flex items-center gap-8 font-display text-5xl font-extrabold text-white/10 sm:text-7xl">
            {t}<span className="bg-brand-gradient h-4 w-8 rounded-sm" />
          </span>
        ))}
      </Marquee>
      <div className="container-x mt-16 grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map(({ value: v, label: l }, k) => (
          <Reveal key={l} delay={k * 0.1} className="text-center">
            <CountUp value={v} className="text-shine font-display text-[clamp(2rem,9vw,3rem)] font-extrabold lg:text-5xl xl:text-6xl" />
            <p className="mt-2 text-sm uppercase tracking-widest text-slate-500">{l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Work() {
  return (
    <section className="py-28 sm:py-36">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading center={false} eyebrow="Case Studies" title="Work that" accent="moves the needle" />
          <Reveal><Link to="/case-studies" className="btn-ghost">All case studies <ArrowRight className="h-4 w-4" /></Link></Reveal>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {CASE_STUDIES.slice(0, 3).map((c, k) => (
            <Reveal key={c.slug} delay={k * 0.1}>
              <Link to="/case-studies" className="card group relative block h-full overflow-hidden p-8 transition hover:-translate-y-2 hover:border-brand-500/40">
                <div className={`absolute inset-0 bg-gradient-to-br ${c.hue} opacity-60 transition group-hover:opacity-100`} />
                <div className="relative">
                  <div className="flex items-center justify-between text-xs uppercase tracking-widest text-slate-400"><span>{c.category}</span><span>{c.year}</span></div>
                  <h3 className="mt-16 text-3xl font-bold text-white">{c.title}</h3>
                  <p className="mt-2 text-slate-300">{c.text}</p>
                  <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
                    {c.metrics.map(([v, l]) => <div key={l}><p className="font-display text-2xl font-bold text-brand-400">{v}</p><p className="text-xs text-slate-400">{l}</p></div>)}
                  </div>
                </div>
                <ArrowUpRight className="absolute right-6 top-6 h-6 w-6 text-white/40 transition group-hover:rotate-45 group-hover:text-brand-400" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const [i, setI] = useState(0)
  const items = usePublicContent('website_testimonials', TESTIMONIALS_FALLBACK)
  const n = items.length
  const t = items[Math.min(i, n - 1)]
  useEffect(() => {
    if (n < 2) return
    const id = setInterval(() => setI((v) => (v + 1) % n), 7000)
    return () => clearInterval(id)
  }, [n])
  return (
    <section className="relative py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Testimonials" title="What Our" accent="Clients Say" />
        <Reveal>
          <div className="card relative mx-auto mt-14 max-w-4xl overflow-hidden p-10 text-center sm:p-16">
            <div className="absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
            <Quote className="relative mx-auto h-12 w-12 fill-brand-500/20 text-brand-500" />
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="relative">
                <p className="mt-8 font-display text-2xl leading-relaxed text-white sm:text-3xl">"{t.quote}"</p>
                <div className="mt-6 flex justify-center gap-1 text-brand-400" aria-label={`${t.rating} out of 5`}>
                  {Array.from({ length: 5 }, (_, k) => <Star key={k} className={`h-4 w-4 ${k < t.rating ? 'fill-current' : 'opacity-25'}`} />)}
                </div>
                <div className="mt-5 flex items-center justify-center gap-3">
                  {t.photo_url ? <img src={t.photo_url} alt="" className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-500/40" /> : <Initials name={t.name} className="h-12 w-12 text-sm" />}
                  <div className="text-left">
                    <p className="font-semibold text-brand-400">{t.name}</p>
                    <p className="text-sm text-slate-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            {n > 1 && (
              <div className="relative mt-8 flex justify-center gap-3">
                <button aria-label="Previous slide" onClick={() => setI((i - 1 + n) % n)} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 hover:border-brand-500 hover:text-brand-400"><ChevronLeft className="h-5 w-5" /></button>
                <button aria-label="Next slide" onClick={() => setI((i + 1) % n)} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 hover:border-brand-500 hover:text-brand-400"><ChevronRight className="h-5 w-5" /></button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function CTA() {
  const lead = useLead()
  return (
    <section className="py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] border border-brand-500/20 bg-gradient-to-br from-ink-800 via-ink-850 to-ink-950 p-8 sm:p-16">
          <div className="absolute -right-32 -top-32 h-96 w-96 animate-float rounded-full bg-brand-500/25 blur-[100px]" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-brand-700/20 blur-[100px]" />
          <div className="grid-bg absolute inset-0 opacity-50" />
          <div className="relative grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <span className="eyebrow">Let's Connect</span>
              <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-6xl">Ready to Build Something <span className="text-gradient">Amazing?</span></h2>
              <p className="mt-5 max-w-lg text-lg text-slate-400">Book a free consultation. Tell us where you want to go and we'll map the fastest route there.</p>
              <Magnetic><button onClick={() => lead.open()} className="btn-primary mt-8 px-8 py-4 text-lg">Start Your Project <ArrowRight className="h-5 w-5" /></button></Magnetic>
            </div>
            <div className="space-y-4">
              {[
                { I: Mail, l: 'Email Us', v: CONTACT.salesEmail, h: `mailto:${CONTACT.salesEmail}` },
                { I: Phone, l: 'Call Us', v: CONTACT.phone, h: `tel:+${CONTACT.phoneRaw}` },
                { I: MapPin, l: 'Visit Us', v: CONTACT.city, h: '/contact' },
              ].map(({ I, l, v, h }) => (
                <a key={l} href={h} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-brand-500/40 hover:bg-brand-500/5">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-500/10 text-brand-400 transition group-hover:bg-brand-500 group-hover:text-white"><I className="h-5 w-5" /></span>
                  <span><span className="block text-xs uppercase tracking-widest text-slate-500">{l}</span><span className="font-semibold text-white">{v}</span></span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Clients() {
  return (
    <section className="pb-24 pt-8">
      <p className="mb-10 text-center text-sm uppercase tracking-[0.3em] text-slate-500">Trusted by innovative companies worldwide</p>
      <Marquee speed={25} reverse>
        {CLIENTS.concat(CLIENTS).map((c, k) => (
          <span key={k} className="mx-12 font-display text-3xl font-bold text-slate-600 transition hover:text-brand-400">{c}</span>
        ))}
      </Marquee>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Pillars />
      <About />
      <Journey />
      <Services />
      <StatsBand />
      <Work />
      <Testimonials />
      <CTA />
      <Clients />
    </>
  )
}
