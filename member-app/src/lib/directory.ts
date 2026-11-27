import { supabase } from '../utils/supabase'

// (11.4) Directory paywall. Without Directory access the server nulls the
// paid fields, refuses combined filters (SQLSTATE KCL02) and allows 10
// different profiles a day (KCL01). These errors let screens show the
// right message instead of a generic failure.
export const DIRECTORY_DAILY_LIMIT = 10

export class DirectoryLimitError extends Error {
  readonly kind: 'daily_limit' | 'combined_filters'
  constructor(kind: 'daily_limit' | 'combined_filters', message: string) {
    super(message)
    this.name = 'DirectoryLimitError'
    this.kind = kind
  }
}

function directoryError(error: { code?: string; message: string }): Error {
  if (error.code === 'KCL01') return new DirectoryLimitError('daily_limit', error.message)
  if (error.code === 'KCL02') return new DirectoryLimitError('combined_filters', error.message)
  return error as Error
}

export type DirectoryEntry = {
  id: string
  full_name: string
  gotra: string | null
  native_place: string | null
  current_city: string | null
  current_state: string | null
  member_code: string
  profile_photo_url: string | null
  occupation_type: string | null
  job_title: string | null
  company_name: string | null
  /** (0035) Phase 11.3 paid badge. */
  has_paid_badge: boolean
  /** (0042) Father's name, else mother's, for the "S/O …" line. */
  gender: string | null
  parent_name: string | null
  parent_slot: 'father' | 'mother' | null
  total_count: number
}

export type MemberProfile = {
  id: string
  full_name: string
  gotra: string | null
  native_place: string | null
  current_city: string | null
  current_district: string | null
  current_state: string | null
  member_code: string
  education: string | null
  marital_status: string | null
  mobile_number: string | null
  profile_photo_url: string | null
  occupation_type: string | null
  job_title: string | null
  company_name: string | null
  job_location: string | null
  /** (0035) Phase 11.3 paid badge. */
  has_paid_badge: boolean
}

export type DirectoryFilterOptions = {
  states: string[]
  cities: string[]
  gotras: string[]
  occupations: string[]
}

export async function listDirectory(params: {
  search?: string
  state?: string
  city?: string
  gotra?: string
  occupation?: string
  limit?: number
  offset?: number
}): Promise<DirectoryEntry[]> {
  const { data, error } = await supabase.rpc('list_directory', {
    p_search: params.search || null,
    p_state: params.state || null,
    p_city: params.city || null,
    p_gotra: params.gotra || null,
    p_occupation: params.occupation || null,
    p_limit: params.limit ?? 20,
    p_offset: params.offset ?? 0,
  })

  if (error) throw directoryError(error)
  return data ?? []
}

export async function getMemberProfile(personId: string): Promise<MemberProfile | null> {
  const { data, error } = await supabase.rpc('get_member_profile', {
    p_person_id: personId,
  })

  if (error) throw directoryError(error)
  return data && data.length > 0 ? data[0] : null
}

/** (11.4) Profiles the caller can still open today; null = unlimited. */
export async function getMyDirectoryOpensLeft(): Promise<number | null> {
  const { data, error } = await supabase.rpc('my_directory_opens_left')
  if (error) throw error
  return data ?? null
}

export async function getDirectoryFilterOptions(): Promise<DirectoryFilterOptions> {
  const { data, error } = await supabase.rpc('directory_filter_options')

  if (error) throw error
  const rows = data ?? []
  return {
    states: rows.filter((r) => r.kind === 'state').map((r) => r.value),
    cities: rows.filter((r) => r.kind === 'city').map((r) => r.value),
    gotras: rows.filter((r) => r.kind === 'gotra').map((r) => r.value),
    occupations: rows.filter((r) => r.kind === 'occupation').map((r) => r.value),
  }
}

/** "S/O Father Name" (D/O for women); falls back to the mother's name. */
export function parentLine(entry: {
  gender: string | null
  parent_name: string | null
}): string {
  if (!entry.parent_name) return ''
  const prefix = entry.gender === 'Female' ? 'D/O' : 'S/O'
  return `${prefix} ${entry.parent_name}`
}

/** One-line work summary for cards/profiles: "Job title · Company" for a
 * job, otherwise just the occupation (or nothing if unset). */
export function workLine(entry: {
  occupation_type: string | null
  job_title: string | null
  company_name: string | null
}): string {
  if (entry.occupation_type === 'Job') {
    const job = [entry.job_title, entry.company_name].filter(Boolean).join(' · ')
    return job || 'Job'
  }
  return entry.occupation_type ?? ''
}
