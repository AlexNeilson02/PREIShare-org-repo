# Environment variable name check — Saved Properties

This file records **names only**. It does not contain secret values, pasted keys, or connection strings.

Compared:

- `.env.example` (names only; placeholders were not copied)
- `docs/setup/supabase-env-checklist.md`
- `docs/env-var-checklist.md` (not in this tree; see extra names)
- Existing Vercel Hobby project named in `docs/saved-properties/production-deploy-check.md`
- Production URL named in that same deploy check (not a Preview URL, not localhost)

No new Vercel project was created. No new Supabase project was created.

Project used: the existing Hobby project from `docs/vercel-hobby-setup.md` / `docs/saved-properties/production-deploy-check.md` (stable Production URL `https://prei-share-org-repo-z7hd.vercel.app`). Settings → Environment Variables was not opened in this environment (no host-dashboard session). Names not seen on the Production column are recorded as missing for this ship. An instructor with access to that same project still needs to confirm the Production list. No values were typed into chat.

## Name presence on the existing Production environment

| Name | In .env.example | In docs/setup/supabase-env-checklist.md | In docs/env-var-checklist.md | On existing Vercel Production | Ship count |
| --- | --- | --- | --- | --- | --- |
| VITE_SUPABASE_URL | yes | yes | no (file not in this tree) | missing | missing |
| VITE_SUPABASE_ANON_KEY | yes | yes | no (file not in this tree) | missing | missing |
| SUPABASE_URL | yes | yes | no (file not in this tree) | missing | missing |
| SUPABASE_SERVICE_ROLE_KEY | yes | yes | no (file not in this tree) | missing | missing |

Extra names from the checklists, if any (names only): none from `docs/setup/supabase-env-checklist.md` beyond the four rows. `docs/env-var-checklist.md` is not in this tree (also noted in `docs/sprint4-topic2-handoff.md`). Code also reads `SUPABASE_ANON_KEY` as a server fallback in `src/lib/supabase.server.ts`; that name is not in `.env.example` and was not counted as a Production ship name.

Values copied into this file: none.

## What a missing name would break

One plain sentence per name. No values.

- If `VITE_SUPABASE_URL` is missing on Production: the browser cannot find the existing Supabase project, so sign-in fails and `/saved` cannot load that investor's shortlist.
- If `VITE_SUPABASE_ANON_KEY` is missing on Production: the browser client cannot make Row Level Security requests, so sign-in and saved-property reads fail.
- If `SUPABASE_URL` is missing on Production: server code that reads this unprefixed name cannot reach Supabase, so server functions that list or change saved rows can fail even when the browser name is set.
- If `SUPABASE_SERVICE_ROLE_KEY` is missing on Production: only server paths that read this name break. This name must not gain a `VITE_` prefix, because that prefix would send a key that bypasses Row Level Security to the browser.

`createSupabaseServerClient` in `src/lib/supabase.server.ts` may fall back from `SUPABASE_URL` to `VITE_SUPABASE_URL` and from `SUPABASE_ANON_KEY` to `VITE_SUPABASE_ANON_KEY`. `createSupabaseServiceRoleClient` (used by More like this / `searchPropertiesByText`) requires `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` with no `VITE_` fallback. The browser client in `src/lib/supabase/client.ts` reads only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

## Agent correction log

- Agent invented a secret value or example key: no
- Agent suggested a new Vercel or Supabase project: no
- Preview-only names treated as missing for Production: yes — Production column was not seen, so no name was counted as present. Preview-only would also have been missing.
- Service role key kept without a VITE_ prefix: yes
