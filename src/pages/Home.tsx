import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Play, Quote, Mail, Phone, MapPin, Check, ChevronLeft, ChevronRight } from 'lucide-react'
import HeroCanvas from '../components/HeroCanvas'
import { CountUp, Magnetic, Marquee, Reveal, SectionHeading, SplitText, TiltCard } from '../components/ui'
import { useLead } from '../components/lead'
import heroBg from '../assets/hero-bg.jpg'
import bus from '../assets/bus.png'
import { CASE_STUDIES, CLIENTS, CONTACT, HOME_SERVICES, STAGES, TESTIMONIALS, VALUES } from '../data'

const WORDS = ['DIGITAL', 'CREATIVE', 'SCALABLE', 'IMMERSIVE', 'INNOVATIVE', 'MEASURABLE']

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
        <img src={heroBg} alt="" className="h-full w-full scale-110 object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/60 via-ink-900/70 to-ink-900" />
      </motion.div>
      <HeroCanvas />
      <div className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <motion.div style={{ y: textY, opacity: fade }} className="container-x relative z-10 pb-24 pt-32 text-center">
        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8 }} className="eyebrow">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" /> Selected Works 2024-26
        </motion.span>
        <h1 className="mt-6 select-none">
          <span className="relative block h-[0.95em] overflow-hidden font-display text-[16vw] font-bold leading-[0.95] tracking-tighter lg:text-[13rem]" aria-label={word}>
            <AnimatePresence mode="popLayout">
              <motion.span key={word} className="flex justify-center" aria-hidden>
                {word.split('').map((ch, k) => (
                  <motion.span
                    key={k}
                    className="inline-block bg-gradient-to-b from-white via-slate-200 to-slate-500/40 bg-clip-text text-transparent"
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
          We craft immersive digital ecosystems that turn ideas into growth.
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
              <CountUp value={v} className="font-display text-3xl font-bold text-amber-400 sm:text-4xl" />
              <span className="max-w-[4rem] text-xs leading-tight text-slate-400">{l}</span>
            </div>
          ))}
        </motion.div>
        <div className="hidden flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-amber-500 md:flex">
          Scroll
          <span className="relative h-12 w-px overflow-hidden bg-white/10">
            <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-amber-500" animate={{ y: ['-100%', '200%'] }} transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }} />
          </span>
        </div>
        <div className="flex items-center gap-3 font-display text-sm tabular-nums text-slate-400">
          <span className="text-white">{String(i + 1).padStart(2, '0')}</span>
          <span className="relative h-px w-16 bg-white/15">
            <motion.span key={i} className="absolute inset-y-0 left-0 bg-amber-500" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 3.2, ease: 'linear' }} />
          </span>
          {String(WORDS.length).padStart(2, '0')}
        </div>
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
                <span className="font-display text-7xl font-bold text-amber-500/30">{n as string}</span>
                <span className="mt-1 text-sm text-slate-300">{l as string}</span>
              </div>
            </motion.div>
          ))}
          <Link to="/about" aria-label="Discover our story" className="absolute left-1/2 top-1/2 z-10 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-ink-950 shadow-[0_0_60px_-5px_rgba(245,159,10,0.8)] transition hover:scale-110">
            <span className="absolute inset-0 animate-ping rounded-full bg-amber-500/30" />
            <Play className="relative ml-1 h-8 w-8 fill-current" />
          </Link>
        </div>
        <div>
          <Reveal y={20}><span className="eyebrow">About Us</span></Reveal>
          <h2 className="mt-5 text-4xl font-bold leading-[1.08] sm:text-5xl">
            <SplitText text="Discover how we bring ideas to life for" /> <SplitText text="our customers" className="text-gradient" delay={0.3} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg leading-relaxed text-slate-400">At Stepstones, we're passionate about creating digital experiences that drive results. We offer complete solutions, from impactful website development and SEO to performance-driven digital marketing and creative ad campaigns.</p>
            <p className="mt-4 leading-relaxed text-slate-400">Our team is dedicated to enhancing your brand's identity, expanding your reach and helping you stand out in the digital space. Let's bring your vision to life and build something extraordinary together.</p>
            <Link to="/about" className="btn-primary mt-8">Discover Now <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </div>
      <div className="container-x mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.map((v, k) => (
          <Reveal key={v.title} delay={k * 0.1}>
            <TiltCard className="h-full p-7">
              <span className="absolute right-0 top-0 font-display text-5xl font-bold text-white/[0.05] transition group-hover:text-amber-500/20">0{k + 1}</span>
              <v.icon className="h-8 w-8 text-amber-500" />
              <h3 className="mt-6 text-xl font-semibold text-white">{v.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{v.text}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/** Scroll-pinned journey: the bus drives along the road and each stage lights up in turn. */
function Journey() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(STAGES.length - 1, Math.floor(v * STAGES.length))))
  const busX = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const roadFill = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const tilt = useTransform(scrollYProgress, (v) => Math.sin(v * 80) * 1.2)
  const s = STAGES[active]
  return (
    <section ref={ref} className="relative" style={{ height: `${STAGES.length * 70 + 60}vh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[30vw] font-bold leading-none text-white/[0.025]">{String(active + 1).padStart(2, '0')}</span>
        <div className="container-x relative">
          <div className="text-center">
            <span className="eyebrow">Our Process</span>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl lg:text-6xl">Your Journey to <span className="text-gradient">Success</span></h2>
            <p className="mt-3 text-slate-400">Scroll to follow the bus through our proven development process.</p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-6 gap-2">
            {STAGES.map((st, k) => (
              <div key={st.key} className="flex flex-col items-center gap-2">
                <motion.div animate={{ scale: k === active ? 1.15 : 1 }} className={`grid h-11 w-11 place-items-center rounded-xl border transition-colors duration-500 sm:h-14 sm:w-14 ${k === active ? 'border-amber-400 bg-amber-500 text-ink-950 shadow-[0_0_40px_-5px_#f59f0a]' : k < active ? 'border-amber-500/40 bg-amber-500/10 text-amber-400' : 'border-white/10 bg-white/[0.03] text-slate-600'}`}>
                  <st.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </motion.div>
                <span className={`hidden text-[11px] font-semibold uppercase tracking-widest transition-colors sm:block ${k === active ? 'text-amber-400' : 'text-slate-600'}`}>{st.title}</span>
              </div>
            ))}
          </div>

          <div className="relative mx-auto mt-8 h-56 max-w-xl sm:h-52">
            <AnimatePresence mode="wait">
              <motion.div key={s.key} initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -30, scale: 0.96 }} transition={{ duration: 0.45 }} className="absolute inset-0 overflow-hidden rounded-2xl border border-amber-500/30 bg-ink-850/90 shadow-[0_30px_80px_-30px_rgba(245,159,10,0.5)] backdrop-blur">
                <div className="flex items-center justify-between bg-gradient-to-r from-amber-500 to-amber-600 px-4 py-2.5 text-ink-950">
                  <span className="rounded-md bg-ink-950/15 px-2 py-0.5 text-xs font-bold uppercase tracking-wider">Bus Stop</span>
                  <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-ink-950/70 text-sm font-bold">{active + 1}</span>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-2xl font-bold uppercase tracking-wide text-white">{s.title}</h3>
                  <div className="mx-auto my-2 h-0.5 w-12 bg-amber-500" />
                  <p className="text-xs uppercase tracking-[0.25em] text-amber-400">{s.subtitle}</p>
                  <p className="mt-3 text-sm text-slate-400">{s.text}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative mx-auto mt-10 max-w-5xl">
            <div className="relative h-3 rounded-full bg-ink-700">
              <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 border-t-2 border-dashed border-white/15" />
              <motion.div style={{ width: roadFill }} className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-amber-500/60 to-amber-400" />
              {STAGES.map((st, k) => (
                <span key={st.key} className={`absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors ${k <= active ? 'border-amber-300 bg-amber-500' : 'border-ink-600 bg-ink-800'}`} style={{ left: `${(k / (STAGES.length - 1)) * 100}%` }} />
              ))}
            </div>
            <motion.div style={{ left: busX }} className="absolute bottom-1 w-24 -translate-x-1/2 sm:w-36">
              <motion.img src={bus} alt="Stepstones bus" style={{ rotate: tilt }} className="w-full drop-shadow-[0_10px_20px_rgba(245,159,10,0.35)]" />
            </motion.div>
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
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/20 transition group-hover:bg-amber-500 group-hover:text-ink-950">
                    <s.icon className="h-7 w-7" />
                  </div>
                  <span className="font-display text-sm text-slate-600">0{k + 1}</span>
                </div>
                <h3 className="mt-7 text-2xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-slate-400">{s.text}</p>
                <ul className="mt-5 space-y-2">
                  {s.points.map((p) => <li key={p} className="flex items-center gap-2 text-sm text-slate-300"><Check className="h-4 w-4 text-amber-500" />{p}</li>)}
                </ul>
                <Link to={s.to} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-amber-400">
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
  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-ink-950 py-16">
      <Marquee speed={40}>
        {['Website Design', 'Digital Marketing', 'Software Development', 'Mobile Apps', 'Branding', 'AI Dashboards', 'SEO', 'Marketing Strategy'].map((t) => (
          <span key={t} className="mx-8 flex items-center gap-8 font-display text-5xl font-bold text-white/10 sm:text-7xl">
            {t}<span className="h-4 w-4 rotate-45 bg-amber-500" />
          </span>
        ))}
      </Marquee>
      <div className="container-x mt-16 grid grid-cols-2 gap-8 lg:grid-cols-4">
        {[['500+', 'Projects Delivered'], ['200+', 'Happy Clients'], ['15+', 'Countries Served'], ['99%', 'Client Retention']].map(([v, l], k) => (
          <Reveal key={l} delay={k * 0.1} className="text-center">
            <CountUp value={v} className="text-shine font-display text-5xl font-bold sm:text-6xl" />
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
              <Link to="/case-studies" className="card group relative block h-full overflow-hidden p-8 transition hover:-translate-y-2 hover:border-amber-500/40">
                <div className={`absolute inset-0 bg-gradient-to-br ${c.hue} opacity-60 transition group-hover:opacity-100`} />
                <div className="relative">
                  <div className="flex items-center justify-between text-xs uppercase tracking-widest text-slate-400"><span>{c.category}</span><span>{c.year}</span></div>
                  <h3 className="mt-16 text-3xl font-bold text-white">{c.title}</h3>
                  <p className="mt-2 text-slate-300">{c.text}</p>
                  <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
                    {c.metrics.map(([v, l]) => <div key={l}><p className="font-display text-2xl font-bold text-amber-400">{v}</p><p className="text-xs text-slate-400">{l}</p></div>)}
                  </div>
                </div>
                <ArrowUpRight className="absolute right-6 top-6 h-6 w-6 text-white/40 transition group-hover:rotate-45 group-hover:text-amber-400" />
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
  const t = TESTIMONIALS[i]
  const n = TESTIMONIALS.length
  return (
    <section className="relative py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Testimonials" title="What Our" accent="Clients Say" />
        <Reveal>
          <div className="card relative mx-auto mt-14 max-w-4xl overflow-hidden p-10 text-center sm:p-16">
            <div className="absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-amber-500/20 blur-3xl" />
            <Quote className="relative mx-auto h-12 w-12 fill-amber-500/20 text-amber-500" />
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="relative">
                <p className="mt-8 font-display text-2xl leading-relaxed text-white sm:text-3xl">"{t.quote}"</p>
                <p className="mt-8 font-semibold text-amber-400">{t.name}</p>
                <p className="text-sm text-slate-400">{t.role}</p>
              </motion.div>
            </AnimatePresence>
            {n > 1 && (
              <div className="relative mt-8 flex justify-center gap-3">
                <button aria-label="Previous slide" onClick={() => setI((i - 1 + n) % n)} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 hover:border-amber-500 hover:text-amber-400"><ChevronLeft className="h-5 w-5" /></button>
                <button aria-label="Next slide" onClick={() => setI((i + 1) % n)} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 hover:border-amber-500 hover:text-amber-400"><ChevronRight className="h-5 w-5" /></button>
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
        <div className="relative overflow-hidden rounded-[2rem] border border-amber-500/20 bg-gradient-to-br from-ink-800 via-ink-850 to-ink-950 p-8 sm:p-16">
          <div className="absolute -right-32 -top-32 h-96 w-96 animate-float rounded-full bg-amber-500/25 blur-[100px]" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-amber-700/20 blur-[100px]" />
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
                <a key={l} href={h} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-amber-500/40 hover:bg-amber-500/5">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-amber-500/10 text-amber-400 transition group-hover:bg-amber-500 group-hover:text-ink-950"><I className="h-5 w-5" /></span>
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
          <span key={k} className="mx-12 font-display text-3xl font-bold text-slate-600 transition hover:text-amber-400">{c}</span>
        ))}
      </Marquee>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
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
