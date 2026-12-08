# Saved properties data model

## Migration file

- Path: `supabase/migrations/20260415000000_saved_properties.sql`
- Creates: `public.saved_properties`, unique `(user_id, property_id)`, index on `user_id`, RLS, four policies
- Does not create: `properties`, `property_listings`, pgvector, an embedding column, or `match_properties`

## Columns (later steps must keep these names)

| Column | Type | Rule |
| --- | --- | --- |
| `id` | uuid | primary key, default `gen_random_uuid()` |
| `user_id` | uuid | not null, references `auth.users(id)` on delete cascade, compared to `auth.uid()` |
| `property_id` | uuid | not null, references the existing listings table on delete cascade |
| `created_at` | timestamptz | not null, default `now()` |

## Foreign key target

- Listings table used: `public.property_listings`
- Why this name: the feature brief says Save points at the listings table the app already reads, and that table is `property_listings` (dashboard listing cards query it; this migration does not use the older sample-search `properties` table as the shortlist parent).
- This migration does not CREATE that table: yes

## Policies (plain language)

| Policy | Action | Who | Rule |
| --- | --- | --- | --- |
| `saved_properties_select_own` | SELECT | authenticated | USING `user_id = auth.uid()` |
| `saved_properties_insert_own` | INSERT | authenticated | WITH CHECK `user_id = auth.uid()` |
| `saved_properties_update_own` | UPDATE | authenticated | USING and WITH CHECK `user_id = auth.uid()` |
| `saved_properties_delete_own` | DELETE | authenticated | USING `user_id = auth.uid()` |
| (none) | any | anon | no policy; privileges revoked |

## Second-pass review (read the SQL before apply)

- Reviewed SQL before apply: yes
- Reviewer: cloud agent on `feature/saved-properties`
- Date: 2026-12-07
- Checklist:
  - This file only creates `saved_properties`: yes (no `CREATE`/`ALTER`/`DROP` of listings tables)
  - Every policy mentions `auth.uid()`: yes
  - Could I insert another person's `user_id`?: no (`WITH CHECK (user_id = auth.uid())` on INSERT; UPDATE has both `USING` and `WITH CHECK`)
  - `USING (true)`: none
  - Secrets: none
  - No `CREATE EXTENSION vector`, no embedding column, no `match_properties`, no `pr-ci.yml` change
- Problems sent back: none. Foreign key uses `public.property_listings` to match the feature brief, not the scaffold's sample `public.properties`.

## Apply status

- Existing Supabase project label only (no URL with a key, no password): existing PREIshare project from earlier sprints (dashboard not opened this step)
- Applied / Not applied yet: Not applied yet
- New Supabase project created: no

## Risks

- A hidden Save button is not isolation. These policies are.
- The service role bypasses RLS. That key is not in this repo.
