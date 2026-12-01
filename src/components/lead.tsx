import { createContext, useContext, useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ArrowRight, MessageCircle, Mail } from 'lucide-react'
import { CONTACT, SERVICE_OPTIONS } from '../data'

type Ctx = { open: (service?: string) => void }
const LeadCtx = createContext<Ctx>({ open: () => {} })
export const useLead = () => useContext(LeadCtx)

export type Lead = { name: string; phone: string; email: string; service: string; message?: string }

/** No backend: a lead is handed to WhatsApp (primary) or the visitor's mail app. */
export function leadText(l: Lead) {
  return [
    'Hi Stepstones, I would like to discuss a project.',
    `Name: ${l.name}`,
    `Phone: ${l.phone}`,
    `Email: ${l.email}`,
    `Service: ${l.service}`,
    l.message ? `Message: ${l.message}` : '',
  ].filter(Boolean).join('\n')
}
export const whatsappUrl = (text: string) => `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(text)}`
export const mailUrl = (subject: string, body: string) => `mailto:${CONTACT.salesEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

export function LeadForm({ defaultService = '', onDone, dark = false }: { defaultService?: string; onDone?: () => void; dark?: boolean }) {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const submit = (form: HTMLFormElement, via: 'wa' | 'mail') => {
    const f = new FormData(form)
    const l: Lead = { name: String(f.get('name') || '').trim(), phone: String(f.get('phone') || '').trim(), email: String(f.get('email') || '').trim(), service: String(f.get('service') || ''), message: String(f.get('message') || '').trim() }
    if (!l.name || !/^[6-9]\d{9}$/.test(l.phone.replace(/\D/g, '').slice(-10)) || !/^\S+@\S+\.\S+$/.test(l.email) || !l.service) {
      setError('Please fill in your name, a valid 10-digit mobile number, email and service.')
      return
    }
    setError('')
    const text = leadText(l)
    window.open(via === 'wa' ? whatsappUrl(text) : mailUrl(`New enquiry: ${l.service}`, text), '_blank', 'noopener')
    setSent(true)
    onDone && setTimeout(onDone, 2500)
  }
  const input = dark
    ? 'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20'
    : 'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20'
  const label = dark ? 'mb-1.5 block text-sm font-medium text-slate-300' : 'mb-1.5 block text-sm font-medium text-slate-700'
  if (sent)
    return (
      <div className="py-10 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-3xl text-ink-950">✓</motion.div>
        <p className={`mt-5 text-xl font-semibold ${dark ? 'text-white' : 'text-slate-900'}`}>Thank you!</p>
        <p className={dark ? 'mt-2 text-slate-400' : 'mt-2 text-slate-500'}>Send the pre-filled message and our experts will reach out shortly.</p>
      </div>
    )
  return (
    <form onSubmit={(e: FormEvent<HTMLFormElement>) => { e.preventDefault(); submit(e.currentTarget, 'wa') }} className="space-y-4" noValidate>
      <div>
        <label className={label}>Full Name <span className="text-amber-500">*</span></label>
        <input name="name" className={input} placeholder="Enter your full name" autoComplete="name" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label}>Mobile Number <span className="text-amber-500">*</span></label>
          <input name="phone" inputMode="tel" className={input} placeholder="10-digit mobile number" autoComplete="tel" />
        </div>
        <div>
          <label className={label}>Email ID <span className="text-amber-500">*</span></label>
          <input name="email" type="email" className={input} placeholder="you@company.com" autoComplete="email" />
        </div>
      </div>
      <div>
        <label className={label}>Service Required <span className="text-amber-500">*</span></label>
        <select name="service" defaultValue={defaultService} className={input}>
          <option value="" disabled>Select a service</option>
          {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label className={label}>Message</label>
        <textarea name="message" rows={3} className={input} placeholder="Tell us a little about your project" />
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <button type="submit" className="btn-primary w-full py-3.5">
        <MessageCircle className="h-5 w-5" /> Get Started on WhatsApp <ArrowRight className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={(e) => submit(e.currentTarget.form!, 'mail')}
        className={`flex w-full items-center justify-center gap-2 text-sm font-medium ${dark ? 'text-slate-400 hover:text-amber-400' : 'text-slate-500 hover:text-amber-600'}`}
      >
        <Mail className="h-4 w-4" /> or send by email
      </button>
      <p className={`text-center text-xs ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
        By submitting, you agree to our <a href="/privacy-policy" className="text-amber-500 hover:underline">Privacy Policy</a> and consent to being contacted.
      </p>
    </form>
  )
}

export function LeadProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false)
  const [service, setService] = useState('')
  useEffect(() => {
    // Auto-open once per session after the visitor has looked around a bit.
    let shown = false
    try { shown = sessionStorage.getItem('ss_lead') === '1' } catch { /* ignore */ }
    if (shown) return
    const t = setTimeout(() => {
      setOpen(true)
      try { sessionStorage.setItem('ss_lead', '1') } catch { /* ignore */ }
    }, 25000)
    return () => clearTimeout(t)
  }, [])
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])
  return (
    <LeadCtx.Provider value={{ open: (s = '') => { setService(s); setOpen(true) } }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-ink-950/70 p-4 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div
              role="dialog" aria-modal="true" aria-label="Start your project"
              className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
              initial={{ y: 60, scale: 0.95, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 40, scale: 0.97, opacity: 0 }}
              transition={{ type: 'spring', damping: 22, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />
              <button onClick={() => setOpen(false)} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-500 transition hover:rotate-90 hover:bg-slate-200" aria-label="Close">
                <X className="h-4 w-4" />
              </button>
              <h3 className="text-center font-display text-3xl font-bold text-slate-900">
                Let's Build Something <span className="block bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent">Amazing Together</span>
              </h3>
              <p className="mb-6 mt-2 text-center text-slate-500">Share your details and our experts will reach out shortly.</p>
              <LeadForm key={service} defaultService={service} onDone={() => setOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LeadCtx.Provider>
  )
}
