import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import type { Session } from '@supabase/supabase-js'
import {
  ArrowDown, ArrowUp, BarChart3, Camera, Eye, EyeOff, ExternalLink, Loader2, LogOut, MessageSquareQuote,
  Pencil, Plus, Star, Trash2, Users, X, CheckCircle2, AlertTriangle,
} from 'lucide-react'
import { MEDIA_BUCKET, supabase, type Tables } from '../lib/supabase'

/* ------------------------------------------------------------------ config */

type Field =
  | { key: string; label: string; type: 'text' | 'url'; required?: boolean; max?: number; placeholder?: string; hint?: string }
  | { key: string; label: string; type: 'textarea'; required?: boolean; max?: number; placeholder?: string }
  | { key: string; label: string; type: 'rating' }
  | { key: string; label: string; type: 'photo' }

type Section = {
  table: keyof Tables
  label: string
  singular: string
  icon: typeof Users
  page: string
  fields: Field[]
  title: (r: Row) => string
  subtitle: (r: Row) => string
  hasPhoto: boolean
}

type Row = Record<string, unknown> & { id: string; sort_order: number; visible: boolean }

const SECTIONS: Section[] = [
  {
    table: 'website_team', label: 'Team', singular: 'team member', icon: Users, page: '/about/team', hasPhoto: true,
    title: (r) => String(r.name), subtitle: (r) => String(r.role || ''),
    fields: [
      { key: 'photo_url', label: 'Photo', type: 'photo' },
      { key: 'name', label: 'Name', type: 'text', required: true, max: 120, placeholder: 'Full name' },
      { key: 'role', label: 'Role', type: 'text', max: 120, placeholder: 'e.g. Lead Developer' },
      { key: 'bio', label: 'Short bio', type: 'textarea', max: 600, placeholder: 'One or two lines about them' },
      { key: 'linkedin_url', label: 'LinkedIn URL', type: 'url', placeholder: 'https://www.linkedin.com/in/…', hint: 'Optional. Shows a LinkedIn link on their card.' },
    ],
  },
  {
    table: 'website_testimonials', label: 'Testimonials', singular: 'testimonial', icon: MessageSquareQuote, page: '/', hasPhoto: true,
    title: (r) => String(r.name), subtitle: (r) => `“${String(r.quote).slice(0, 90)}${String(r.quote).length > 90 ? '…' : ''}”`,
    fields: [
      { key: 'photo_url', label: 'Photo', type: 'photo' },
      { key: 'quote', label: 'Quote', type: 'textarea', required: true, max: 1200, placeholder: 'What the client said' },
      { key: 'name', label: 'Client name', type: 'text', required: true, max: 120 },
      { key: 'role', label: 'Role & company', type: 'text', max: 160, placeholder: 'e.g. Founder, GreenLife Organics' },
      { key: 'rating', label: 'Rating', type: 'rating' },
    ],
  },
  {
    table: 'website_stats', label: 'Stats', singular: 'stat', icon: BarChart3, page: '/', hasPhoto: false,
    title: (r) => String(r.value), subtitle: (r) => String(r.label),
    fields: [
      { key: 'value', label: 'Number', type: 'text', required: true, max: 20, placeholder: 'e.g. 1,350+', hint: 'Digits with optional commas, a prefix like ₹ and a suffix like + or %. It counts up on the homepage.' },
      { key: 'label', label: 'Label', type: 'text', required: true, max: 60, placeholder: 'e.g. Campaigns Run' },
    ],
  },
]

const STAT_RE = /^[^0-9]{0,3}[0-9][0-9,.]*[^0-9]{0,4}$/

/* ------------------------------------------------------------------ helpers */

type Toast = { id: number; kind: 'ok' | 'err'; text: string }
let toastSeq = 0

async function resizeToWebp(file: File, max = 640): Promise<Blob> {
  const bmp = await createImageBitmap(file)
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height))
  const w = Math.round(bmp.width * scale)
  const h = Math.round(bmp.height * scale)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  canvas.getContext('2d')!.drawImage(bmp, 0, 0, w, h)
  const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/webp', 0.86))
  if (!blob) throw new Error('Could not process that image')
  return blob
}

/** Path inside our bucket for a public URL we created, or null for anything else. */
function mediaPath(url: unknown): string | null {
  if (typeof url !== 'string') return null
  const marker = `/storage/v1/object/public/${MEDIA_BUCKET}/`
  const i = url.indexOf(marker)
  return i === -1 ? null : decodeURIComponent(url.slice(i + marker.length))
}

function initials(name: string) {
  return name.split(' ').filter(Boolean).map((p) => p[0]).join('').slice(0, 2).toUpperCase()
}

const inputCls = 'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-white placeholder:text-slate-500 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'

/* ------------------------------------------------------------------ root */

export default function Admin() {
  const [session, setSession] = useState<Session | null>(null)
  const [ready, setReady] = useState(false)
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null)

  useEffect(() => {
    document.title = 'Admin · StepStones Solutions'
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true) })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => { sub.subscription.unsubscribe(); meta.remove() }
  }, [])

  useEffect(() => {
    if (!session) { setIsAdmin(null); return }
    supabase.rpc('cr_is_admin').then(({ data, error }) => setIsAdmin(!error && data === true))
  }, [session])

  if (!ready || (session && isAdmin === null))
    return <Centered><Loader2 className="h-8 w-8 animate-spin text-brand-400" /></Centered>
  if (!session) return <Login />
  if (!isAdmin)
    return (
      <Centered>
        <div className="card max-w-md p-8 text-center">
          <AlertTriangle className="mx-auto h-10 w-10 text-amber-400" />
          <h1 className="mt-4 text-2xl font-bold">No admin access</h1>
          <p className="mt-2 text-slate-400">{session.user.email} is signed in, but it isn't an admin account. Sign in with the CRM admin account to edit the website.</p>
          <button onClick={() => supabase.auth.signOut()} className="btn-primary mt-6">Sign out</button>
        </div>
      </Centered>
    )
  return <Dashboard email={session.user.email ?? ''} />
}

function Centered({ children }: { children: ReactNode }) {
  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-ink-900 px-4">
      <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-600/20 blur-[120px]" />
      <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-brand-400/10 blur-[120px]" />
      <div className="relative w-full max-w-md">{children}</div>
    </div>
  )
}

/* ------------------------------------------------------------------ login */

function Login() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [mode, setMode] = useState<'login' | 'reset'>('login')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const email = String(f.get('email') || '').trim()
    setBusy(true); setError(''); setNotice('')
    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password: String(f.get('password') || '') })
      if (error) setError(error.message === 'Invalid login credentials' ? 'Wrong email or password.' : error.message)
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/admin` })
      if (error) setError(error.message)
      else setNotice('If that email has an account, a reset link is on its way.')
    }
    setBusy(false)
  }

  return (
    <Centered>
      <div className="card p-8 sm:p-10">
        <img src="/brand/header-light.png" alt="StepStones Solutions" className="mx-auto h-11 w-auto" />
        <h1 className="mt-8 text-center text-2xl font-bold">{mode === 'login' ? 'Website admin' : 'Reset password'}</h1>
        <p className="mt-1 text-center text-sm text-slate-400">{mode === 'login' ? 'Sign in with your CRM admin account.' : 'We will email you a reset link.'}</p>
        <form onSubmit={submit} className="mt-8 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">Email</label>
            <input name="email" type="email" required autoComplete="username" className={inputCls} />
          </div>
          {mode === 'login' && (
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-300">Password</label>
              <input name="password" type="password" required autoComplete="current-password" className={inputCls} />
            </div>
          )}
          {error && <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</p>}
          {notice && <p className="rounded-lg bg-brand-500/10 px-3 py-2 text-sm text-brand-300">{notice}</p>}
          <button disabled={busy} className="btn-primary w-full disabled:opacity-60">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}{mode === 'login' ? 'Sign in' : 'Send reset link'}
          </button>
        </form>
        <button onClick={() => { setMode(mode === 'login' ? 'reset' : 'login'); setError(''); setNotice('') }} className="mt-5 w-full text-center text-sm text-slate-400 hover:text-brand-400">
          {mode === 'login' ? 'Forgot password?' : '← Back to sign in'}
        </button>
      </div>
      <p className="mt-6 text-center text-sm text-slate-500"><Link to="/" className="hover:text-brand-400">← Back to stepstones.in</Link></p>
    </Centered>
  )
}

/* ------------------------------------------------------------------ dashboard */

function Dashboard({ email }: { email: string }) {
  const [tab, setTab] = useState<Section['table']>('website_team')
  const [toasts, setToasts] = useState<Toast[]>([])
  const toast = useCallback((kind: Toast['kind'], text: string) => {
    const id = ++toastSeq
    setToasts((t) => [...t, { id, kind, text }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500)
  }, [])
  const section = SECTIONS.find((s) => s.table === tab)!

  return (
    <div className="min-h-screen bg-ink-900 lg:flex">
      <aside className="border-b border-white/5 bg-ink-950/80 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between p-5 lg:block">
          <img src="/brand/header-light.png" alt="StepStones Solutions" className="h-9 w-auto" />
          <p className="hidden text-xs uppercase tracking-[0.25em] text-slate-500 lg:mt-3 lg:block">Website admin</p>
          <button onClick={() => supabase.auth.signOut()} className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-400 lg:hidden" aria-label="Sign out"><LogOut className="h-4 w-4" /></button>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:px-3 lg:pb-0">
          {SECTIONS.map((s) => (
            <button key={s.table} onClick={() => setTab(s.table)} className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${tab === s.table ? 'bg-brand-gradient text-white shadow-[0_8px_30px_-10px_rgba(14,165,233,0.7)]' : 'text-slate-300 hover:bg-white/5'}`}>
              <s.icon className="h-4 w-4" />{s.label}
            </button>
          ))}
        </nav>
        <div className="hidden lg:absolute lg:inset-x-0 lg:bottom-0 lg:block lg:space-y-2 lg:p-5">
          <a href="/" target="_blank" rel="noopener" className="flex items-center gap-2 text-sm text-slate-400 hover:text-brand-400"><ExternalLink className="h-4 w-4" />View website</a>
          <p className="truncate text-xs text-slate-500" title={email}>{email}</p>
          <button onClick={() => supabase.auth.signOut()} className="flex items-center gap-2 text-sm text-slate-400 hover:text-red-300"><LogOut className="h-4 w-4" />Sign out</button>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-4 sm:p-8">
        <SectionManager key={section.table} section={section} toast={toast} />
      </main>
      <div className="fixed bottom-4 right-4 z-[90] space-y-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 40 }} className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm shadow-xl backdrop-blur ${t.kind === 'ok' ? 'border-brand-400/30 bg-ink-800/90 text-brand-300' : 'border-red-400/30 bg-red-950/80 text-red-200'}`}>
              {t.kind === 'ok' ? <CheckCircle2 className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}{t.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ list */

function SectionManager({ section, toast }: { section: Section; toast: (k: Toast['kind'], t: string) => void }) {
  const [rows, setRows] = useState<Row[] | null>(null)
  const [editing, setEditing] = useState<Row | 'new' | null>(null)
  const [confirmDel, setConfirmDel] = useState<Row | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)

  const load = useCallback(async () => {
    const { data, error } = await supabase.from(section.table).select('*').order('sort_order').order('created_at')
    if (error) toast('err', error.message)
    else setRows(data as unknown as Row[])
  }, [section.table, toast])
  useEffect(() => { load() }, [load])

  const move = async (index: number, dir: -1 | 1) => {
    if (!rows) return
    const j = index + dir
    if (j < 0 || j >= rows.length) return
    const next = [...rows]
    ;[next[index], next[j]] = [next[j], next[index]]
    const renumbered = next.map((r, k) => ({ ...r, sort_order: k + 1 }))
    setRows(renumbered)
    const changed = renumbered.filter((r, k) => rows.findIndex((o) => o.id === r.id) !== k || r.sort_order !== rows.find((o) => o.id === r.id)!.sort_order)
    const results = await Promise.all(changed.map((r) => supabase.from(section.table).update({ sort_order: r.sort_order }).eq('id', r.id)))
    const err = results.find((r) => r.error)?.error
    if (err) { toast('err', err.message); load() }
  }

  const toggleVisible = async (r: Row) => {
    setBusyId(r.id)
    const { error } = await supabase.from(section.table).update({ visible: !r.visible }).eq('id', r.id)
    setBusyId(null)
    if (error) return toast('err', error.message)
    setRows((rs) => rs!.map((x) => (x.id === r.id ? { ...x, visible: !r.visible } : x)))
    toast('ok', r.visible ? 'Hidden from the website' : 'Now showing on the website')
  }

  const remove = async (r: Row) => {
    setBusyId(r.id)
    const { error } = await supabase.from(section.table).delete().eq('id', r.id)
    if (!error) {
      const p = mediaPath(r.photo_url)
      if (p) await supabase.storage.from(MEDIA_BUCKET).remove([p])
    }
    setBusyId(null)
    setConfirmDel(null)
    if (error) return toast('err', error.message)
    setRows((rs) => rs!.filter((x) => x.id !== r.id))
    toast('ok', `Deleted ${section.title(r)}`)
  }

  const visibleCount = rows?.filter((r) => r.visible).length ?? 0

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">{section.label}</h1>
          <p className="mt-1 text-sm text-slate-400">
            {rows ? `${rows.length} total · ${visibleCount} showing on the website` : 'Loading…'} ·{' '}
            <a href={section.page} target="_blank" rel="noopener" className="text-brand-400 hover:underline">see it live</a>
          </p>
        </div>
        <button onClick={() => setEditing('new')} className="btn-primary"><Plus className="h-4 w-4" />Add {section.singular}</button>
      </div>

      {!rows ? (
        <div className="mt-16 grid place-items-center"><Loader2 className="h-8 w-8 animate-spin text-brand-400" /></div>
      ) : rows.length === 0 ? (
        <div className="card mt-8 p-12 text-center text-slate-400">Nothing here yet. Add your first {section.singular}.</div>
      ) : (
        <ul className="mt-8 space-y-3">
          <AnimatePresence initial={false}>
            {rows.map((r, i) => (
              <motion.li key={r.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -30 }} className={`card flex items-center gap-4 p-4 ${r.visible ? '' : 'opacity-55'}`}>
                <div className="flex flex-col">
                  <button onClick={() => move(i, -1)} disabled={i === 0} className="rounded p-1 text-slate-500 hover:text-brand-400 disabled:opacity-20" aria-label="Move up"><ArrowUp className="h-4 w-4" /></button>
                  <button onClick={() => move(i, 1)} disabled={i === rows.length - 1} className="rounded p-1 text-slate-500 hover:text-brand-400 disabled:opacity-20" aria-label="Move down"><ArrowDown className="h-4 w-4" /></button>
                </div>
                {section.hasPhoto ? (
                  r.photo_url ? <img src={String(r.photo_url)} alt="" className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-brand-500/30" />
                    : <span className="bg-brand-gradient grid h-14 w-14 shrink-0 place-items-center rounded-full font-display font-bold text-white">{initials(String(r.name))}</span>
                ) : (
                  <span className="text-gradient w-36 shrink-0 font-display text-2xl font-black">{String(r.value)}</span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-white">{section.hasPhoto ? section.title(r) : section.subtitle(r)}</p>
                  {section.hasPhoto && <p className="truncate text-sm text-slate-400">{section.subtitle(r)}</p>}
                  {!r.visible && <span className="mt-1 inline-block rounded-full bg-white/5 px-2 py-0.5 text-[11px] uppercase tracking-wider text-slate-400">Hidden</span>}
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <IconBtn label={r.visible ? 'Hide from website' : 'Show on website'} onClick={() => toggleVisible(r)} busy={busyId === r.id}>{r.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}</IconBtn>
                  <IconBtn label="Edit" onClick={() => setEditing(r)}><Pencil className="h-4 w-4" /></IconBtn>
                  <IconBtn label="Delete" danger onClick={() => setConfirmDel(r)}><Trash2 className="h-4 w-4" /></IconBtn>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <AnimatePresence>
        {editing && (
          <Editor
            section={section}
            row={editing === 'new' ? null : editing}
            nextOrder={(rows?.reduce((m, r) => Math.max(m, r.sort_order), 0) ?? 0) + 1}
            onClose={() => setEditing(null)}
            onSaved={(msg) => { setEditing(null); toast('ok', msg); load() }}
            onError={(m) => toast('err', m)}
          />
        )}
        {confirmDel && (
          <Modal onClose={() => setConfirmDel(null)} title={`Delete ${section.singular}?`}>
            <p className="text-slate-300">“{section.title(confirmDel)}” will be removed from the website permanently{confirmDel.photo_url ? ', along with its photo' : ''}. This can't be undone. To take it off the site temporarily, hide it instead.</p>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setConfirmDel(null)} className="btn-ghost py-2.5">Cancel</button>
              <button onClick={() => remove(confirmDel)} disabled={busyId === confirmDel.id} className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-500 disabled:opacity-60">
                {busyId === confirmDel.id && <Loader2 className="h-4 w-4 animate-spin" />}Delete
              </button>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  )
}

function IconBtn({ children, label, onClick, danger, busy }: { children: ReactNode; label: string; onClick: () => void; danger?: boolean; busy?: boolean }) {
  return (
    <button onClick={onClick} disabled={busy} title={label} aria-label={label} className={`grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-400 transition disabled:opacity-50 ${danger ? 'hover:border-red-400/50 hover:text-red-300' : 'hover:border-brand-500/50 hover:text-brand-400'}`}>
      {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : children}
    </button>
  )
}

function Modal({ children, title, onClose, wide }: { children: ReactNode; title: string; onClose: () => void; wide?: boolean }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <motion.div className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-ink-950/75 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label={title} onMouseDown={(e) => e.stopPropagation()} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className={`border-gradient relative w-full ${wide ? 'max-w-xl' : 'max-w-md'} rounded-3xl p-6 shadow-2xl sm:p-8`}>
        <button onClick={onClose} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-slate-400 hover:bg-white/5" aria-label="Close"><X className="h-4 w-4" /></button>
        <h2 className="mb-6 pr-10 text-xl font-bold">{title}</h2>
        {children}
      </motion.div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ editor */

function Editor({ section, row, nextOrder, onClose, onSaved, onError }: {
  section: Section; row: Row | null; nextOrder: number; onClose: () => void; onSaved: (msg: string) => void; onError: (m: string) => void
}) {
  const initial = useMemo(() => {
    const v: Record<string, unknown> = { visible: true, rating: 5 }
    for (const f of section.fields) v[f.key] = row?.[f.key] ?? (f.type === 'rating' ? 5 : f.type === 'photo' ? null : '')
    if (row) v.visible = row.visible
    return v
  }, [row, section.fields])
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const uploaded = useRef<string[]>([]) // photos uploaded during this edit, cleaned up if not kept
  const set = (k: string, v: unknown) => setValues((s) => ({ ...s, [k]: v }))

  const validate = () => {
    const e: Record<string, string> = {}
    for (const f of section.fields) {
      const v = values[f.key]
      if ('required' in f && f.required && !String(v ?? '').trim()) e[f.key] = 'Required'
      if (f.type === 'url' && v && !/^https?:\/\/\S+$/i.test(String(v))) e[f.key] = 'Must start with https://'
    }
    if (section.table === 'website_stats' && values.value && !STAT_RE.test(String(values.value).trim())) e.value = 'Use a number like 1,350+ or 99% or ₹5Cr+'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const cleanupUnused = async (keep: unknown) => {
    const drop = uploaded.current.filter((p) => p !== mediaPath(keep))
    if (drop.length) await supabase.storage.from(MEDIA_BUCKET).remove(drop)
  }

  const close = async () => { await cleanupUnused(row?.photo_url ?? null); onClose() }

  const save = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSaving(true)
    const payload: Record<string, unknown> = { visible: values.visible }
    for (const f of section.fields) {
      const v = values[f.key]
      payload[f.key] = typeof v === 'string' ? v.trim() || (f.type === 'url' || f.type === 'photo' ? null : '') : v
    }
    const res = row
      ? await supabase.from(section.table).update(payload).eq('id', row.id)
      : await supabase.from(section.table).insert({ ...payload, sort_order: nextOrder })
    setSaving(false)
    if (res.error) return onError(res.error.message)
    await cleanupUnused(payload.photo_url)
    // Replaced photo: remove the old file from storage.
    const oldPath = mediaPath(row?.photo_url)
    if (oldPath && oldPath !== mediaPath(payload.photo_url)) await supabase.storage.from(MEDIA_BUCKET).remove([oldPath])
    onSaved(row ? 'Saved' : `Added ${section.singular}`)
  }

  const upload = async (file: File) => {
    if (!/^image\//.test(file.type)) return onError('Please choose an image file')
    setUploading(true)
    try {
      const blob = await resizeToWebp(file)
      const path = `${section.table.replace('website_', '')}/${crypto.randomUUID()}.webp`
      const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, blob, { contentType: 'image/webp', cacheControl: '31536000' })
      if (error) throw error
      uploaded.current.push(path)
      set('photo_url', supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl)
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Upload failed')
    }
    setUploading(false)
  }

  return (
    <Modal onClose={close} title={row ? `Edit ${section.singular}` : `Add ${section.singular}`} wide>
      <form onSubmit={save} className="space-y-4" noValidate>
        {section.fields.map((f) => (
          <div key={f.key}>
            {f.type === 'photo' ? (
              <PhotoField url={values.photo_url as string | null} name={String(values.name || '')} uploading={uploading} onFile={upload} onClear={() => set('photo_url', null)} />
            ) : (
              <>
                <label className="mb-1.5 flex justify-between text-sm font-medium text-slate-300">
                  <span>{f.label}{'required' in f && f.required && <span className="text-brand-400"> *</span>}</span>
                  {'max' in f && f.max && f.type !== 'text' && <span className="text-xs text-slate-500">{String(values[f.key] ?? '').length}/{f.max}</span>}
                </label>
                {f.type === 'textarea' ? (
                  <textarea rows={4} maxLength={f.max} placeholder={f.placeholder} value={String(values[f.key] ?? '')} onChange={(e) => set(f.key, e.target.value)} className={inputCls} />
                ) : f.type === 'rating' ? (
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button type="button" key={n} onClick={() => set('rating', n)} aria-label={`${n} stars`} className="p-1 text-brand-400">
                        <Star className={`h-6 w-6 ${n <= Number(values.rating) ? 'fill-current' : 'opacity-30'}`} />
                      </button>
                    ))}
                  </div>
                ) : (
                  <input type={f.type === 'url' ? 'url' : 'text'} maxLength={f.max} placeholder={f.placeholder} value={String(values[f.key] ?? '')} onChange={(e) => set(f.key, e.target.value)} className={inputCls} />
                )}
                {'hint' in f && f.hint && !errors[f.key] && <p className="mt-1 text-xs text-slate-500">{f.hint}</p>}
              </>
            )}
            {errors[f.key] && <p className="mt-1 text-xs text-red-300">{errors[f.key]}</p>}
          </div>
        ))}
        <label className="flex cursor-pointer items-center gap-3 pt-2 text-sm text-slate-300">
          <input type="checkbox" checked={Boolean(values.visible)} onChange={(e) => set('visible', e.target.checked)} className="h-4 w-4 accent-sky-500" />
          Show on the website
        </label>
        <div className="flex justify-end gap-3 pt-4">
          <button type="button" onClick={close} className="btn-ghost py-2.5">Cancel</button>
          <button disabled={saving || uploading} className="btn-primary py-2.5 disabled:opacity-60">{saving && <Loader2 className="h-4 w-4 animate-spin" />}{row ? 'Save changes' : 'Add'}</button>
        </div>
      </form>
    </Modal>
  )
}

function PhotoField({ url, name, uploading, onFile, onClear }: { url: string | null; name: string; uploading: boolean; onFile: (f: File) => void; onClear: () => void }) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <div className="flex items-center gap-5">
      <button type="button" onClick={() => input.current?.click()} className="group relative h-24 w-24 shrink-0 overflow-hidden rounded-full ring-2 ring-brand-500/30" aria-label="Upload photo">
        {url ? <img src={url} alt="" className="h-full w-full object-cover" /> : <span className="bg-brand-gradient grid h-full w-full place-items-center font-display text-2xl font-bold text-white">{initials(name) || '?'}</span>}
        <span className="absolute inset-0 grid place-items-center bg-ink-950/60 opacity-0 transition group-hover:opacity-100">
          {uploading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Camera className="h-6 w-6" />}
        </span>
        {uploading && <span className="absolute inset-0 grid place-items-center bg-ink-950/60"><Loader2 className="h-6 w-6 animate-spin" /></span>}
      </button>
      <div className="text-sm">
        <p className="font-medium text-slate-300">Photo</p>
        <p className="text-slate-500">Square photos work best. Resized automatically.</p>
        <div className="mt-2 flex gap-3">
          <button type="button" onClick={() => input.current?.click()} className="font-semibold text-brand-400 hover:underline">{url ? 'Replace' : 'Upload'}</button>
          {url && <button type="button" onClick={onClear} className="text-slate-400 hover:text-red-300">Remove</button>}
        </div>
      </div>
      <input ref={input} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = '' }} />
    </div>
  )
}
