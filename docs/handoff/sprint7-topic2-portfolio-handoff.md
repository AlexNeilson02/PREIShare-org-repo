# Saved Properties portfolio handoff (Sprint 7, topic 2)

Who this is for: the PREIshare sponsor (plain language) and a future hiring manager (proof).

## What an investor can do on Monday

A signed-in investor is meant to save a property from an existing property card and from search results, then take that property off their private shortlist. They can open the Saved page from the navigation this app already has. On a saved property they can see More Like This, which reuses the similarity helper that was already in the app. The public address for that work is https://prei-share-org-repo-z7hd.vercel.app, the same Vercel Hobby project recorded in [docs/vercel-hobby-setup.md](../vercel-hobby-setup.md). A Preview URL, a copy on your own computer, and a 404 ("not found") page are not this proof. On that live address, a visitor who was not signed in was sent to Log in and did not see a shortlist; Sign up as Investor A stopped with a missing setting name, so save, Saved, More Like This, and remove were not seen. We are not saying an investor finished those signed-in clicks on Monday.

## Privacy a sponsor can repeat

Each investor can see and change only their own saves because the database returns only that person's rows. Hiding the Save button is not the protection.

What the rehearsal actually showed: on the development server, a signed-out visit to Saved landed on the existing Log in page (ACCOUNT, Log in, Email, Password) and did not show a shortlist. There was no second test account. Privacy between two investors was not tested. I am not calling it proven.

## What we did not claim

We did not claim a second investor could not see the first shortlist. We did not claim save, remove, or More Like This were finished in a signed-in session on the public site. We did not treat a green host dashboard as proof that those clicks worked.

## What changed since the topic 1 handoff

Earlier note: [sprint7-topic1-saved-properties-handoff.md](./sprint7-topic1-saved-properties-handoff.md).

Topic 1's shortlist is done and live on the same Production URL. That earlier note said the feature was not on Production yet. That warning is outdated because this topic merged `feature/saved-properties` onto `main` and checked the same Production URL.

Feature branch that was merged: `feature/saved-properties`.

"Live" here means the shortlist code is on that public address. It does not mean the signed-in walkthrough passed. [production-verification.md](../saved-properties/production-verification.md) records Result: FAIL for save, More Like This, remove, Investor B, and runtime logs.

## Delivery proof

- Demo script: [../saved-properties/demo-script.md](../saved-properties/demo-script.md)
- What the rehearsal showed: [../saved-properties/demo-rehearsal.md](../saved-properties/demo-rehearsal.md)
- Green merge (pr-ci is the existing automatic check in `.github/workflows/pr-ci.yml`, job name `quality`; that workflow was left unchanged; no second workflow was added): [../saved-properties/merge-record.md](../saved-properties/merge-record.md). That record says Gate 1 (pr-ci) was green on pull/85 and Gate 2 (human review) was not complete (privacy needs-info). This step did not click Merge. GitHub already showed pull/85 squash-merged as `446df9bc` from `feature/saved-properties`. A green automatic check is not permission to skip the human review.
- Environment-variable name check (an environment variable is a named setting the live site reads; names only; values stay in the host dashboard, not in git): [../saved-properties/env-var-verification.md](../saved-properties/env-var-verification.md)
- Production verification (a Production URL is the public address of the live site; Hobby means the existing free Vercel project from Sprint 1, not a new project): [../saved-properties/production-verification.md](../saved-properties/production-verification.md)

More Like This reused the existing similarity helper. No second embedding column was added.

## What a hiring manager can check

I directed an agent to draft delivery notes, then I judged those notes against the Saved Properties feature that already existed. I did not treat a preview link as the live site. I did not paste secrets, passwords, or connection strings. This file is the portfolio piece for delivery, not a second feature build. The six notes listed at the bottom are the proof shelf.

## Honest next actions

- Ask the sponsor which extra shortlist detail they want next on this same app.
- Practice the one-sentence privacy explanation in an interview: each investor can see and change only their own saves because the database returns only that person's rows.
- On the same Hobby project, confirm the four setting names from the environment-variable check so a signed-in investor can actually open Saved.

## What we did not do

No new app. No recreated properties table. No second saved_properties table. No second embedding column. No second CI workflow. No new Vercel project. No secrets in this file. Topic 2's job was to deliver the feature that topic 1 already built, on the same site.

## Notes this handoff is based on

- [docs/handoff/sprint7-topic1-saved-properties-handoff.md](./sprint7-topic1-saved-properties-handoff.md)
- [docs/saved-properties/demo-script.md](../saved-properties/demo-script.md)
- [docs/saved-properties/demo-rehearsal.md](../saved-properties/demo-rehearsal.md)
- [docs/saved-properties/merge-record.md](../saved-properties/merge-record.md)
- [docs/saved-properties/env-var-verification.md](../saved-properties/env-var-verification.md)
- [docs/saved-properties/production-verification.md](../saved-properties/production-verification.md)
