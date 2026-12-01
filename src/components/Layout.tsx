import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import { ChevronDown, Menu, X, Mail, Phone, MapPin, MessageCircle, ArrowUp, ArrowUpRight } from 'lucide-react'
import { Logo, Magnetic } from './ui'
import { LeadProvider, useLead, whatsappUrl } from './lead'
import { CONTACT, SERVICES } from '../data'

let lenis: Lenis | null = null

const brand = (d: string) => ({ className }: { className?: string }) => <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden><path d={d} /></svg>
const SOCIAL = [
  brand('M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.8-1.7-2.8-1.71 0-1.97 1.33-1.97 2.7V21h-4z'),
  brand('M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.32l4.37 5.78zm-1.08 16.17h1.7L7.4 4.73H5.58z'),
  brand('M12 2.2c3.2 0 3.58 0 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s0-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zm0 4.86a4.94 4.94 0 1 0 0 9.88 4.94 4.94 0 0 0 0-9.88zm0 8.15a3.21 3.21 0 1 1 0-6.42 3.21 3.21 0 0 1 0 6.42zm5.14-9.5a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3z'),
  brand('M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z'),
]

function SmoothScroll() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    let id = 0
    const raf = (t: number) => { lenis?.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis?.destroy(); lenis = null }
  }, [])
  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Preloader() {
  const [pct, setPct] = useState(0)
  const [done, setDone] = useState(false)
  useEffect(() => {
    const start = performance.now()
    let id = 0
    const tick = (t: number) => {
      const p = Math.min(100, ((t - start) / 1400) * 100)
      setPct(Math.round(p))
      if (p < 100) id = requestAnimationFrame(tick)
      else setTimeout(() => setDone(true), 250)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [])
  return (
    <AnimatePresence>
      {!done && (
        <motion.div className="fixed inset-0 z-[200] grid place-items-center bg-ink-900" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
          <div className="absolute bottom-0 right-0 h-[600px] w-[600px] rounded-full bg-brand-400/10 blur-[120px]" /><div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-brand-600/15 blur-[120px]" />
          <div className="relative flex flex-col items-center">
            <div className="relative grid h-36 w-36 place-items-center">
              <div className="absolute inset-0 animate-spinslow rounded-full border border-brand-500/30">
                <span className="absolute -right-1 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-brand-500 shadow-[0_0_12px_#0ea5e9]" />
              </div>
              <div className="absolute inset-3 rounded-full border border-brand-500/10" />
              <motion.img src="/brand/mark-256.png" alt="" initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', damping: 12 }} className="h-24 w-24 object-contain drop-shadow-[0_0_40px_rgba(14,165,233,0.6)]" />
            </div>
            <motion.img src="/brand/wordmark-light.png" alt="StepStones Solutions" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-8 h-14 w-auto" />
            <div className="mt-20 h-0.5 w-48 overflow-hidden rounded bg-white/10">
              <div className="bg-brand-gradient h-full" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-3 text-xs tabular-nums text-slate-500">{pct}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function CursorGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500 })
  const x = useSpring(pos.x, { stiffness: 120, damping: 20 })
  const y = useSpring(pos.y, { stiffness: 120, damping: 20 })
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const m = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', m)
    return () => window.removeEventListener('mousemove', m)
  }, [])
  useEffect(() => { x.set(pos.x); y.set(pos.y) }, [pos, x, y])
  return <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[1] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/[0.06] blur-[100px]" style={{ x, y }} />
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div className="bg-brand-gradient fixed inset-x-0 top-0 z-[70] h-[2px] origin-left" style={{ scaleX }} />
}

const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about', children: [{ label: 'About Company', to: '/about' }, { label: 'Our Team', to: '/about/team' }, { label: 'Careers', to: '/careers' }] },
  { label: 'Services', to: '/services', children: SERVICES.map((s) => ({ label: s.title, to: `/services/${s.slug}` })) },
  { label: 'Case Study', to: '/case-studies' },
  { label: 'Blogs', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [drop, setDrop] = useState<string | null>(null)
  const { pathname } = useLocation()
  const lead = useLead()
  useEffect(() => {
    let last = 0
    const s = () => {
      const y = window.scrollY
      setScrolled(y > 30)
      setHidden(y > last && y > 400)
      last = y
    }
    window.addEventListener('scroll', s, { passive: true })
    return () => window.removeEventListener('scroll', s)
  }, [])
  useEffect(() => { setMobile(false); setDrop(null) }, [pathname])
  return (
    <motion.header animate={{ y: hidden && !mobile ? -100 : 0 }} transition={{ duration: 0.35 }} className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || mobile ? 'border-b border-white/5 bg-ink-900/75 backdrop-blur-xl' : 'bg-transparent'}`}>
      <nav className="container-x flex h-[72px] items-center justify-between">
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.label} className="relative" onMouseEnter={() => setDrop(n.label)} onMouseLeave={() => setDrop(null)}>
              <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => `flex items-center gap-1 rounded-lg px-4 py-2 text-sm transition hover:text-brand-400 ${isActive ? 'text-brand-400' : 'text-slate-300'}`}>
                {n.label}
                {n.children && <ChevronDown className={`h-3.5 w-3.5 transition-transform ${drop === n.label ? 'rotate-180' : ''}`} />}
              </NavLink>
              <AnimatePresence>
                {n.children && drop === n.label && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.2 }} className="absolute left-0 top-full pt-2">
                    <div className="w-60 rounded-2xl border border-white/10 bg-ink-850/95 p-2 shadow-2xl backdrop-blur-xl">
                      {n.children.map((c) => (
                        <Link key={c.to + c.label} to={c.to} className="group flex items-center justify-between rounded-xl px-4 py-2.5 text-sm text-slate-300 transition hover:bg-brand-500/10 hover:text-brand-400">
                          {c.label}
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Magnetic>
              <button onClick={() => lead.open()} className="btn-primary px-5 py-2.5 text-sm tracking-wide">LET'S TALK</button>
            </Magnetic>
          </div>
          <button className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 lg:hidden" onClick={() => setMobile(!mobile)} aria-label="Toggle menu" aria-expanded={mobile}>
            {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {mobile && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden lg:hidden">
            <div className="container-x max-h-[calc(100vh-72px)] space-y-1 overflow-y-auto pb-6">
              {NAV.map((n, i) => (
                <motion.div key={n.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => `block rounded-xl px-4 py-3 text-lg font-medium ${isActive ? 'bg-brand-500/10 text-brand-400' : 'text-slate-200'}`}>{n.label}</NavLink>
                  {n.children && (
                    <div className="ml-4 border-l border-white/10 pl-3">
                      {n.children.map((c) => <Link key={c.to + c.label} to={c.to} className="block px-3 py-2 text-sm text-slate-400 hover:text-brand-400">{c.label}</Link>)}
                    </div>
                  )}
                </motion.div>
              ))}
              <button onClick={() => lead.open()} className="btn-primary mt-3 w-full">Let's Talk</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

function Footer() {
  const cols = [
    { title: 'Company', links: [['About Us', '/about'], ['Our Team', '/about/team'], ['Case Studies', '/case-studies'], ['Blog', '/blog'], ['Careers', '/careers']] },
    { title: 'Services', links: SERVICES.map((s) => [s.title, `/services/${s.slug}`]) },
    { title: 'Resources', links: [['Documentation', '/documents'], ['Help Center', '/help-center'], ['Partners', '/partners'], ['Contact', '/contact']] },
  ]
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-ink-950">
      <div className="absolute -bottom-40 left-1/2 h-80 w-[900px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[120px]" />
      <div className="container-x relative pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)_1.2fr]">
          <div>
            <Link to="/" aria-label="StepStones Solutions home"><img src="/brand/logo-light.png" alt="StepStones Solutions — Software, Digital Marketing, Real Growth" className="w-64 max-w-full" /></Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">We craft digital experiences that transform businesses and drive measurable growth.</p>
            <div className="mt-6 flex gap-2">
              {SOCIAL.map((I, i) => (
                <a key={i} href="#" aria-label="Social link" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-400 transition hover:-translate-y-1 hover:border-brand-500 hover:text-brand-400"><I className="h-4 w-4" /></a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">{c.title}</h4>
              <ul className="space-y-3">
                {c.links.map(([l, to]) => <li key={to + l}><Link to={to} className="text-sm text-slate-400 transition hover:pl-1 hover:text-brand-400">{l}</Link></li>)}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">Contact</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href={`mailto:${CONTACT.salesEmail}`} className="flex items-center gap-2 hover:text-brand-400"><Mail className="h-4 w-4 text-brand-500" />{CONTACT.salesEmail}</a></li>
              <li><a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-brand-400"><Mail className="h-4 w-4 text-brand-500" />{CONTACT.email}</a></li>
              <li><a href={`tel:+${CONTACT.phoneRaw}`} className="flex items-center gap-2 hover:text-brand-400"><Phone className="h-4 w-4 text-brand-500" />{CONTACT.phone}</a></li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-500" />{CONTACT.city}</li>
            </ul>
          </div>
        </div>
        <p className="pointer-events-none mt-16 select-none text-center font-display text-[13vw] font-black leading-none tracking-tighter bg-gradient-to-r from-brand-600/[0.07] via-brand-500/[0.05] to-brand-400/[0.07] bg-clip-text text-transparent">STEPSTONES</p>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 py-8 text-sm text-slate-500 sm:flex-row">
          <p>{CONTACT.company} © {new Date().getFullYear()}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-brand-400">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-brand-400">Terms of Service</Link>
            <Link to="/contact" className="hover:text-brand-400">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FloatingActions() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const s = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', s, { passive: true })
    return () => window.removeEventListener('scroll', s)
  }, [])
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
      <AnimatePresence>
        {show && (
          <motion.button initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} onClick={() => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }))} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-ink-800/80 text-slate-300 backdrop-blur hover:text-brand-400" aria-label="Back to top">
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
      <a href={whatsappUrl("Hi StepStones, I'd like to know more about your services.")} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="bg-brand-gradient relative grid h-14 w-14 place-items-center rounded-full text-white shadow-[0_10px_30px_-5px_rgba(14,165,233,0.7)] transition hover:scale-110">
        <span className="absolute inset-0 animate-ping rounded-full bg-brand-400/40" />
        <MessageCircle className="relative h-6 w-6" />
      </a>
    </div>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  return (
    <LeadProvider>
      <Preloader />
      <SmoothScroll />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="relative z-[2]">
        <Outlet />
      </motion.main>
      <Footer />
      <FloatingActions />
    </LeadProvider>
  )
}
