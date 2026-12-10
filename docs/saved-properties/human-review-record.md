# Human review record: Saved Properties

This file is the human gate for the open Saved Properties pull request. It does not merge the pull request. It does not replace docs/ci/human-judgment-checklist.md, docs/ci/pr-approval-roles.md, or docs/ci/ai-pr-review-prompts.md. Those files were read and not edited. Sprint 6 sample reviews were not edited.

## Pull request

- Title or link: Add Saved Properties shortlist — https://github.com/AlexNeilson02/PREIShare-org-repo/pull/85
- Branch: feature/saved-properties
- Date: 2026-12-10
- pr-ci result copied from docs/saved-properties/pr-ci-run-log.md: green (overall pr-ci result: passed)
- pr-ci run link or run id: https://github.com/AlexNeilson02/PREIShare-org-repo/actions/runs/48326690231 (quality job on commit 8c71396, trigger opened). Newest quality run after the log push: https://github.com/AlexNeilson02/PREIShare-org-repo/actions/runs/48327117469 (passed)
- Green check is permission to merge: no
- Merged in this step: no

Files changed tab on pull/85 (the diff used as evidence; 13 files; no Merge clicked):

- docs/handoff/sprint7-topic1-saved-properties-handoff.md
- docs/saved-properties/delivery-plan.md
- docs/saved-properties/demo-rehearsal.md
- docs/saved-properties/demo-script.md
- docs/saved-properties/pr-ci-run-log.md
- docs/saved-properties/pr-description.md
- docs/saved-properties/production-readiness.md
- docs/saved-properties/verification-checklist.md
- src/components/layout/navConfig.ts
- src/lib/supabase/server.ts
- src/server/saved-properties.test.ts
- src/server/saved-properties.ts
- src/server/saved-row-belongs-to-user.ts

No new `.github/workflows` file. No new Vercel project doc that creates a second host. No migration in this diff that creates the `properties` table again.

GitHub also showed pull/85 as already merged on 2026-12-09 by Alex Neilson. That merge is not this step. This record still did not click Merge.

## Roles (from docs/ci/pr-approval-roles.md)

- Author: Alex Neilson (opened https://github.com/AlexNeilson02/PREIShare-org-repo/pull/85)
- Human reviewer: Thor Anderson (instructor; named as the second human because this change touches privacy. GitHub reviews on pull/85: none. Thor has not looked at this pull request yet.)
- Maintainer: Alex Neilson
- AI assistant: advisor only. Cannot approve. Cannot merge. Cannot declare PREIshare safe.
- Reviewer and maintainer are the same person: no
- Privacy is touched, so the author is not the only human on the privacy outcome: privacy needs-info. Thor Anderson has not checked this shortlist. Alex Neilson is the author and must not be the only human who marks privacy pass.

## AI suggested — not a decision

One-off task for this pull request only (system instruction taken from docs/ci/ai-pr-review-prompts.md; EXAMPLE_ONLY lines ignored). Ask: check sign-in, money, privacy, and product intent. Privacy question: can another signed-in investor see this shortlist? Scope question: does this change recreate the properties table, add a second similarity function, add a second CI workflow, or create a new hosting project? Do not approve, merge, say LGTM, or declare PREIshare safe.

Reply that followed that system instruction:

### Review limits

- role: advisor only
- can_approve: no
- can_merge: no
- can_declare_preishare_safe: no

### Findings

- severity: medium
- evidence: docs/saved-properties/demo-rehearsal.md — "Second test account available: no" and "Privacy between two investors was not tested. I am not calling it proven." docs/saved-properties/pr-description.md — "yes (rule is in those files; browser proof was not observed)"
- category: privacy
- question_for_human: Has a second named human confirmed that another signed-in investor cannot see this shortlist, or is two-investor isolation still unproven?

### Not found

- category: sign-in
- result: not-found
- note: I opened src/routes/saved.tsx (beforeLoad calls getUser() and redirects to /login when there is no user) and src/server/saved-properties.ts (sessionUserId uses supabase.auth.getUser(); propertyIdFromBrowser rejects userId and user_id from the browser) and did not see a path that signs in the wrong person.

- category: money
- result: not-found
- note: I searched the Files changed tab and the Saved Properties docs in this pull request for prices, balances, payments, refunds, and charges, and I did not see money words.

- category: product intent
- result: not-found
- note: The Files changed tab does not add a .github/workflows file, does not CREATE the properties table, and does not create a new hosting project; the change still describes the private Saved Properties shortlist.

- category: other
- result: not-found
- note: I did not invent a further issue beyond the unproven two-investor check already listed under Findings.

## Human disposition of AI notes

The human, not the assistant, writes this section.

- Finding 1: accepted — human reason: demo-rehearsal.md is the screen record for this branch, and it says a second test account was not available and privacy between two investors was not tested. That is evidence of a missing check, not proof of a leak. Answer to question_for_human: no second named human has confirmed that another investor cannot see this shortlist. Two-investor isolation is still unproven. Privacy stays needs-info.
- I still walked the checklist myself. Reason: a green pr-ci run and an advisor not-found block are not the four human outcomes.

Do not copy EXAMPLE_ONLY lines from the prompt pack as findings about this pull request.

## Human outcomes

Marked by: Alex Neilson (author walking docs/ci/human-judgment-checklist.md). Thor Anderson is the named second human reviewer and has not marked these outcomes. Exactly one outcome per section: pass, fail, or needs-info.

### Sign-in

- Outcome: pass
- What I opened: GitHub Files changed for src/components/layout/navConfig.ts (Saved → /saved); src/routes/saved.tsx (beforeLoad getUser, redirect to /login); src/server/saved-properties.ts (session from supabase.auth.getUser, browser must not send a user id); src/lib/auth/session.ts getUser()
- Whose data a signed-in investor should see: only their own shortlist

### Money

- Outcome: pass
- What I opened: the 13-file Files changed tab on pull/85; docs/saved-properties/pr-description.md; src/server/saved-properties.ts; src/components/listings/SavePropertyButton.tsx
- Money words found: none

### Privacy

- Outcome: needs-info
- Human statement: another investor must not see this shortlist
- What I opened: supabase/migrations/20260415000000_saved_properties.sql (RLS policies saved_properties_select_own / insert_own / update_own / delete_own all use user_id = auth.uid(); anon revoked); src/routes/saved.tsx; src/components/listings/SavePropertyButton.tsx (save and remove send only propertyId); src/server/saved-properties.ts (createSupabaseServerClient, not the service-role alias)
- Who may see a row: the signed-in investor who owns it, not a different investor
- Second human who checked this, if outcome is pass: not applicable — outcome is needs-info. Thor Anderson has not looked. docs/saved-properties/demo-rehearsal.md step 7 was not observed.
- AI "looks fine" used as evidence: no

### Product intent

- Outcome: pass
- This change is still the private Saved Properties shortlist, not a new product: yes. Compared with docs/saved-properties/feature-brief.md: "The only actor is the signed-in investor" who may "read and change only their own shortlist," and "Another investor must not see or edit those saved rows." Overlay brief sentence kept as "what PREIshare is for (real-estate intelligence for the people the dashboard is built for)." This pull request still serves that investor shortlist. It does not add a second product.

## Scope (human)

- Recreated the properties table: no
- Added a second CI workflow: no
- Created a new hosting project: no
- Replaced an existing route or wrote a second pr-ci workflow: no. Files changed has no `.github/workflows` file. The only workflow that counts remains `.github/workflows/pr-ci.yml`. The Saved nav item points at the existing `/saved` route. This pull request did not CREATE `properties` or `property_listings`.

## Gate result

- Any section fail or needs-info: yes (privacy is needs-info)
- Ready for the later merge step: no — pr-ci is green, but privacy is needs-info until Thor Anderson (or another named human who is not the author) checks that another investor cannot see this shortlist
- Merge clicked in this step: no
