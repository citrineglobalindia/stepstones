import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, ArrowUpRight, Check, Clock, Mail, MapPin, Phone, Briefcase, HeartPulse, GraduationCap, PartyPopper, Target, Eye, User } from 'lucide-react'
import { Accordion, CountUp, Initials, Magnetic, Marquee, PageHero, Reveal, SectionHeading, TiltCard } from '../components/ui'
import { LeadForm, useLead } from '../components/lead'
import { CTA } from './Home'
import { ABOUT_VALUES, BLOG, CASE_STUDIES, CONTACT, CONTACT_FAQS, JOBS, SERVICES, TEAM_FALLBACK, TIMELINE } from '../data'
import { usePublicContent } from '../lib/supabase'

function CtaBlock({ title, accent, text, primary = "Get Free Consultation", secondary }: { title: string; accent: string; text?: string; primary?: string; secondary?: [string, string] }) {
  const lead = useLead()
  return (
    <section className="py-24">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-brand-500/20 bg-gradient-to-br from-ink-800 to-ink-950 px-6 py-16 text-center sm:px-16">
            <div className="absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/25 blur-[100px]" />
            <h2 className="relative text-4xl font-bold sm:text-5xl">{title} <span className="text-gradient">{accent}</span></h2>
            {text && <p className="relative mx-auto mt-4 max-w-xl text-slate-400">{text}</p>}
            <div className="relative mt-8 flex flex-wrap justify-center gap-4">
              <Magnetic><button onClick={() => lead.open()} className="btn-primary px-8 py-4">{primary} <ArrowRight className="h-4 w-4" /></button></Magnetic>
              {secondary && <Link to={secondary[1]} className="btn-ghost px-8 py-4">{secondary[0]}</Link>}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- About ---------------- */
export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const line = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <>
      <PageHero eyebrow="About Us" title="Building Digital" accent="Success Stories" text="We are a team of digital experts in Bangalore helping ambitious businesses grow online." />
      <section className="container-x grid gap-6 pb-24 md:grid-cols-2">
        {[{ I: Target, t: 'Our Mission', d: 'To empower businesses of all sizes with digital solutions that drive growth, strengthen brand presence and build real connections with their audience. Every business deserves world-class digital expertise.' },
          { I: Eye, t: 'Our Vision', d: 'To be the most trusted digital partner for ambitious brands worldwide, known for innovation, integrity and results.' }].map(({ I, t, d }, k) => (
          <Reveal key={t} delay={k * 0.1}>
            <TiltCard className="h-full p-10">
              <I className="h-10 w-10 text-brand-500" />
              <h3 className="mt-6 text-3xl font-bold">{t}</h3>
              <p className="mt-4 text-lg leading-relaxed text-slate-400">{d}</p>
            </TiltCard>
          </Reveal>
        ))}
      </section>

      <section className="py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Our Journey" title="From Vision to" accent="Reality" />
          <div ref={ref} className="relative mx-auto mt-16 max-w-4xl">
            <div className="absolute bottom-0 left-5 top-0 w-px bg-white/10 md:left-1/2" />
            <motion.div style={{ height: line }} className="absolute left-5 top-0 w-px bg-gradient-to-b from-brand-400 to-brand-600 md:left-1/2" />
            {TIMELINE.map((t, k) => (
              <Reveal key={t.year} className={`relative mb-12 pl-14 md:w-1/2 md:pl-0 ${k % 2 ? 'md:ml-auto md:pl-14' : 'md:pr-14 md:text-right'}`}>
                <span className={`absolute left-5 top-2 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-ink-900 bg-brand-500 shadow-[0_0_20px_#0ea5e9] ${k % 2 ? 'md:left-0' : 'md:left-full'}`} />
                <span className="font-display text-5xl font-bold text-brand-500/80">{t.year}</span>
                <h3 className="mt-2 text-2xl font-semibold">{t.title}</h3>
                <p className="mt-1 text-slate-400">{t.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Our Values" title="What" accent="Drives Us" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_VALUES.map((v, k) => (
              <Reveal key={v.title} delay={k * 0.1}>
                <TiltCard className="h-full p-8">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-500/10 text-brand-400 transition group-hover:bg-brand-500 group-hover:text-white"><v.icon className="h-7 w-7" /></span>
                  <h3 className="mt-6 text-xl font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{v.text}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="container-x text-center">
          <h2 className="text-4xl font-bold sm:text-5xl">Want to Meet <span className="text-gradient">Our Team?</span></h2>
          <Link to="/about/team" className="btn-primary mt-8">Meet the Team <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
      <CTA />
    </>
  )
}

/* ---------------- Team ---------------- */
export function Team() {
  const team = usePublicContent('website_team', TEAM_FALLBACK)
  return (
    <>
      <PageHero eyebrow="Our Team" title="Meet the" accent="Experts" text="A diverse team of passionate professionals who love building great digital products." />
      <section className="container-x grid gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m, k) => (
          <Reveal key={m.name} delay={(k % 4) * 0.08}>
            <TiltCard className="h-full p-8 text-center">
              <div className="relative mx-auto h-28 w-28">
                <div className="absolute inset-0 animate-spinslow rounded-full border border-dashed border-brand-500/40" />
                {m.photo_url ? (
                  <img src={m.photo_url} alt={m.name} loading="lazy" className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] rounded-full object-cover ring-2 ring-brand-500/40 transition duration-500 group-hover:scale-105" />
                ) : (
                  <Initials name={m.name} className="absolute inset-2 text-3xl" />
                )}
              </div>
              <h3 className="mt-6 text-xl font-semibold">{m.name}</h3>
              <p className="text-sm font-medium text-brand-400">{m.role}</p>
              <p className="mt-3 text-sm text-slate-400">{m.bio}</p>
              {m.linkedin_url && (
                <a href={m.linkedin_url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-400 hover:text-brand-300">LinkedIn <ArrowUpRight className="h-3.5 w-3.5" /></a>
              )}
            </TiltCard>
          </Reveal>
        ))}
      </section>
      <CtaBlock title="Want to Join" accent="Our Team?" text="We're always looking for curious, talented people." primary="Talk to us" secondary={['View Open Positions', '/careers']} />
    </>
  )
}

/* ---------------- Services ---------------- */
export function Services() {
  const steps = [
    ['Discovery & Strategy', ['Stakeholder interviews', 'Market analysis', 'User research', 'Goal alignment']],
    ['Planning & Design', ['Information architecture', 'Wireframing', 'Visual design', 'Prototyping']],
    ['Development & Build', ['Agile sprints', 'Code reviews', 'Quality assurance', 'Regular demos']],
    ['Launch & Growth', ['Deployment', 'Performance monitoring', 'Continuous optimisation', 'Ongoing support']],
  ] as const
  return (
    <>
      <PageHero eyebrow="Transforming Ideas Into Reality" title="Digital Excellence" accent="Delivered." text="Software, design and marketing that build experiences which transform businesses and captivate audiences.">
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="btn-primary px-8 py-4">Start Your Project <ArrowRight className="h-4 w-4" /></Link>
          <a href="#services" className="btn-ghost px-8 py-4">Explore Services</a>
        </div>
      </PageHero>
      <section className="container-x grid grid-cols-2 gap-6 pb-20 lg:grid-cols-4">
        {[['500+', 'Projects Delivered'], ['200+', 'Happy Clients'], ['6+', 'Years Experience'], ['99%', 'Client Retention']].map(([v, l]) => (
          <div key={l} className="card p-6 text-center"><CountUp value={v} className="font-display text-4xl font-bold text-brand-400" /><p className="mt-1 text-sm text-slate-400">{l}</p></div>
        ))}
      </section>
      <section id="services" className="py-16">
        <div className="container-x">
          <SectionHeading eyebrow="What We Do" title="Services That" accent="Drive Growth" />
          <div className="mt-16 space-y-6">
            {SERVICES.map((s, k) => (
              <Reveal key={s.slug}>
                <Link to={`/services/${s.slug}`} className="card group grid items-center gap-8 overflow-hidden p-8 transition hover:border-brand-500/40 lg:grid-cols-[auto_1.2fr_1fr_auto] lg:p-10">
                  <span className="font-display text-6xl font-bold text-white/10 transition group-hover:text-brand-500/60">{s.num}</span>
                  <div>
                    <div className="flex items-center gap-3"><s.icon className="h-7 w-7 text-brand-500" /><h3 className="text-3xl font-bold">{s.title}</h3></div>
                    <p className="mt-3 text-slate-400">{s.short}</p>
                    <div className="mt-5 flex gap-8">
                      {s.cardStats.map(([v, l]) => <div key={l}><p className="font-display text-2xl font-bold text-brand-400">{v}</p><p className="text-xs uppercase tracking-wider text-slate-500">{l}</p></div>)}
                    </div>
                  </div>
                  <ul className="grid gap-2 text-sm text-slate-300">
                    {s.bullets.map((b) => <li key={b} className="flex items-center gap-2"><Check className="h-4 w-4 text-brand-500" />{b}</li>)}
                  </ul>
                  <span className={`grid h-14 w-14 place-items-center rounded-full border border-white/10 transition group-hover:rotate-45 group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white ${k % 2 ? '' : ''}`}><ArrowUpRight className="h-6 w-6" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="container-x">
          <SectionHeading eyebrow="How We Work" title="Our Proven" accent="Process" />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, items], k) => (
              <Reveal key={t} delay={k * 0.1}>
                <div className="card relative h-full p-8">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 font-display text-lg font-bold text-white">{k + 1}</span>
                  {k < 3 && <span className="absolute left-[4.5rem] right-0 top-14 hidden h-px bg-gradient-to-r from-brand-500/50 to-transparent lg:block" />}
                  <h3 className="mt-6 text-xl font-semibold">{t}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-slate-400">{items.map((i) => <li key={i}>• {i}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBlock title="Ready to Build Something" accent="Extraordinary?" secondary={['View Our Work', '/case-studies']} />
    </>
  )
}

export function ServiceDetail() {
  const { slug } = useParams()
  const s = SERVICES.find((x) => x.slug === slug)
  const lead = useLead()
  if (!s) return <Navigate to="/services" replace />
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} text={s.tagline}>
        <div className="flex flex-wrap justify-center gap-4">
          <button onClick={() => lead.open(s.title)} className="btn-primary px-8 py-4">Get Started <ArrowRight className="h-4 w-4" /></button>
          <a href="#process" className="btn-ghost px-8 py-4">See Our Process</a>
        </div>
      </PageHero>
      <section className="container-x grid grid-cols-2 gap-6 pb-16 lg:grid-cols-4">
        {s.stats.map(([v, l], k) => (
          <Reveal key={l} delay={k * 0.08}><div className="card p-6 text-center"><CountUp value={v} className="font-display text-4xl font-bold text-brand-400" /><p className="mt-1 text-sm text-slate-400">{l}</p></div></Reveal>
        ))}
      </section>
      <section className="container-x grid gap-10 py-16 lg:grid-cols-2">
        {s.intro.map((p, k) => <Reveal key={k} delay={k * 0.1}><p className={k === 0 ? 'font-display text-2xl leading-relaxed text-white sm:text-3xl' : 'text-lg leading-relaxed text-slate-400 lg:pt-2'}>{p}</p></Reveal>)}
      </section>
      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Why Us" title={`The ${s.title}`} accent="Advantage" />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {s.features.map((f, k) => (
              <Reveal key={f.title} delay={(k % 3) * 0.1}>
                <TiltCard className="h-full p-8">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-500/10 text-brand-400 transition group-hover:bg-brand-500 group-hover:text-white"><f.icon className="h-6 w-6" /></span>
                  <h3 className="mt-5 text-xl font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{f.text}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="process" className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Process" title="How We" accent="Deliver" />
          <div className="relative mx-auto mt-14 max-w-3xl">
            <div className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-brand-500 via-brand-500/30 to-transparent" />
            {s.steps.map((st, k) => (
              <Reveal key={st.title} delay={k * 0.05} className="relative mb-6 pl-20">
                <span className="absolute left-0 top-2 grid h-12 w-12 place-items-center rounded-full border border-brand-500/40 bg-ink-850 font-display font-bold text-brand-400">{String(k + 1).padStart(2, '0')}</span>
                <div className="card p-6 transition hover:border-brand-500/40">
                  <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-xl font-semibold">{st.title}</h3><span className="inline-flex items-center gap-1 rounded-full bg-brand-500/10 px-3 py-1 text-xs text-brand-400"><Clock className="h-3 w-3" />{st.time}</span></div>
                  <p className="mt-2 text-sm text-slate-400">{st.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16">
        <p className="mb-8 text-center text-sm uppercase tracking-[0.3em] text-slate-500">What We Use</p>
        <Marquee speed={30}>
          {s.tools.map((t) => <span key={t} className="mx-3 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 font-medium text-slate-300">{t}</span>)}
        </Marquee>
      </section>
      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading center={false} eyebrow="FAQ" title="Common" accent="Questions" text="Can't find what you're looking for? Talk to us anytime." />
          <Accordion items={s.faqs} />
        </div>
      </section>
      <CtaBlock title={`Ready to Transform Your`} accent={s.title.split(' ').pop() + '?'} secondary={['View All Services', '/services']} />
    </>
  )
}

/* ---------------- Case studies ---------------- */
export function CaseStudies() {
  return (
    <>
      <PageHero eyebrow="Case Studies" title="Our Success" accent="Stories" text="Real results for real businesses across web, marketing, software, branding and strategy." />
      <section className="container-x space-y-8 pb-16">
        {CASE_STUDIES.map((c, k) => (
          <Reveal key={c.slug}>
            <div className={`card group relative grid overflow-hidden lg:grid-cols-2 ${k % 2 ? 'lg:[direction:rtl]' : ''}`}>
              <div className={`relative min-h-[260px] bg-gradient-to-br ${c.hue} [direction:ltr]`}>
                <div className="grid-bg absolute inset-0 opacity-60" />
                <div className="absolute inset-0 grid place-items-center">
                  <span className="font-display text-6xl font-bold text-white/20 transition duration-700 group-hover:scale-110 group-hover:text-white/40 sm:text-7xl">{c.client.split(' ')[0]}</span>
                </div>
              </div>
              <div className="p-8 [direction:ltr] sm:p-12">
                <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-slate-400"><span className="rounded-full bg-brand-500/10 px-3 py-1 text-brand-400">{c.category}</span>{c.client} · {c.year}</div>
                <h3 className="mt-5 text-3xl font-bold sm:text-4xl">{c.title}</h3>
                <p className="mt-3 text-slate-400">{c.text}</p>
                <div className="mt-8 grid grid-cols-3 gap-4">
                  {c.metrics.map(([v, l]) => <div key={l} className="rounded-xl border border-white/10 p-4"><CountUp value={v} className="font-display text-2xl font-bold text-brand-400 sm:text-3xl" /><p className="mt-1 text-xs text-slate-400">{l}</p></div>)}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </section>
      <CtaBlock title="Ready to Be Our Next" accent="Success Story?" primary="Start Your Project" />
    </>
  )
}

/* ---------------- Blog ---------------- */
export function Blog() {
  const cats = ['All', 'Design', 'Marketing', 'Development', 'Branding']
  const [cat, setCat] = useState('All')
  const posts = BLOG.filter((b) => cat === 'All' || b.category === cat)
  return (
    <>
      <PageHero eyebrow="Our Blog" title="Insights &" accent="Ideas" text="Notes on digital marketing, design, development and business growth." />
      <section className="container-x pb-24">
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`relative rounded-full px-5 py-2 text-sm font-medium transition ${cat === c ? 'text-white' : 'text-slate-300 hover:text-brand-400'}`}>
              {cat === c && <motion.span layoutId="blogcat" className="absolute inset-0 rounded-full bg-brand-500" />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <motion.div layout key={p.slug} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <Link to={`/blog/${p.slug}`} className="card group block h-full overflow-hidden transition hover:-translate-y-2 hover:border-brand-500/40">
                <div className="relative h-44 overflow-hidden bg-gradient-to-br from-brand-500/25 to-ink-800">
                  <div className="grid-bg absolute inset-0 transition duration-700 group-hover:scale-110" />
                  <span className="absolute left-5 top-5 rounded-full bg-ink-950/60 px-3 py-1 text-xs text-brand-400 backdrop-blur">{p.category}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold leading-snug transition group-hover:text-brand-400">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{p.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between text-xs text-slate-500"><span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5" />{p.author}</span><span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{p.read} read</span></div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
        <Newsletter />
      </section>
    </>
  )
}

function Newsletter() {
  const [done, setDone] = useState(false)
  return (
    <div className="card relative mt-20 overflow-hidden p-10 text-center">
      <div className="absolute -top-20 left-1/2 h-40 w-96 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
      <h3 className="relative text-3xl font-bold">Subscribe to Our <span className="text-gradient">Newsletter</span></h3>
      <p className="relative mt-2 text-slate-400">Fresh insights, once a month. No spam.</p>
      {done ? <p className="relative mt-6 font-semibold text-brand-400">Thanks! Check your mail app to confirm.</p> : (
        <form className="relative mx-auto mt-6 flex max-w-md gap-2" onSubmit={(e) => { e.preventDefault(); const em = new FormData(e.currentTarget).get('email'); window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Newsletter subscription')}&body=${encodeURIComponent(`Please subscribe ${em} to the StepStones newsletter.`)}`; setDone(true) }}>
          <input name="email" type="email" required placeholder="you@company.com" className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-brand-500" />
          <button className="btn-primary">Subscribe</button>
        </form>
      )}
    </div>
  )
}

export function BlogPost() {
  const { slug } = useParams()
  const p = BLOG.find((b) => b.slug === slug)
  if (!p) return <Navigate to="/blog" replace />
  return (
    <>
      <PageHero eyebrow={p.category} title={p.title} text={`${p.author} · ${p.read} read`} />
      <article className="container-x max-w-3xl pb-24 text-lg leading-relaxed text-slate-300">
        <p className="font-display text-2xl text-white">{p.excerpt}</p>
        <p className="mt-6">This article is being refreshed for our new site. In the meantime, our team is happy to talk you through the ideas behind it and how they apply to your business.</p>
        <div className="mt-10 flex flex-wrap gap-4"><Link to="/blog" className="btn-ghost">← All articles</Link><Link to="/contact" className="btn-primary">Talk to an expert</Link></div>
      </article>
    </>
  )
}

/* ---------------- Contact ---------------- */
export function Contact() {
  const cards = [
    { I: Mail, l: 'Sales Enquiries', v: CONTACT.salesEmail, h: `mailto:${CONTACT.salesEmail}` },
    { I: Mail, l: 'General Contact', v: CONTACT.email, h: `mailto:${CONTACT.email}` },
    { I: Phone, l: 'Call Us', v: CONTACT.phone, h: `tel:+${CONTACT.phoneRaw}` },
    { I: MapPin, l: 'Visit Us', v: CONTACT.city, h: 'https://maps.google.com/?q=Bangalore' },
  ]
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's Start a" accent="Conversation" text="Tell us about your goals and we'll get back to you within 24 hours." />
      <section className="container-x grid gap-10 pb-20 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <div className="card p-8 sm:p-10">
            <h2 className="text-3xl font-bold">Send Us a Message</h2>
            <p className="mb-8 mt-2 text-slate-400">We'll reply within 24 hours.</p>
            <LeadForm dark />
          </div>
        </Reveal>
        <div className="space-y-4">
          {cards.map(({ I, l, v, h }, k) => (
            <Reveal key={l} delay={k * 0.08}>
              <a href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noopener" className="card group flex items-center gap-5 p-6 transition hover:border-brand-500/40">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-500/10 text-brand-400 transition group-hover:bg-brand-500 group-hover:text-white"><I className="h-6 w-6" /></span>
                <span><span className="block text-xs uppercase tracking-widest text-slate-500">{l}</span><span className="text-lg font-semibold">{v}</span></span>
              </a>
            </Reveal>
          ))}
          <Reveal delay={0.3}>
            <div className="card overflow-hidden">
              <iframe title="Bangalore map" className="h-64 w-full grayscale invert-[0.9] hue-rotate-180" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=77.45%2C12.85%2C77.75%2C13.10&layer=mapnik" />
            </div>
          </Reveal>
        </div>
      </section>
      <section className="py-20">
        <div className="container-x mx-auto max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked" accent="Questions" />
          <div className="mt-12"><Accordion items={CONTACT_FAQS} /></div>
        </div>
      </section>
    </>
  )
}

/* ---------------- Careers ---------------- */
export function Careers() {
  const lead = useLead()
  const perks = [
    { I: HeartPulse, t: 'Health & Wellness', d: 'Health insurance and wellness programmes for you and your family.' },
    { I: GraduationCap, t: 'Learning & Growth', d: 'An annual learning budget and clear career paths.' },
    { I: PartyPopper, t: 'Team Culture', d: 'A collaborative environment with regular team events.' },
  ]
  return (
    <>
      <PageHero eyebrow="Join Our Team" title="Careers at" accent="StepStones" text="We're looking for passionate people to grow with us." />
      <section className="container-x grid gap-6 pb-20 md:grid-cols-3">
        {perks.map(({ I, t, d }, k) => (
          <Reveal key={t} delay={k * 0.1}><TiltCard className="h-full p-8"><I className="h-9 w-9 text-brand-500" /><h3 className="mt-5 text-xl font-semibold">{t}</h3><p className="mt-2 text-sm text-slate-400">{d}</p></TiltCard></Reveal>
        ))}
      </section>
      <section className="container-x pb-24">
        <SectionHeading eyebrow="Open Positions" title="Find your" accent="next role" />
        <div className="mx-auto mt-12 max-w-4xl space-y-4">
          {JOBS.map((j, k) => (
            <Reveal key={j.title} delay={k * 0.06}>
              <div className="card group flex flex-col justify-between gap-4 p-6 transition hover:border-brand-500/40 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-semibold transition group-hover:text-brand-400">{j.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-400"><span className="flex items-center gap-1.5"><Briefcase className="h-4 w-4" />{j.dept}</span><span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" />{j.location}</span><span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{j.type}</span></div>
                </div>
                <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Application: ' + j.title)}`} className="btn-ghost shrink-0">Apply <ArrowUpRight className="h-4 w-4" /></a>
              </div>
            </Reveal>
          ))}
          <p className="pt-6 text-center text-slate-400">Don't see a role that fits? <button onClick={() => lead.open()} className="font-semibold text-brand-400 hover:underline">Send us your resume</button></p>
        </div>
      </section>
    </>
  )
}

/* ---------------- Legal & simple pages ---------------- */
const LEGAL: Record<string, { title: string; sections: [string, string][] }> = {
  'privacy-policy': {
    title: 'Privacy Policy',
    sections: [
      ['Information we collect', 'When you contact us or request a consultation we collect the details you provide, such as your name, phone number, email address and project information.'],
      ['How we use it', 'We use your information only to respond to your enquiry, provide our services and, with your consent, send occasional updates. We never sell your data.'],
      ['Sharing', 'We share information only with service providers who help us operate (for example email and messaging platforms), and only as needed to serve you.'],
      ['Your rights', `You can ask us to access, correct or delete your personal data at any time by emailing ${CONTACT.email}.`],
      ['Contact', `Questions about this policy? Write to ${CONTACT.email}.`],
    ],
  },
  'terms-of-service': {
    title: 'Terms of Service',
    sections: [
      ['Using this website', 'By using this website you agree to these terms. Content is provided for general information about our services.'],
      ['Projects', 'Every engagement is governed by a separate proposal or agreement that sets out scope, timelines, fees and ownership.'],
      ['Intellectual property', 'The content, branding and design of this website belong to StepStones Solutions unless stated otherwise.'],
      ['Liability', 'We work hard to keep this site accurate but provide it as-is, without warranties of any kind.'],
      ['Contact', `Questions about these terms? Write to ${CONTACT.email}.`],
    ],
  },
  documents: { title: 'Documentation', sections: [['Client resources', 'Project documentation, brand guidelines and handover material are shared directly with each client through a secure workspace. Need access? Get in touch with your project manager.']] },
  'help-center': { title: 'Help Center', sections: [['How can we help?', `For support on an existing project, email ${CONTACT.email} or call ${CONTACT.phone}. Our team typically responds within one business day.`]] },
  partners: { title: 'Partners', sections: [['Grow together', 'We partner with agencies, freelancers and technology providers to deliver more for our clients. Interested in a partnership? Let us talk.']] },
}

export function Legal({ page }: { page: keyof typeof LEGAL }) {
  const d = LEGAL[page]
  return (
    <>
      <PageHero eyebrow="StepStones" title={d.title} />
      <section className="container-x max-w-3xl space-y-10 pb-24">
        {d.sections.map(([h, t]) => (
          <Reveal key={h}><h2 className="text-2xl font-semibold">{h}</h2><p className="mt-3 leading-relaxed text-slate-400">{t}</p></Reveal>
        ))}
        <Link to="/contact" className="btn-primary">Contact us <ArrowRight className="h-4 w-4" /></Link>
      </section>
    </>
  )
}

export function NotFound() {
  return (
    <PageHero eyebrow="404" title="This stop isn't" accent="on our route" text="The page you're looking for doesn't exist.">
      <Link to="/" className="btn-primary">Back to home <ArrowRight className="h-4 w-4" /></Link>
    </PageHero>
  )
}
