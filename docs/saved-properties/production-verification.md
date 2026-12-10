# Saved Properties production verification

Live proof on the existing Production site. Topic 1's local checklist is already completed. This file does not rebuild the feature.

## Result
- Result: FAIL
- Checked at: 2026-12-10, 20:52 UTC
- Checker: Alex Neilson (cloud-agent session on the existing Hobby Production URL)

Overall FAIL because (1) `docs/saved-properties/env-var-verification.md` did not confirm the four Production names as present, so this step must not paper over that earlier check, (2) Investor A save / More Like This / remove were not observed (no test account used; no password typed), (3) Investor B privacy was not observed, and (4) Production runtime logs were not opened.

## Production URL
- Copied from: docs/saved-properties/production-deploy-check.md
- URL used: https://prei-share-org-repo-z7hd.vercel.app
- Same existing Hobby project as Sprint 1: yes
- This address is a Preview URL, localhost, or the host dashboard: no

Rejected, not used as proof: git-hash unique deployment URL already listed in the deploy-check (`https://prei-share-org-repo-z7hd-1hv7zfy2m-alexneilson02s-projects.vercel.app`).

## HTTP status and screen
- How you checked: `curl -sS -o /dev/null -w "%{http_code}\n"` on the Production URL; then the same with `-L`; then a signed-out browser open of `/` and `/saved`
- Home status code: 200
- Home screen: kicker TANSTACK START BASE TEMPLATE; heading Start simple, ship quickly.; buttons Open investor dashboard, About This Starter, Router Guide. Address stayed on the stable Production URL.
- Host 404 or NOT_FOUND seen: no
- Signed-out /saved: HTTP 307 Location `/login`, then final HTTP 200 at `https://prei-share-org-repo-z7hd.vercel.app/login`. Browser: ACCOUNT, heading Log in, Email, Password, button Log in. Did not show Saved properties, Shortlist, or a host 404.
- Signed-in /saved: not observed

## Investor A walkthrough
- Account label: not observed (no test investor A session)
- Saved a property from: not observed
- /saved after save: not observed
- More Like This: not observed
- Removed one saved property: not observed

## Investor B privacy check
- Second account label: not observed
- Could B see A's saved property: not observed
- B's /saved screen: not observed

Privacy not observed makes the overall result FAIL. Privacy was not assumed.

## Deployment logs
- Project: existing Hobby project, not a new project
- Deployment: Production deployment named in the deploy-check doc (GitHub Production deployment 8412929856 for commit 446df9bcba1069648537fda4fcf334a71f371cef)
- Log view label: not opened (Logs / Runtime Logs page was not opened in this environment)
- Time window: not observed
- What the logs showed: not observed
- Secret values pasted: no

Empty Hobby logs were not seen. Invented log lines were not written.

## Comparison
- Local checklist docs/saved-properties/verification-checklist.md: already completed; this file does not reopen it as unfinished work
- Mismatches with that checklist: live site did not complete the two-investor thought experiment, save/remove, or More Like This. Signed-out `/saved` matched the expected login redirect in `src/routes/saved.tsx`.
- Mismatches with docs/saved-properties/demo-script.md: demo beats 1–7 for signed-in Investor A/B were not run on Production
- Env name check docs/saved-properties/env-var-verification.md: already done; no secret values copied here. That file recorded all four Production names as missing because the Production column was not opened. This live check stopped rather than treating those names as present.

## Fail rules applied
- Proof address was Preview, localhost, or a dashboard URL: no
- A 404 was treated as success: no
- Overall Result matches the evidence above: yes

## Out of scope
- No new hosting project
- No application code changes in this check
- No second properties table, embedding column, or CI workflow

## Raw notes

Date: 2026-12-10 20:52 UTC.

Read, not edited: production-deploy-check.md, env-var-verification.md, verification-checklist.md, demo-script.md, src/routes/saved.tsx.

Production URL copied: https://prei-share-org-repo-z7hd.vercel.app. Allowed: stable, no branch name, no git hash, not localhost, not dashboard.

Env-var file: four names ship count missing. Did not copy values. Did not treat that as a Production pass. Stopped the signed-in walkthrough rather than paper over it.

curl home without -L: 200, url https://prei-share-org-repo-z7hd.vercel.app/, 0 redirects.
curl home with -L: 200, same URL.

curl /saved without -L: 307, location /login.
curl /saved with -L: final 200 at https://prei-share-org-repo-z7hd.vercel.app/login. Body has Log in, Email, Password. No Saved properties. No NOT_FOUND.

Browser home: same Production URL, template home, not 404.
Browser signed-out /saved: landed on /login, ACCOUNT, Log in, Email, Password. Did not sign in. Did not type a password.

Investor A save / More Like This / remove: not observed.
Investor B: not observed. Privacy not observed.
Runtime logs: not opened.

No new Vercel project. No code changes. No secrets.
