# Saved Properties production verification

Live proof on the existing Production site. Topic 1's local checklist is already completed. This file does not rebuild the feature.

## Result
- Result: FAIL
- Checked at: 2026-12-10, 20:52–20:56 UTC
- Checker: Alex Neilson (cloud-agent session on the existing Hobby Production URL)

Overall FAIL because Investor A never reached a session, so save / More Like This / remove were not observed; Investor B privacy was not observed; Runtime Logs were not reached. Sign-up on Production showed a missing browser env name. Privacy was not assumed.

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
- Signed-in /saved: not observed (no session)

## Investor A walkthrough
- Account label: Investor A (throwaway Sign up attempt on Production; password not recorded)
- What the screen showed at sign-up: `https://prei-share-org-repo-z7hd.vercel.app/auth/signup` at 2026-12-10T20:55:10Z. ACCOUNT, heading Sign up, Email, Password, button Sign up. After submit at 20:55:23Z the URL stayed on `/auth/signup`. Alert text: Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. Check .env and docs/setup/supabase-env-checklist.md.
- Saved a property from: not observed (no signed-in session; Save was never on screen)
- /saved after save: not observed
- More Like This: not observed
- Removed one saved property: not observed

## Investor B privacy check
- Second account label: Investor B (not created; stopped after Investor A sign-up failed)
- Could B see A's saved property: not observed
- B's /saved screen: not observed

Privacy not observed makes the overall result FAIL. Privacy was not assumed. A's property was never saved, so B could not be shown it.

## Deployment logs
- Project: existing Hobby project, not a new project
- Deployment: Production deployment named in the deploy-check doc (GitHub Production deployment 8412929856 for commit 446df9bcba1069648537fda4fcf334a71f371cef)
- Log view label: Runtime Logs not reached
- Time window: 2026-12-10 20:52–20:56 UTC (the Production clicks). Dashboard attempt 20:55:57 UTC
- What the logs showed: log view empty / not opened. Opening vercel.com showed the public marketing page. `https://vercel.com/login` showed Log in to Vercel (Continue with Email, Google, GitHub, ChatGPT, SAML SSO, Passkey). No Logs or Runtime Logs page opened. No log lines were seen. No cookies, keys, or tokens pasted.
- Secret values pasted: no

## Comparison
- Local checklist docs/saved-properties/verification-checklist.md: already completed; this file does not reopen it as unfinished work
- Mismatches with that checklist: live site did not complete the two-investor thought experiment, save/remove, or More Like This. Signed-out `/saved` matched the expected login redirect in `src/routes/saved.tsx`. Live Sign up failed with the missing `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` alert from `src/lib/supabase/client.ts`.
- Mismatches with docs/saved-properties/demo-script.md: demo beats 1–7 for signed-in Investor A/B were not completed on Production
- Env name check docs/saved-properties/env-var-verification.md: already done; no secret values copied here. The live Sign up alert matches a missing Production browser name. This check does not treat Saved Properties as working live.

## Fail rules applied
- Proof address was Preview, localhost, or a dashboard URL: no
- A 404 was treated as success: no
- Overall Result matches the evidence above: yes

## Out of scope
- No new hosting project
- No application code changes in this check
- No second properties table, embedding column, or CI workflow

## Raw notes

Date: 2026-12-10 20:52 UTC first pass; 20:55–20:56 UTC Investor A sign-up and log-view attempt.

Production URL: https://prei-share-org-repo-z7hd.vercel.app only.

curl home: 200. curl /saved: 307 to /login, then 200 login page.

Browser signed-out /saved: login form. Browser Sign up as Investor A: alert Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. Check .env and docs/setup/supabase-env-checklist.md. No dashboard. No Save. No /saved shortlist. No More Like This. No remove.

Investor B: not observed.
Vercel Runtime Logs: login wall, no log lines. Empty / not opened. No secrets.

No new project. No code changes.
