# Saved Properties verification checklist

## How to run the checks that already exist

- From the project folder, run the typecheck script named in `package.json`: `npm run typecheck`.
- Then run the test script named in `package.json`: `npm test` (`node --test src/**/*.test.ts`).
- Those scripts are already what `.github/workflows/pr-ci.yml` runs (install, typecheck, build, lint, test).
- Do not add a second GitHub Actions workflow. Do not add a file under `.github/workflows`. Do not edit `pr-ci.yml`.
- Automated ownership cases live in `src/server/saved-properties.test.ts` and call the real `savedRowBelongsToUser` (same function `src/server/saved-properties.ts` re-exports and uses).

## Two-investor thought experiment (Row Level Security)

- Investor A saves a property. The row's `user_id` is A's id, the same id `auth.uid()` would return for A (`public.saved_properties` in `supabase/migrations/20260415000000_saved_properties.sql`).
- Investor B signs in. B's shortlist query must not return A's row.
- If B tries to remove A's row, the database must refuse because the row does not belong to B (`saved_properties_delete_own` uses `user_id = auth.uid()`).
- Hiding Save or Remove in the browser is not the protection. Row Level Security is the lock. The helper must agree with that rule; it does not replace it.

## /saved sign-in gate

- While signed out, open `/saved` (`src/routes/saved.tsx`).
- Expect the app's existing signed-out behavior: `beforeLoad` calls `getUser()` and redirects to `/login`.
- A signed-out visitor must not see another investor's shortlist, and `listSavedProperties` must not run for them.
- Do not build a new auth system for this check.

## Save and remove

- On a listing card, Save adds the property for the signed-in investor only. The control then offers Remove. Remove drops that investor's row only.
- The same shared control, `src/components/listings/SavePropertyButton.tsx`, appears on search results. Do not build a second button.
- The browser may send a property id. It must never choose the user id (`src/server/saved-properties.ts`).

## More Like This

- More Like This (`src/components/saved/MoreLikeThis.tsx`) reuses the existing similarity helper `searchPropertiesByText` in `src/lib/property-search.ts`, which calls `match_properties`.
- It does not add a second embedding column, a new pgvector migration, or a recreated `properties` or `property_listings` table.

## Secrets

- No service role key, anon key, password, or live project URL belongs in the test or in this checklist.
