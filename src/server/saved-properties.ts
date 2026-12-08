/**
 * Server door for the private shortlist.
 *
 * Table and columns match supabase/migrations/20260415000000_saved_properties.sql:
 *   saved_properties (id, user_id, property_id, created_at)
 * SavedProperty fields match src/types/saved-property.ts (same column names
 * plus SCREEN `listing`, filled later when a /saved page loads the card).
 *
 * The browser may send a property id. It must never choose the user id.
 * Do not create a new Supabase client file. Do not add SQL. Do not use a
 * service-role key — createServerSupabaseClient in this repo is that alias.
 */
import { createServerFn } from '@tanstack/react-start'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { SavedProperty, SavedPropertyListing } from '../types'
import { createSupabaseServerClient } from '../lib/supabase/server'

export function savedRowBelongsToUser(
  rowUserId: string | null | undefined,
  sessionUserId: string | null | undefined,
): boolean {
  if (typeof rowUserId !== 'string' || rowUserId.length === 0) return false
  if (typeof sessionUserId !== 'string' || sessionUserId.length === 0) {
    return false
  }
  return rowUserId === sessionUserId
}

type SavedRow = {
  id: string
  user_id: string
  property_id: string
  created_at: string
}

type SavedPropertiesDatabase = {
  public: {
    Tables: {
      saved_properties: {
        Row: SavedRow
        Insert: {
          id?: string
          user_id: string
          property_id: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          property_id?: string
          created_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
  }
}

function savedPropertiesDb(
  supabase: ReturnType<typeof createSupabaseServerClient>,
): SupabaseClient<SavedPropertiesDatabase> {
  // Generated Database types do not yet include saved_properties.
  return supabase as unknown as SupabaseClient<SavedPropertiesDatabase>
}

function emptyListing(): SavedPropertyListing {
  return { title: '', description: null, location: null }
}

function toSavedProperty(row: SavedRow): SavedProperty {
  return {
    id: row.id,
    user_id: row.user_id,
    property_id: row.property_id,
    created_at: row.created_at,
    listing: emptyListing(),
  }
}

export type ListSavedResult =
  | { ok: true; items: SavedProperty[] }
  | { ok: false; error: string }

export type SavePropertyResult =
  | { ok: true; saved: SavedProperty }
  | { ok: false; error: string }

export type RemoveSavedResult =
  | { ok: true; removed: boolean }
  | { ok: false; error: string }

async function sessionUserId(): Promise<
  | {
      ok: true
      userId: string
      supabase: ReturnType<typeof createSupabaseServerClient>
    }
  | { ok: false; error: string }
> {
  const supabase = createSupabaseServerClient()
  const { data, error } = await supabase.auth.getUser()
  if (error || !data.user?.id) {
    return { ok: false, error: 'Sign in required.' }
  }
  return { ok: true, userId: data.user.id, supabase }
}

function propertyIdFromBrowser(
  input:
    | {
        propertyId?: string
        userId?: string
        user_id?: string
      }
    | undefined,
): { ok: true; propertyId: string } | { ok: false; error: string } {
  if (input?.userId || input?.user_id) {
    return { ok: false, error: 'Do not send a user id from the browser.' }
  }
  const propertyId =
    typeof input?.propertyId === 'string' ? input.propertyId.trim() : ''
  if (!propertyId) {
    return { ok: false, error: 'A property id is required.' }
  }
  return { ok: true, propertyId }
}

type PropertyInput = {
  propertyId?: string
  userId?: string
  user_id?: string
}

export const listSavedProperties = createServerFn({ method: 'GET' }).handler(
  async (): Promise<ListSavedResult> => {
    const session = await sessionUserId()
    if (!session.ok) return session

    const { data, error } = await savedPropertiesDb(session.supabase)
      .from('saved_properties')
      .select('id, user_id, property_id, created_at')
      .eq('user_id', session.userId)
      .order('created_at', { ascending: false })

    if (error) {
      return { ok: false, error: 'Could not load your saved properties.' }
    }

    const items = (data ?? [])
      .filter((row) => savedRowBelongsToUser(row.user_id, session.userId))
      .map((row) => toSavedProperty(row))

    return { ok: true, items }
  },
)

export const saveProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<SavePropertyResult> => {
    const property = propertyIdFromBrowser(data as PropertyInput | undefined)
    if (!property.ok) return property

    const session = await sessionUserId()
    if (!session.ok) return session

    const db = savedPropertiesDb(session.supabase)
    const { data: existing, error: readError } = await db
      .from('saved_properties')
      .select('id, user_id, property_id, created_at')
      .eq('user_id', session.userId)
      .eq('property_id', property.propertyId)
      .maybeSingle()

    if (readError) return { ok: false, error: 'Could not check your shortlist.' }
    if (existing && savedRowBelongsToUser(existing.user_id, session.userId)) {
      return { ok: true, saved: toSavedProperty(existing) }
    }

    const { data: inserted, error: insertError } = await db
      .from('saved_properties')
      .insert({
        user_id: session.userId,
        property_id: property.propertyId,
      })
      .select('id, user_id, property_id, created_at')
      .single()

    if (insertError) {
      const { data: again } = await db
        .from('saved_properties')
        .select('id, user_id, property_id, created_at')
        .eq('user_id', session.userId)
        .eq('property_id', property.propertyId)
        .maybeSingle()
      if (again && savedRowBelongsToUser(again.user_id, session.userId)) {
        return { ok: true, saved: toSavedProperty(again) }
      }
      return { ok: false, error: 'Could not save this property.' }
    }

    if (!inserted || !savedRowBelongsToUser(inserted.user_id, session.userId)) {
      return { ok: false, error: 'Could not save this property.' }
    }
    return { ok: true, saved: toSavedProperty(inserted) }
  })

export const removeSavedProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<RemoveSavedResult> => {
    const property = propertyIdFromBrowser(data as PropertyInput | undefined)
    if (!property.ok) return property

    const session = await sessionUserId()
    if (!session.ok) return session

    const db = savedPropertiesDb(session.supabase)
    const { data: existing, error: readError } = await db
      .from('saved_properties')
      .select('id, user_id, property_id')
      .eq('user_id', session.userId)
      .eq('property_id', property.propertyId)
      .maybeSingle()

    if (readError) return { ok: false, error: 'Could not check your shortlist.' }
    if (!existing) return { ok: true, removed: false }
    if (!savedRowBelongsToUser(existing.user_id, session.userId)) {
      return {
        ok: false,
        error: 'You can only remove your own saved property.',
      }
    }

    const { error: deleteError } = await db
      .from('saved_properties')
      .delete()
      .eq('id', existing.id)
      .eq('user_id', session.userId)

    if (deleteError) {
      return { ok: false, error: 'Could not remove this property.' }
    }
    return { ok: true, removed: true }
  })
