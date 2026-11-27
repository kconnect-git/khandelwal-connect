export type Person = {
  id: string
  auth_user_id: string | null
  // full_name is derived from the three parts by the people_sync_full_name
  // trigger (0017) -- it's the display column every reader uses; the
  // parts are what the Profile page edits.
  full_name: string
  first_name: string | null
  middle_name: string | null
  last_name: string | null
  gender: string | null
  dob: string | null
  gotra: string | null
  native_place: string | null
  current_district: string | null
  current_state: string | null
  state_code: string | null
  member_code: string | null
  current_city: string | null
  home_address: string | null
  marital_status: string | null
  education: string | null
  profile_photo_url: string | null
  mobile_number: string | null
  // Father/mother/spouse/maternal uncle/spouse's parents moved to the
  // family_relations table (post-3b). The 30 columns these replaced
  // (father_id, father_name, father_member_code, ... x6 slots) still
  // physically exist on this row as frozen historical data -- nothing
  // writes to them anymore -- but are deliberately left off this type so
  // nothing in the app reads stale values through Person. Use
  // getFamilyRelations()/getFamilyNameCompletionFlags() in
  // lib/familyDetails.ts instead.
  occupation_type: string | null
  job_title: string | null
  company_name: string | null
  job_location: string | null
  // Phase 3c (0017): Profile tabs. All never exposed to other members.
  blood_group: string | null
  secondary_email: string | null
  secondary_mobile: string | null
  residence_phone: string | null
  birth_place: string | null
  address_line2: string | null
  address_line3: string | null
  pincode: string | null
  date_of_marriage: string | null
  // (0019) The approval gate. member_status -- not member_code -- decides
  // whether this person can see anything beyond their own profile.
  // admin_message holds either the "more info needed" text or the rejection
  // reason; which one is implied by member_status. The five review columns
  // are read-only from the client (people_protect_review_columns trigger);
  // hide_mobile is the one the member sets themselves.
  member_status: MemberStatus
  admin_message: string | null
  submitted_at: string | null
  reviewed_by: string | null
  reviewed_at: string | null
  hide_mobile: boolean
  created_at: string
  updated_at: string
}

export type MemberStatus = 'onboarding' | 'pending' | 'info_requested' | 'approved' | 'rejected'

export type AdminRoleName = 'super_admin' | 'moderator'

/** One row of the Phase 5a admin member queue (admin_list_members). */
export type AdminMemberRow = {
  id: string
  full_name: string
  profile_photo_url: string | null
  member_code: string | null
  email: string | null
  mobile_number: string | null
  gotra: string | null
  native_place: string | null
  current_city: string | null
  current_state: string | null
  member_status: MemberStatus
  admin_message: string | null
  submitted_at: string | null
  reviewed_at: string | null
  created_at: string
  total_count: number
}

export type ChildRow = {
  id: string
  parent_person_id: string
  child_name: string
  child_member_code: string | null
  child_id: string | null
  child_mobile_number: string | null
  child_dob: string | null
  relation: string | null
  education: string | null
  profession: string | null
  marital_status: string | null
  spouse_name: string | null
  blood_group: string | null
  created_at: string
  updated_at: string
}

export type FamilyRelationSlot =
  | 'father'
  | 'mother'
  | 'spouse'
  | 'maternal_uncle'
  | 'spouse_father'
  | 'spouse_mother'

export type FamilyRelationRow = {
  id: string
  person_id: string
  slot: FamilyRelationSlot
  related_name: string | null
  related_member_code: string | null
  related_id: string | null
  mobile_number: string | null
  dob: string | null
  // Generic columns (0017), only rendered on the spouse card.
  email: string | null
  profession: string | null
  blood_group: string | null
  created_at: string
  updated_at: string
}

export type BusinessRow = {
  id: string
  owner_id: string
  name: string
  category: string | null
  description: string | null
  city: string | null
  state: string | null
  contact_phone: string | null
  website: string | null
  logo_url: string | null
  brand_name: string | null
  address_line1: string | null
  address_line2: string | null
  business_email: string | null
  primary_product: string | null
  business_type: string | null
  facebook_url: string | null
  instagram_url: string | null
  linkedin_url: string | null
  youtube_url: string | null
  // (0021) Admin moderation. Read-only from the client (trigger-protected);
  // the owner still sees a hidden listing, other members don't.
  is_hidden: boolean
  hidden_reason: string | null
  hidden_by: string | null
  hidden_at: string | null
  // (0027) Admin-set "Verified". Read-only from the client, same trigger.
  is_verified: boolean
  verified_by: string | null
  verified_at: string | null
  // (0028) Shown as chips. Replaces primary_product, which is no longer
  // edited or read (the column stays until a later cleanup).
  products: string[]
  // (0029) BUSINESS_ROLE_OPTIONS; and when show_phone is false the
  // member-facing RPCs return a null contact_phone.
  owner_role: string | null
  show_phone: boolean
  // (0030) Listing approval. Read-only from the client (trigger-protected);
  // members only see approved listings. review_note is for the owner.
  review_status: BusinessReviewStatus
  review_note: string | null
  reviewed_by: string | null
  reviewed_at: string | null
  submitted_at: string | null
  created_at: string
  updated_at: string
}

/** (0030) */
export type BusinessReviewStatus = 'pending' | 'approved' | 'changes_requested' | 'rejected'

// ================================================================
// Phase 5b-1 (0020): admin console
// ================================================================

/** One row of the console's members table (admin_search_members). */
export type AdminSearchMemberRow = AdminMemberRow & { occupation_type: string | null }

/** Filters shared by admin_search_members and admin_export_members. */
export type AdminMemberFilters = {
  status?: MemberStatus | null
  search?: string
  state?: string | null
  city?: string | null
  gotra?: string | null
  occupation?: string | null
}

/** One CSV row (admin_export_members). */
export type AdminMemberExportRow = {
  member_code: string | null
  member_status: MemberStatus
  first_name: string | null
  middle_name: string | null
  last_name: string | null
  full_name: string
  gender: string | null
  dob: string | null
  email: string | null
  mobile_number: string | null
  gotra: string | null
  native_place: string | null
  current_city: string | null
  current_district: string | null
  current_state: string | null
  occupation_type: string | null
  job_title: string | null
  company_name: string | null
  marital_status: string | null
  education: string | null
  submitted_at: string | null
  reviewed_at: string | null
  created_at: string
}

/** admin_get_member: the whole people row plus what the detail screen joins
 *  in. Typed as Person, but the jsonb also carries the frozen pre-3b
 *  relation columns -- nothing should read those. */
export type AdminMemberDetail = Person & {
  email: string | null
  reviewed_by_name: string | null
  family_relations: FamilyRelationRow[]
  children: ChildRow[]
  businesses: BusinessRow[]
}

export type AuditLogRow = {
  id: string
  created_at: string
  action: string
  target_type: string | null
  target_id: string | null
  /** Person name / event title / business name, or null if since deleted. */
  target_label: string | null
  notes: string | null
  admin_person_id: string | null
  admin_name: string | null
  total_count: number
}

export type AdminOverviewStats = {
  members_by_status: Partial<Record<MemberStatus, number>>
  signups_7d: number
  signups_30d: number
  events_pending: number
  events_upcoming: number
  businesses: number
  /** (0021) */
  businesses_hidden: number
  /** (0022) published and not expired */
  notices_active: number
  /** (0023) */
  matrimony_pending: number
  matrimony_approved: number
  /** (0025) */
  matrimony_reports_open: number
  /** (0028) */
  business_reports_open: number
  /** (0030) */
  businesses_pending: number
  /** (0034) */
  access_requests_open: number
}

// ================================================================
// Phase 5c (0022): notices
// ================================================================

export type NoticeStatus = 'draft' | 'published' | 'withdrawn'

/** OR within a list, AND across lists; an empty list = no restriction. */
export type NoticeAudience = {
  states: string[]
  cities: string[]
  gotras: string[]
  occupations: string[]
}

/** One row of list_my_notices. */
export type MemberNoticeRow = {
  id: string
  title: string
  body: string
  published_at: string
  expires_at: string | null
  is_active: boolean
  is_read: boolean
  total_count: number
}

/** One row of admin_list_notices. */
export type AdminNoticeRow = {
  id: string
  title: string
  body: string
  audience_states: string[]
  audience_cities: string[]
  audience_gotras: string[]
  audience_occupations: string[]
  status: NoticeStatus
  expires_at: string | null
  published_at: string | null
  withdrawn_at: string | null
  created_at: string
  updated_at: string
  created_by_name: string | null
  published_by_name: string | null
  /** Approved members the audience matches right now. */
  reach_count: number
  read_count: number
  total_count: number
}

// ================================================================
// Phase 6a (0023): matrimony profiles
// ================================================================

export type MatrimonyStatus =
  | 'draft'
  | 'pending'
  | 'changes_requested'
  | 'approved'
  | 'rejected'
  /** (0025) owner, out of browse */
  | 'paused'
  /** (0025) admin, with a reason in review_note */
  | 'hidden'

/** A matrimony_profiles row. The opt-in fields (diet ... nakshatra) are
 *  null when the member chose not to disclose them. */
export type MatrimonyProfileRow = {
  id: string
  person_id: string
  status: MatrimonyStatus
  height_cm: number | null
  about_me: string | null
  about_family: string | null
  partner_expectations: string | null
  diet: string | null
  smoking: string | null
  drinking: string | null
  /** 'HH:MM:SS' */
  birth_time: string | null
  birth_place: string | null
  rashi: string | null
  nakshatra: string | null
  review_note: string | null
  submitted_at: string | null
  reviewed_at: string | null
  reviewed_by: string | null
  created_at: string
  updated_at: string
}

export type MatrimonyPhoto = {
  id: string
  storage_path: string
  /** 1 = main photo. */
  position: number
}

/** The people fields a matrimony profile shows but doesn't own. */
export type MatrimonyBasics = {
  first_name: string | null
  last_name: string | null
  full_name: string
  gender: string | null
  dob: string | null
  gotra: string | null
  current_city: string | null
  current_state: string | null
  education: string | null
  occupation_type: string | null
  marital_status: string | null
}

/** get_my_matrimony_profile */
export type MyMatrimony = {
  basics: MatrimonyBasics
  /** Why the caller can't submit, or null if they can. */
  ineligible_reason: string | null
  profile: MatrimonyProfileRow | null
  photos: MatrimonyPhoto[]
}

/** One row of admin_list_matrimony_profiles. */
export type AdminMatrimonyRow = {
  id: string
  person_id: string
  full_name: string
  member_code: string | null
  gender: string | null
  age: number | null
  current_city: string | null
  current_state: string | null
  gotra: string | null
  status: MatrimonyStatus
  photo_count: number
  ineligible_reason: string | null
  review_note: string | null
  submitted_at: string | null
  reviewed_at: string | null
  reviewed_by_name: string | null
  total_count: number
}

/** admin_get_matrimony_profile */
export type AdminMatrimonyDetail = MatrimonyProfileRow &
  Omit<MatrimonyBasics, 'first_name' | 'last_name'> & {
    member_code: string | null
    member_status: MemberStatus
    ineligible_reason: string | null
    reviewed_by_name: string | null
    photos: MatrimonyPhoto[]
  }

// ================================================================
// Phase 6b (0024): matrimony browse + interests
// ================================================================

/** Where the caller stands with another profile. 'no_response' = they
 *  declined the caller's interest (never shown as a decline). */
export type MatrimonyInterestState = 'none' | 'sent' | 'received' | 'matched' | 'no_response'

/** One row of list_matrimony_profiles: card fields only. */
export type MatrimonyCardRow = {
  id: string
  first_name: string | null
  last_initial: string | null
  age: number | null
  /** (0039) Shown on cards once both genders can appear (paid browse). */
  gender: string | null
  current_city: string | null
  current_state: string | null
  gotra: string | null
  education: string | null
  occupation_type: string | null
  height_cm: number | null
  about_me: string | null
  interest_state: MatrimonyInterestState
  total_count: number
}

/** Unlocked only on a mutual match. */
export type MatrimonyContact = {
  full_name: string
  father_name: string | null
  mother_name: string | null
  native_place: string | null
  email: string | null
  /** null when the member hides their number (mobile_hidden). */
  mobile_number: string | null
  mobile_hidden: boolean
  photo_paths: string[]
}

/** get_matrimony_profile */
export type MatrimonyProfileView = Pick<
  MatrimonyProfileRow,
  | 'id'
  | 'height_cm'
  | 'about_me'
  | 'about_family'
  | 'partner_expectations'
  | 'diet'
  | 'smoking'
  | 'drinking'
  | 'birth_time'
  | 'birth_place'
  | 'rashi'
  | 'nakshatra'
> & {
  first_name: string | null
  last_initial: string | null
  age: number | null
  gender: string | null
  current_city: string | null
  current_state: string | null
  gotra: string | null
  education: string | null
  occupation_type: string | null
  interest_state: MatrimonyInterestState
  outgoing_interest_id: string | null
  incoming_interest: { id: string; message: string | null; created_at: string } | null
  /** (0025) The accepted interest, for un-matching. */
  match_interest_id: string | null
  contact: MatrimonyContact | null
  /** (0039) Whether "Express interest" applies, and if not, why. */
  can_express: boolean
  express_blocker: 'no_profile' | 'same_gender' | 'no_access' | null
}

export type MatrimonyBox = 'received' | 'sent' | 'matches'

/** One row of list_my_interests. */
export type MatrimonyInterestRow = {
  interest_id: string
  profile_id: string
  first_name: string | null
  last_initial: string | null
  /** Only for matches. */
  full_name: string | null
  age: number | null
  current_city: string | null
  current_state: string | null
  gotra: string | null
  education: string | null
  occupation_type: string | null
  height_cm: number | null
  status: 'pending' | 'accepted' | 'no_response'
  message: string | null
  created_at: string
  responded_at: string | null
  is_new: boolean
  /** Only for matches. */
  main_photo_path: string | null
}

export type MatrimonyFilterOptions = { states: string[]; cities: string[] }

// ================================================================
// Phase 6c (0025): matrimony safety
// ================================================================

export type MatrimonyReportReason =
  | 'Fake profile'
  | 'Inappropriate content'
  | 'Already married'
  | 'Harassment'
  | 'Other'

/** One row of list_my_matrimony_blocks. */
export type MatrimonyBlockRow = {
  person_id: string
  first_name: string | null
  last_initial: string | null
  created_at: string
}

/** One row of admin_list_matrimony_reports. */
export type AdminMatrimonyReportRow = {
  id: string
  created_at: string
  reason: MatrimonyReportReason
  details: string | null
  status: 'open' | 'resolved'
  resolution_note: string | null
  resolved_at: string | null
  resolved_by_name: string | null
  reporter_person_id: string
  reporter_name: string
  reported_person_id: string
  reported_name: string
  reported_member_code: string | null
  /** null once the reported member deleted their matrimony profile. */
  reported_profile_id: string | null
  reported_profile_status: MatrimonyStatus | null
  /** Open reports about the same member, this one included. */
  open_against: number
  total_count: number
}

// ================================================================
// Phase 10.3 (0028): business reports
// ================================================================

export type BusinessReportReason =
  | 'Fake or misleading'
  | 'Wrong contact details'
  | 'Inappropriate content'
  | "Not a member's business"
  | 'Other'

// ================================================================
// Phase 10.6 (0031): Buy & Sell
// ================================================================

export type BusinessPostKind = 'requirement' | 'offer'

/** The effective state list_business_posts reports. */
export type BusinessPostStatus = 'open' | 'closed' | 'expired' | 'hidden'

/** One row of list_business_posts. No phone -- that only comes back from
 *  respond_to_business_post. */
export type BusinessPostRow = {
  id: string
  kind: BusinessPostKind
  title: string
  details: string | null
  terms: string | null
  category: string
  city: string | null
  state: string | null
  created_at: string
  expires_at: string
  status: BusinessPostStatus
  poster_id: string
  poster_name: string
  poster_photo_url: string | null
  /** Only while the attached listing is itself live. */
  business_id: string | null
  business_name: string | null
  is_mine: boolean
  is_saved: boolean
  has_responded: boolean
  /** Own posts only. */
  response_count: number | null
  hidden_reason: string | null
  total_count: number
}

export type BusinessPostResponder = {
  person_id: string
  full_name: string
  profile_photo_url: string | null
  member_code: string | null
  created_at: string
}

// ================================================================
// Phase 10.7 (0032): Referrals
// ================================================================

export type ReferralStatus = 'new' | 'in_talks' | 'declined' | 'closed'
export type ReferralOutcome = 'won' | 'lost'

/** One row of list_business_referrals. lead_phone is null once the referral
 *  is declined or closed (or when a member lead hides their number). */
export type BusinessReferralRow = {
  id: string
  status: ReferralStatus
  outcome: ReferralOutcome | null
  decline_reason: string | null
  note: string
  created_at: string
  responded_at: string | null
  closed_at: string | null
  lead_name: string
  lead_phone: string | null
  lead_person_id: string | null
  lead_member_code: string | null
  business_id: string
  business_name: string
  business_logo_url: string | null
  owner_name: string
  referrer_id: string
  referrer_name: string
  referrer_photo_url: string | null
  total_count: number
}

export type ReferralCounts = {
  given: number
  received: number
  closed: number
  won: number
  received_new: number
}

// ================================================================
// Phase 10.8 (0033): enquiries + the owner's dashboard
// ================================================================

/** One row of list_business_enquiries. from_phone is null when the member
 *  hides their number. about null = a general enquiry. */
export type BusinessEnquiryRow = {
  id: string
  about: string | null
  message: string
  status: 'new' | 'done'
  created_at: string
  done_at: string | null
  from_person_id: string
  from_name: string
  from_photo_url: string | null
  from_member_code: string | null
  from_phone: string | null
  total_count: number
}

/** business_dashboard(): this calendar month (India time) unless noted. */
export type BusinessDashboardStats = {
  month_start: string
  views: number
  calls: number
  whatsapp: number
  enquiries: number
  /** All open, not just this month. */
  enquiries_new: number
  referrals_new: number
  referrals_in_talks: number
  post_responses: number
  /** Live Buy & Sell requirements in the listing's industry. */
  matching_requirements: number
}

/** One row of admin_list_business_reports. */
export type AdminBusinessReportRow = {
  id: string
  created_at: string
  reason: BusinessReportReason
  details: string | null
  status: 'open' | 'resolved'
  resolution_note: string | null
  resolved_at: string | null
  resolved_by_name: string | null
  reporter_person_id: string
  reporter_name: string
  /** (0031) A report is on a listing or on a Buy & Sell post: the business_*
   *  fields are null for a post report, the post_* fields for a listing one.
   *  For a post report owner_* is the poster. */
  business_id: string | null
  business_name: string | null
  business_is_hidden: boolean | null
  post_id: string | null
  post_title: string | null
  post_kind: BusinessPostKind | null
  post_is_hidden: boolean | null
  owner_id: string
  owner_name: string
  owner_member_code: string | null
  /** Open reports on the same listing, this one included. */
  open_against: number
  total_count: number
}

// ================================================================
// Phase 5b-2 (0021): moderation + admin management
// ================================================================

/** One row of the console's business list (admin_list_businesses). */
export type AdminBusinessRow = {
  id: string
  name: string
  brand_name: string | null
  category: string | null
  city: string | null
  state: string | null
  logo_url: string | null
  /** (0030) Shown inline in the review queue -- a pending listing has no
   *  public page yet. */
  description: string | null
  products: string[]
  contact_phone: string | null
  is_hidden: boolean
  hidden_reason: string | null
  hidden_at: string | null
  is_verified: boolean
  verified_at: string | null
  review_status: BusinessReviewStatus
  review_note: string | null
  submitted_at: string | null
  owner_id: string
  owner_name: string
  owner_member_code: string | null
  owner_status: MemberStatus
  created_at: string
  total_count: number
}

/** One row of admin_list_admins. The person columns are null for an admin
 *  seeded by hand without a member profile. */
export type AdminListRow = {
  auth_user_id: string
  role: AdminRoleName
  created_at: string
  person_id: string | null
  full_name: string | null
  member_code: string | null
  profile_photo_url: string | null
  email: string | null
}

// Phase 4 (0018). Nothing in the app writes these tables directly -- every
// write is an RPC (see lib/events.ts) -- so the Row types exist for the
// safety-net selects and for shape reference only.
export type EventStatus = 'pending' | 'approved' | 'rejected' | 'cancelled'
export type EventVisibility = 'members' | 'invite_only'

export type EventRow = {
  id: string
  creator_id: string
  title: string
  description: string | null
  starts_at: string
  ends_at: string | null
  venue: string | null
  city: string | null
  state: string | null
  capacity: number | null
  visibility: EventVisibility
  status: EventStatus
  rejection_reason: string | null
  approved_by: string | null
  approved_at: string | null
  created_at: string
  updated_at: string
}

export type RsvpRow = {
  id: string
  event_id: string
  person_id: string
  status: 'going' | 'not_going'
  created_at: string
  updated_at: string
}

export type EventInviteRow = {
  id: string
  event_id: string
  person_id: string
  invited_by: string
  emailed_at: string | null
  created_at: string
}

export type AdminRow = {
  auth_user_id: string
  // (0019) moderator runs the queues; super_admin may also revoke an
  // already-approved member.
  role: AdminRoleName
  created_at: string
}

/** The columns every event list RPC returns (cards). */
export type EventCardRow = {
  id: string
  title: string
  description: string | null
  starts_at: string
  ends_at: string | null
  venue: string | null
  city: string | null
  state: string | null
  capacity: number | null
  visibility: EventVisibility
  status: EventStatus
  creator_id: string
  creator_name: string
  creator_photo_url: string | null
  creator_member_code: string
  going_count: number
  my_rsvp_status: 'going' | 'not_going' | null
}

type EventWriteArgs = {
  p_title: string
  p_description?: string | null
  p_starts_at?: string | null
  p_ends_at?: string | null
  p_venue?: string | null
  p_city?: string | null
  p_state?: string | null
  p_capacity?: number | null
  p_visibility?: string
}

// ================================================================
// Phase 11.1 (0034): paid-service access
// ================================================================

/** The four paid add-ons. Profile is always free. */
export type PaidService = 'directory' | 'business' | 'events' | 'matrimony'

export type AccessRequestStatus = 'open' | 'granted' | 'dismissed'

/** Admins pick one of these when granting or extending. */
export type AccessMonths = 1 | 3 | 12

/** One row of my_service_access(), one per service, fixed order. */
export type MyServiceAccessRow = {
  service: PaidService
  /** The paywall switch. Off = free for everyone. */
  enforced: boolean
  /** What the gated RPCs decide: not enforced, an admin, or a live grant. */
  has_access: boolean
  is_admin: boolean
  /** End of the live grant run; null if none. */
  ends_at: string | null
  /** End of the most recent grant that has run out (not revoked ones). */
  expired_at: string | null
  /** When the member's open request was made, if any. */
  open_request_at: string | null
}

/** (0035) One row of my_access_news(): unseen live grants for a service,
 *  for the Home "access granted" card. */
export type MyAccessNewsRow = {
  service: PaidService
  /** Every unseen grant extends access the member already had. */
  extended: boolean
  /** End of the whole run of grants. */
  ends_at: string
}

/** The one row of admin_member_approval_settings() (0041). */
export type MemberApprovalSettings = {
  auto_approve: boolean
  updated_at: string
  updated_by_name: string | null
}

/** One row of admin_list_service_settings(). */
export type AdminServiceSettingRow = {
  service: PaidService
  enforced: boolean
  updated_at: string
  updated_by_name: string | null
  active_members: number
  open_requests: number
}

/** One row of admin_list_access_requests(). email is the login email. */
export type AdminAccessRequestRow = {
  id: string
  person_id: string
  full_name: string
  member_code: string | null
  profile_photo_url: string | null
  email: string | null
  mobile_number: string | null
  service: PaidService
  message: string | null
  status: AccessRequestStatus
  requested_at: string
  handled_at: string | null
  handled_by_name: string | null
  handled_note: string | null
  /** The member's current access end for this service, if any. */
  access_ends_at: string | null
  total_count: number
}

/** One row of admin_list_service_access(): a member holding a service now. */
export type AdminServiceAccessRow = {
  person_id: string
  full_name: string
  member_code: string | null
  profile_photo_url: string | null
  email: string | null
  mobile_number: string | null
  service: PaidService
  ends_at: string
  last_granted_at: string
  total_count: number
}

/** One row of admin_member_access(). has_grant ignores the switch and admin status. */
export type AdminMemberAccessRow = {
  service: PaidService
  enforced: boolean
  has_grant: boolean
  ends_at: string | null
  open_request_id: string | null
  open_request_at: string | null
  open_request_message: string | null
}

/** One row of admin_member_access_history(), newest first. */
export type AdminAccessGrantRow = {
  id: string
  service: PaidService
  months: AccessMonths
  starts_at: string
  ends_at: string
  note: string | null
  granted_by_name: string | null
  created_at: string
  revoked_at: string | null
  revoked_by_name: string | null
  revoke_note: string | null
}

export type Database = {
  public: {
    Tables: {
      people: {
        Row: Person
        Insert: Partial<Person> & { full_name: string }
        Update: Partial<Person>
        Relationships: []
      }
      businesses: {
        Row: BusinessRow
        Insert: Partial<BusinessRow> & { owner_id: string; name: string }
        Update: Partial<BusinessRow>
        Relationships: []
      }
      children: {
        Row: ChildRow
        Insert: Partial<ChildRow> & { parent_person_id: string; child_name: string }
        Update: Partial<ChildRow>
        Relationships: []
      }
      family_relations: {
        Row: FamilyRelationRow
        Insert: Partial<FamilyRelationRow> & { person_id: string; slot: FamilyRelationSlot }
        Update: Partial<FamilyRelationRow>
        Relationships: []
      }
      events: {
        Row: EventRow
        Insert: never
        Update: never
        Relationships: []
      }
      rsvps: {
        Row: RsvpRow
        Insert: never
        Update: never
        Relationships: []
      }
      event_invites: {
        Row: EventInviteRow
        Insert: never
        Update: never
        Relationships: []
      }
      admins: {
        Row: AdminRow
        Insert: never
        Update: never
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: {
      assign_member_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      // (0019) member approval gate
      submit_for_review: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      is_approved_member: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      admin_role: {
        Args: Record<PropertyKey, never>
        Returns: AdminRoleName | null
      }
      admin_list_members: {
        Args: {
          p_status?: string
          p_search?: string | null
          p_limit?: number
          p_offset?: number
        }
        Returns: AdminMemberRow[]
      }
      admin_set_member_status: {
        Args: {
          p_person_id: string
          p_status: string
          p_message?: string | null
        }
        Returns: void
      }
      // (0020) admin console
      admin_search_members: {
        Args: {
          p_status?: string | null
          p_search?: string | null
          p_state?: string | null
          p_city?: string | null
          p_gotra?: string | null
          p_occupation?: string | null
          p_limit?: number
          p_offset?: number
        }
        Returns: AdminSearchMemberRow[]
      }
      admin_member_filter_options: {
        Args: Record<PropertyKey, never>
        Returns: { kind: string; value: string }[]
      }
      admin_export_members: {
        Args: {
          p_status?: string | null
          p_search?: string | null
          p_state?: string | null
          p_city?: string | null
          p_gotra?: string | null
          p_occupation?: string | null
        }
        Returns: AdminMemberExportRow[]
      }
      admin_get_member: {
        Args: { p_person_id: string }
        Returns: AdminMemberDetail | null
      }
      admin_list_audit_log: {
        Args: {
          p_target_id?: string | null
          p_action_prefix?: string | null
          p_limit?: number
          p_offset?: number
        }
        Returns: AuditLogRow[]
      }
      admin_overview_stats: {
        Args: Record<PropertyKey, never>
        Returns: AdminOverviewStats | null
      }
      // (0021) moderation + admin management
      admin_list_businesses: {
        Args: {
          p_hidden?: boolean | null
          p_search?: string | null
          p_category?: string | null
          p_limit?: number
          p_offset?: number
          /** (0030) null = any; defaults to 'approved'. */
          p_review_status?: BusinessReviewStatus | null
        }
        Returns: AdminBusinessRow[]
      }
      admin_set_business_hidden: {
        Args: { p_business_id: string; p_hidden: boolean; p_reason?: string | null }
        Returns: void
      }
      // (0027)
      admin_set_business_verified: {
        Args: { p_business_id: string; p_verified: boolean; p_note?: string | null }
        Returns: void
      }
      // (0033) enquiries + dashboard
      send_business_enquiry: {
        Args: { p_business_id: string; p_about: string | null; p_message: string }
        Returns: string
      }
      list_business_enquiries: {
        Args: {
          p_business_id: string
          p_status?: 'new' | 'done' | null
          p_limit?: number
          p_offset?: number
        }
        Returns: BusinessEnquiryRow[]
      }
      set_business_enquiry_done: {
        Args: { p_enquiry_id: string; p_done: boolean }
        Returns: void
      }
      business_dashboard: {
        Args: { p_business_id: string }
        Returns: BusinessDashboardStats
      }
      // (0034) Phase 11.1 paid-service access
      my_service_access: {
        Args: Record<PropertyKey, never>
        Returns: MyServiceAccessRow[]
      }
      request_service_access: {
        Args: { p_service: PaidService; p_message?: string | null }
        Returns: string
      }
      // (0035) Phase 11.3 member side
      my_access_news: {
        Args: Record<PropertyKey, never>
        Returns: MyAccessNewsRow[]
      }
      dismiss_access_news: {
        Args: { p_service: PaidService }
        Returns: void
      }
      admin_list_service_settings: {
        Args: Record<PropertyKey, never>
        Returns: AdminServiceSettingRow[]
      }
      admin_list_access_requests: {
        Args: {
          p_status?: AccessRequestStatus
          p_service?: PaidService | null
          p_limit?: number
          p_offset?: number
        }
        Returns: AdminAccessRequestRow[]
      }
      admin_list_service_access: {
        Args: {
          p_service?: PaidService | null
          p_expiring_days?: number | null
          p_limit?: number
          p_offset?: number
        }
        Returns: AdminServiceAccessRow[]
      }
      admin_member_access: {
        Args: { p_person_id: string }
        Returns: AdminMemberAccessRow[]
      }
      admin_member_access_history: {
        Args: { p_person_id: string }
        Returns: AdminAccessGrantRow[]
      }
      admin_grant_service_access: {
        Args: {
          p_person_id: string
          p_service: PaidService
          p_months: AccessMonths
          p_note?: string | null
        }
        Returns: string
      }
      admin_revoke_service_access: {
        Args: { p_person_id: string; p_service: PaidService; p_note?: string | null }
        Returns: void
      }
      admin_dismiss_access_request: {
        Args: { p_request_id: string; p_note?: string | null }
        Returns: void
      }
      admin_set_service_enforced: {
        Args: { p_service: PaidService; p_enforced: boolean }
        Returns: void
      }
      // (0041) Member auto-approval
      admin_member_approval_settings: {
        Args: Record<PropertyKey, never>
        Returns: MemberApprovalSettings[]
      }
      admin_set_member_auto_approve: {
        Args: { p_enabled: boolean }
        Returns: void
      }
      // (0032) Referrals
      give_business_referral: {
        Args: {
          p_business_id: string
          p_lead_name: string
          p_lead_phone: string | null
          p_lead_person_id: string | null
          p_note: string
          p_consent: boolean
        }
        Returns: string
      }
      list_business_referrals: {
        Args: { p_direction?: 'received' | 'given'; p_limit?: number; p_offset?: number }
        Returns: BusinessReferralRow[]
      }
      business_referral_counts: {
        Args: Record<PropertyKey, never>
        Returns: ReferralCounts
      }
      respond_business_referral: {
        Args: { p_referral_id: string; p_accept: boolean; p_reason?: string | null }
        Returns: void
      }
      close_business_referral: {
        Args: { p_referral_id: string; p_outcome: ReferralOutcome }
        Returns: void
      }
      withdraw_business_referral: {
        Args: { p_referral_id: string }
        Returns: void
      }
      // (0031) Buy & Sell
      list_business_posts: {
        Args: {
          p_kind?: BusinessPostKind
          p_category?: string | null
          p_city?: string | null
          p_saved_only?: boolean
          p_mine?: boolean
          p_limit?: number
          p_offset?: number
        }
        Returns: BusinessPostRow[]
      }
      create_business_post: {
        Args: {
          p_kind: BusinessPostKind
          p_title: string
          p_details: string | null
          p_terms: string | null
          p_category: string
          p_city: string | null
          p_state: string | null
          p_contact_phone: string
          p_business_id?: string | null
        }
        Returns: string
      }
      set_business_post_open: {
        Args: { p_post_id: string; p_open: boolean }
        Returns: void
      }
      delete_business_post: {
        Args: { p_post_id: string }
        Returns: void
      }
      respond_to_business_post: {
        Args: { p_post_id: string }
        Returns: string
      }
      list_business_post_responses: {
        Args: { p_post_id: string }
        Returns: BusinessPostResponder[]
      }
      set_business_post_saved: {
        Args: { p_post_id: string; p_saved: boolean }
        Returns: void
      }
      report_business_post: {
        Args: { p_post_id: string; p_reason: string; p_details?: string | null }
        Returns: void
      }
      admin_set_business_post_hidden: {
        Args: { p_post_id: string; p_hidden: boolean; p_reason?: string | null }
        Returns: void
      }
      // (0030)
      admin_set_business_review: {
        Args: { p_business_id: string; p_status: string; p_note?: string | null }
        Returns: void
      }
      // (0028) business detail
      set_business_saved: {
        Args: { p_business_id: string; p_saved: boolean }
        Returns: void
      }
      report_business: {
        Args: { p_business_id: string; p_reason: string; p_details?: string | null }
        Returns: void
      }
      log_business_activity: {
        Args: { p_business_id: string; p_kind: string }
        Returns: void
      }
      admin_list_business_reports: {
        Args: { p_status?: string | null; p_limit?: number; p_offset?: number }
        Returns: AdminBusinessReportRow[]
      }
      admin_resolve_business_report: {
        Args: { p_report_id: string; p_note?: string | null }
        Returns: void
      }
      admin_list_admins: {
        Args: Record<PropertyKey, never>
        Returns: AdminListRow[]
      }
      admin_grant: {
        Args: { p_person_id: string; p_role: string }
        Returns: void
      }
      admin_set_role: {
        Args: { p_auth_user_id: string; p_role: string }
        Returns: void
      }
      admin_revoke: {
        Args: { p_auth_user_id: string }
        Returns: void
      }
      // (0022) notices
      list_my_notices: {
        Args: { p_active_only?: boolean; p_limit?: number; p_offset?: number }
        Returns: MemberNoticeRow[]
      }
      notice_unread_count: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      mark_notices_read: {
        Args: { p_notice_id?: string | null }
        Returns: void
      }
      admin_count_notice_audience: {
        Args: {
          p_states?: string[]
          p_cities?: string[]
          p_gotras?: string[]
          p_occupations?: string[]
        }
        Returns: number
      }
      admin_list_notices: {
        Args: {
          p_status?: string | null
          p_notice_id?: string | null
          p_limit?: number
          p_offset?: number
        }
        Returns: AdminNoticeRow[]
      }
      admin_save_notice: {
        Args: {
          p_notice_id: string | null
          p_title: string
          p_body: string
          p_states?: string[]
          p_cities?: string[]
          p_gotras?: string[]
          p_occupations?: string[]
          p_expires_at?: string | null
        }
        Returns: string
      }
      admin_set_notice_status: {
        Args: { p_notice_id: string; p_status: string }
        Returns: void
      }
      admin_delete_notice: {
        Args: { p_notice_id: string }
        Returns: void
      }
      // (0023) matrimony profiles
      get_my_matrimony_profile: {
        Args: Record<PropertyKey, never>
        Returns: MyMatrimony | null
      }
      save_my_matrimony_profile: {
        Args: {
          p_height_cm: number | null
          p_about_me: string | null
          p_about_family: string | null
          p_partner_expectations: string | null
          p_diet?: string | null
          p_smoking?: string | null
          p_drinking?: string | null
          p_birth_time?: string | null
          p_birth_place?: string | null
          p_rashi?: string | null
          p_nakshatra?: string | null
        }
        Returns: string
      }
      submit_matrimony_profile: {
        Args: Record<PropertyKey, never>
        Returns: void
      }
      add_matrimony_photo: {
        Args: { p_storage_path: string }
        Returns: string
      }
      remove_matrimony_photo: {
        Args: { p_photo_id: string }
        Returns: string
      }
      set_main_matrimony_photo: {
        Args: { p_photo_id: string }
        Returns: void
      }
      admin_list_matrimony_profiles: {
        Args: {
          p_status?: string | null
          p_search?: string | null
          p_limit?: number
          p_offset?: number
        }
        Returns: AdminMatrimonyRow[]
      }
      admin_get_matrimony_profile: {
        Args: { p_profile_id: string }
        Returns: AdminMatrimonyDetail | null
      }
      admin_set_matrimony_status: {
        Args: { p_profile_id: string; p_status: string; p_note?: string | null }
        Returns: void
      }
      // (0024) matrimony browse + interests
      list_matrimony_profiles: {
        Args: {
          p_age_min?: number | null
          p_age_max?: number | null
          p_state?: string | null
          p_city?: string | null
          p_education?: string | null
          p_occupation?: string | null
          p_limit?: number
          p_offset?: number
        }
        Returns: MatrimonyCardRow[]
      }
      // (0039)
      matrimony_browse_count: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      matrimony_filter_options: {
        Args: Record<PropertyKey, never>
        Returns: MatrimonyFilterOptions
      }
      get_matrimony_profile: {
        Args: { p_profile_id: string }
        Returns: MatrimonyProfileView | null
      }
      express_interest: {
        Args: { p_profile_id: string; p_message?: string | null }
        Returns: 'sent' | 'matched'
      }
      withdraw_interest: {
        Args: { p_interest_id: string }
        Returns: void
      }
      respond_interest: {
        Args: { p_interest_id: string; p_accept: boolean }
        Returns: void
      }
      list_my_interests: {
        Args: { p_box: string }
        Returns: MatrimonyInterestRow[]
      }
      mark_interests_seen: {
        Args: { p_box: string }
        Returns: void
      }
      matrimony_badge_count: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      // (0025) matrimony safety
      set_matrimony_paused: {
        Args: { p_paused: boolean }
        Returns: void
      }
      end_matrimony_match: {
        Args: { p_interest_id: string }
        Returns: void
      }
      block_matrimony_profile: {
        Args: { p_profile_id: string }
        Returns: void
      }
      unblock_matrimony_person: {
        Args: { p_person_id: string }
        Returns: void
      }
      list_my_matrimony_blocks: {
        Args: Record<PropertyKey, never>
        Returns: MatrimonyBlockRow[]
      }
      report_matrimony_profile: {
        Args: { p_profile_id: string; p_reason: string; p_details?: string | null }
        Returns: void
      }
      delete_my_matrimony_profile: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      admin_list_matrimony_reports: {
        Args: { p_status?: string | null; p_limit?: number; p_offset?: number }
        Returns: AdminMatrimonyReportRow[]
      }
      admin_resolve_matrimony_report: {
        Args: { p_report_id: string; p_note?: string | null }
        Returns: void
      }
      admin_set_matrimony_hidden: {
        Args: { p_profile_id: string; p_hidden: boolean; p_reason?: string | null }
        Returns: void
      }
      complete_onboarding_step3: {
        Args: {
          p_gotra: string
          p_marital_status: string
          p_education: string
        }
        Returns: string
      }
      search_registered_members: {
        Args: {
          p_full_name: string
          p_gotra?: string | null
          p_native_place?: string | null
        }
        Returns: {
          id: string
          full_name: string
          gotra: string | null
          native_place: string | null
          current_city: string | null
          current_state: string | null
          member_code: string
          mobile_number: string | null
        }[]
      }
      save_family_relation: {
        Args: {
          p_slot: string
          p_name: string
          p_member_code?: string | null
          p_mobile_number?: string | null
          p_dob?: string | null
          p_email?: string | null
          p_profession?: string | null
          p_blood_group?: string | null
        }
        Returns: undefined
      }
      add_child: {
        Args: {
          p_name: string
          p_member_code?: string | null
          p_mobile_number?: string | null
          p_dob?: string | null
          p_relation?: string | null
          p_education?: string | null
          p_profession?: string | null
          p_marital_status?: string | null
          p_spouse_name?: string | null
          p_blood_group?: string | null
        }
        Returns: string
      }
      update_child: {
        Args: {
          p_child_row_id: string
          p_name: string
          p_member_code?: string | null
          p_mobile_number?: string | null
          p_dob?: string | null
          p_relation?: string | null
          p_education?: string | null
          p_profession?: string | null
          p_marital_status?: string | null
          p_spouse_name?: string | null
          p_blood_group?: string | null
        }
        Returns: undefined
      }
      list_directory: {
        Args: {
          p_search?: string | null
          p_state?: string | null
          p_city?: string | null
          p_gotra?: string | null
          p_occupation?: string | null
          p_limit?: number
          p_offset?: number
        }
        Returns: {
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
          /** (0035) live grant for any service while a paywall is on */
          has_paid_badge: boolean
          /** (0042) father, else mother, for the S/O line */
          gender: string | null
          parent_name: string | null
          parent_slot: 'father' | 'mother' | null
          total_count: number
        }[]
      }
      get_member_profile: {
        Args: {
          p_person_id: string
        }
        Returns: {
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
          /** (0035) */
          has_paid_badge: boolean
        }[]
      }
      // (0036) Phase 11.4
      my_directory_opens_left: {
        Args: Record<PropertyKey, never>
        Returns: number | null
      }
      directory_filter_options: {
        Args: Record<PropertyKey, never>
        Returns: {
          kind: string
          value: string
        }[]
      }
      list_businesses: {
        Args: {
          p_search?: string | null
          p_category?: string | null
          p_city?: string | null
          p_state?: string | null
          p_limit?: number
          p_offset?: number
          p_saved_only?: boolean
        }
        Returns: {
          id: string
          name: string
          category: string | null
          description: string | null
          city: string | null
          state: string | null
          contact_phone: string | null
          website: string | null
          logo_url: string | null
          is_verified: boolean
          owner_id: string
          owner_name: string
          owner_photo_url: string | null
          owner_member_code: string
          total_count: number
        }[]
      }
      get_business: {
        Args: {
          p_business_id: string
        }
        Returns: {
          id: string
          name: string
          category: string | null
          description: string | null
          city: string | null
          state: string | null
          contact_phone: string | null
          website: string | null
          logo_url: string | null
          brand_name: string | null
          address_line1: string | null
          address_line2: string | null
          business_email: string | null
          business_type: string | null
          facebook_url: string | null
          instagram_url: string | null
          linkedin_url: string | null
          youtube_url: string | null
          products: string[]
          is_verified: boolean
          is_saved: boolean
          owner_id: string
          owner_name: string
          owner_photo_url: string | null
          owner_member_code: string
          owner_role: string | null
        }[]
      }
      list_member_businesses: {
        Args: {
          p_person_id: string
        }
        Returns: {
          id: string
          name: string
          category: string | null
          city: string | null
          logo_url: string | null
        }[]
      }
      business_filter_options: {
        Args: Record<PropertyKey, never>
        Returns: {
          kind: string
          value: string
        }[]
      }
      // Phase 4 (0018)
      is_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      list_events: {
        Args: {
          p_mode?: string
          p_limit?: number
          p_offset?: number
        }
        Returns: (EventCardRow & { total_count: number })[]
      }
      list_my_events: {
        Args: Record<PropertyKey, never>
        Returns: (EventCardRow & {
          rejection_reason: string | null
          relation: 'created' | 'invited' | 'joined'
        })[]
      }
      get_event: {
        Args: {
          p_event_id: string
        }
        Returns: (EventCardRow & {
          rejection_reason: string | null
          approved_at: string | null
          created_at: string
          is_creator: boolean
          is_invited: boolean
          is_admin: boolean
          can_edit_all: boolean
          can_edit_description: boolean
          can_manage_invitees: boolean
        })[]
      }
      list_event_invitees: {
        Args: {
          p_event_id: string
        }
        Returns: {
          person_id: string
          full_name: string
          profile_photo_url: string | null
          member_code: string
          emailed_at: string | null
          created_at: string
        }[]
      }
      admin_list_events: {
        Args: {
          p_status?: string
          p_search?: string | null
          p_limit?: number
          p_offset?: number
        }
        Returns: (EventCardRow & { rejection_reason: string | null; total_count: number })[]
      }
      save_event: {
        Args: EventWriteArgs
        Returns: string
      }
      update_event: {
        Args: EventWriteArgs & { p_event_id: string }
        Returns: undefined
      }
      cancel_event: {
        Args: {
          p_event_id: string
        }
        Returns: undefined
      }
      rsvp_event: {
        Args: {
          p_event_id: string
          p_status: string
        }
        Returns: number
      }
      add_event_invitee: {
        Args: {
          p_event_id: string
          p_person_id: string
        }
        Returns: undefined
      }
      remove_event_invitee: {
        Args: {
          p_event_id: string
          p_person_id: string
        }
        Returns: undefined
      }
      admin_set_event_status: {
        Args: {
          p_event_id: string
          p_status: string
          p_reason?: string | null
        }
        Returns: undefined
      }
    }
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
