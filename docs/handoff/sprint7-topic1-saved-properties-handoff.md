# Saved Properties handoff (Sprint 7, topic 1)

Who this is for: the sponsor (plain language) and topic 2 (the person who will open the pull request).

## Sponsor story

A signed-in investor can keep a private shortlist of properties they chose to save. Other investors must not see or change that list. Hiding a button in the browser is not the protection.

The investor can save a listing that already exists, remove it from their own list, open a Saved page that requires sign-in, and from a saved listing see similar properties. A visitor who is not signed in must not open that page.

## What is on the branch (not on Production yet)

- Feature branch name: `feature/saved-properties`
- This note does not mean the public site already has Save, /saved, or More Like This.
- More Like This reuses the existing similarity helper. No second embedding column was added.
- The properties table, pgvector, and match_properties were not recreated.
- Production still deploys from `main` on the one existing Vercel Hobby project. A healthy Production URL today means the current public site loads; it does not mean this shortlist is live.

## Privacy decision

Row Level Security on `saved_properties` limits each investor to their own rows (the signed-in user id). Row Level Security means the database itself refuses another investor's rows. Hiding the Save button in the browser is not enough, because a hidden button can still be called.

## Files this topic added or changed

Topic 1 added or changed these paths on `feature/saved-properties`:

- `docs/saved-properties/feature-brief.md`
- `supabase/migrations/20260415000000_saved_properties.sql`
- `docs/saved-properties/data-model.md`
- `src/types/saved-property.ts`
- `src/types/index.ts`
- `src/server/saved-properties.ts`
- `src/server/saved-row-belongs-to-user.ts`
- `src/components/listings/SavePropertyButton.tsx`
- `src/components/listings/ListingCard.tsx`
- `src/components/search/SearchResults.tsx`
- `src/routes/search.tsx`
- `src/lib/supabase/server.ts`
- `src/components/saved/MoreLikeThis.tsx`
- `src/routes/saved.tsx`
- `src/components/layout/navConfig.ts`
- `src/server/saved-properties.test.ts`
- `docs/saved-properties/verification-checklist.md`
- `docs/saved-properties/production-readiness.md`

`.github/workflows/pr-ci.yml` already existed and was left unchanged. Do not add a second workflow.

## What topic 2 must do (in this order)

1. Open a pull request from `feature/saved-properties`. A pull request is a separate line of Git work that is not yet combined into the main project. Do not merge from this note.
2. Wait until the existing pr-ci check in `.github/workflows/pr-ci.yml` is green. Do not add a second workflow.
3. Human review using `docs/ci/human-judgment-checklist.md`, `docs/ci/ai-pr-review-prompts.md`, and `docs/ci/branch-protection-checklist.md` (the Sprint 6 checklists).
4. Merge only after both the green check and the human review. Merge means combining the reviewed branch into `main` so the existing Hobby project can pick it up.
5. On the same Production URL `https://prei-share-org-repo-z7hd.vercel.app` (the one Vercel Hobby project from Sprint 1; see `docs/vercel-hobby-setup.md` and `docs/saved-properties/production-readiness.md`), check Save, Remove, `/saved`, and More Like This. Do not create a new hosting project.

## Open risks a sponsor can read

- Until topic 2 merges, the public site will not show this feature. Sponsors who open the live URL today will see the current site, not Save, Saved, or More Like This.
- Two investors must never see each other's saves. The database rule is what enforces that, not a hidden button. If that rule is missing on the live database, another investor could reach someone else's shortlist even when the website looks correct.
- If the new database change is not applied on the live database, Save can fail after the website updates. Topic 2 confirms that with whoever manages Supabase. An environment variable is a setting stored outside the code, often in the host dashboard. The key lives in the host dashboard, not in this file.
- This course stays on the free Hobby plan. Topic 2 must not add cron jobs, Fluid Compute, a long runtime, a paid add-on, a second hosting project, or a second GitHub check just to ship the shortlist.

## Notes this handoff is based on

- `docs/saved-properties/feature-brief.md`
- `docs/saved-properties/data-model.md`
- `docs/saved-properties/verification-checklist.md`
- `docs/saved-properties/production-readiness.md`

## What we did not do

No new app, no new properties table, no second embedding column, no second CI workflow, no new Vercel project, no secrets in this file. Topic 1 did not open the pull request, merge to `main`, or deploy. Those actions belong to topic 2. The next tutorial step only confirms the current Production URL still loads.
