import { createClient } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'

// Publishable (client-side) key. Access is enforced by row level security:
// anyone can read visible rows; only CRM admins (cr_is_admin) can write.
const URL = import.meta.env.VITE_SUPABASE_URL || 'https://kiwyasoqgsydpofaffyp.supabase.co'
const KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_ve3mHAuwhm5Gj5nGAbOnZw_xv1LHgYP'

export const supabase = createClient(URL, KEY, { auth: { persistSession: true, storageKey: 'ss-admin-auth' } })

export const MEDIA_BUCKET = 'website-media'

export type TeamMember = { id: string; name: string; role: string; bio: string; photo_url: string | null; linkedin_url: string | null; sort_order: number; visible: boolean }
export type Testimonial = { id: string; quote: string; name: string; role: string; photo_url: string | null; rating: number; sort_order: number; visible: boolean }
export type Stat = { id: string; value: string; label: string; sort_order: number; visible: boolean }

export type Tables = { website_team: TeamMember; website_testimonials: Testimonial; website_stats: Stat }

/** Loads visible rows for the public site; falls back to the built-in content if the request fails or returns nothing. */
export function usePublicContent<K extends keyof Tables>(table: K, fallback: Tables[K][]) {
  const [rows, setRows] = useState<Tables[K][]>(fallback)
  useEffect(() => {
    let alive = true
    supabase
      .from(table)
      .select('*')
      .eq('visible', true)
      .order('sort_order')
      .then(({ data, error }) => {
        if (alive && !error && data && data.length) setRows(data as Tables[K][])
      })
    return () => { alive = false }
  }, [table])
  return rows
}
