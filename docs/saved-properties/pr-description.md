# Pull request proposal: Saved Properties shortlist

## Proposal identity

This document is a proposal to merge the branch `feature/saved-properties` into `main`.
It is not a second copy of the PREIshare app, not a new repository, and not a new hosting project.
It does not replace `docs/onboarding/pr-description.md`. That Sprint 1 file stays as it is.

Status: not opened yet. Not merged. Not verified on the Production URL.
Opening the pull request is the next step. Merging waits until the existing checks are green and a human has reviewed.

Source: `docs/saved-properties/delivery-plan.md`.

## User-visible change

A signed-in investor can:

- Save a listing that already exists, remove it from their own shortlist, open a sign-in-gated `/saved` page, and see similar listings from the search this app already had (`docs/saved-properties/delivery-plan.md`, `docs/saved-properties/demo-script.md`).
- Save and remove with the existing button that says Save, then Saved — Remove (`src/components/listings/SavePropertyButton.tsx` on `src/components/listings/ListingCard.tsx` and `src/components/search/SearchResults.tsx`).
- Open `/saved`, which is titled Saved properties and sends a visitor who is not signed in to the existing login page (`src/routes/saved.tsx`, nav label Saved and path `/saved` in `src/components/layout/navConfig.ts`).
- See More like this on a saved row (`src/components/saved/MoreLikeThis.tsx`).

This proposal does not add a new app, a new `properties` table, a second embedding column, a second CI workflow, or a new Vercel project.

## Privacy risk

One investor must not read or change another investor's saved rows. The database rule on `saved_properties` limits each signed-in person to rows where `user_id` matches that person (`supabase/migrations/20260415000000_saved_properties.sql`). The server loads and changes rows for the signed-in session only and must not take a user id from the browser (`src/server/saved-properties.ts`). Hiding Save in the browser is not that rule. Naming this risk is not the same as declaring the app safe.

Rehearsal evidence: not observed. `docs/saved-properties/demo-rehearsal.md` says a second test account was not available, the two-investor check was not run, and privacy between two investors was not tested. It does not call privacy proven. The only related rehearsal that worked was a signed-out visit to `/saved`, which landed on `/login` and did not show a shortlist.

## How to demo

Follow `docs/saved-properties/demo-script.md`. Do not invent steps that file does not contain.

1. Sign in as Investor A on the existing Log in page (`docs/saved-properties/demo-script.md` step 1; `src/routes/login.tsx`).
2. Click Save on a property card, then show the same Save control on a search result (`docs/saved-properties/demo-script.md` steps 2–3; `src/components/listings/ListingCard.tsx`, `src/components/search/SearchResults.tsx`, `src/components/listings/SavePropertyButton.tsx`).
3. Click the nav label Saved. The address ends in `/saved` (`docs/saved-properties/demo-script.md` step 4; `src/components/layout/navConfig.ts`, `src/routes/saved.tsx`).
4. Point at More like this on a saved row before you remove the only remaining save (`docs/saved-properties/demo-script.md` step 5; `src/components/saved/MoreLikeThis.tsx`).
5. Click Saved — Remove on the card or search result, then optionally sign in as Investor B and open Saved (`docs/saved-properties/demo-script.md` steps 6–7; `src/components/listings/SavePropertyButton.tsx`).

Rehearsal result (from `docs/saved-properties/demo-rehearsal.md` only): blocked for the signed-in walkthrough. Local address was `http://localhost:3000/`, not Production. Signed-out `/saved` sent the visitor to Log in (worked). Search showed Search failed (failed). Save, Saved — Remove, More like this, and Investor B were not observed. This is not a passing rehearsal.

## Checks that must be green before merge

Source: `.github/workflows/pr-ci.yml`. Do not edit that file. Do not add a workflow.

Job name copied from that file: quality

These existing checks must pass:

- install
- typecheck
- build
- lint
- test

A green check means those automated steps passed. It is not human approval. It is not Production proof.

## Limits

- An AI review may advise only. It must not approve, merge, or declare PREIshare safe. See `docs/ci/ai-pr-review-prompts.md`.
- Do not paste EXAMPLE_ONLY lines from that file. They are a shape sample, not findings about this branch.
- No passwords, service-role keys, or connection strings belong in this note.

## Claim check

| Claim | Evidence file already on this branch | Matches? |
| --- | --- | --- |
| Investor can open a signed-in /saved page | src/routes/saved.tsx | yes |
| Save and remove appear on cards and search results | src/components/listings/SavePropertyButton.tsx, src/components/listings/ListingCard.tsx, src/components/search/SearchResults.tsx | yes |
| Shortlist is private to the signed-in investor | supabase/migrations/20260415000000_saved_properties.sql, src/server/saved-properties.ts | yes (rule is in those files; browser proof was not observed) |
| Rehearsal result above | docs/saved-properties/demo-rehearsal.md | yes |
| Required checks are install, typecheck, build, lint, test | .github/workflows/pr-ci.yml | yes |

## Out of scope

This file does not open the pull request, merge it, or prove the Production URL.
