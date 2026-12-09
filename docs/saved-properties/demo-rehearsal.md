# Saved Properties demo rehearsal

## Where I rehearsed

- Date: 2026-12-09
- Branch: feature/saved-properties
- Script followed: docs/saved-properties/demo-script.md
- Place: local development server only
- Local address I opened: http://localhost:3000/
- This was not the Production URL and not a Preview URL.
- Test investor label (no password): none. This environment had no test investor account.

## Steps I followed

### Script step: 1. Sign in as Investor A

- What the script told me to do: Open the existing Log in page, sign in as Investor A, and see the investor dashboard without typing a user id.
- What I did: Opened http://localhost:3000/login while signed out. I did not type a password. I did not complete Log in because I have no test investor account here.
- What I saw (heading, button, list, or error text): ACCOUNT. Heading Log in. Fields Email and Password. Button Log in. No box that asked for a user id.
- Result: not observed

### Script step: 2. Save a property from a card

- What the script told me to do: On a property card, click Save and watch it become Saved — Remove.
- What I did: Opened http://localhost:3000/dashboard/listings while signed out, looking for a listing card with Save.
- What I saw (heading, button, list, or error text): The app sent me to the Log in page (ACCOUNT, Log in, Email, Password, Log in). I never saw a listing card or a Save button.
- Result: not observed

### Script step: 3. Show the same control on search results

- What the script told me to do: Open search, run a search, then click Save on one result.
- What I did: Opened http://localhost:3000/search. I saw the search form. I typed cabin and clicked Search.
- What I saw (heading, button, list, or error text): SEMANTIC SEARCH. Heading PREIshare property search. Field Search. Button Search. After the click, the page showed Search failed. No result list. No Save button.
- Result: failed

### Script step: 4. Open Saved

- What the script told me to do: Click the nav label Saved and see Saved properties for the signed-in account.
- What I did: While signed out I opened http://localhost:3000/saved. The home page I opened first had no Saved nav link. I did not type a user id.
- What I saw (heading, button, list, or error text): The address became http://localhost:3000/login. I saw ACCOUNT, Log in, Email, Password, and Log in. I did not see the heading Saved properties and I did not see a shortlist row.
- Result: not observed

### Script step: 5. Open More like this

- What the script told me to do: Point at More like this on a saved row.
- What I did: I never reached a signed-in Saved page, so I could not open More like this.
- What I saw (heading, button, list, or error text): not observed
- Result: not observed

### Script step: 6. Remove one

- What the script told me to do: Click Saved — Remove on the card or search result.
- What I did: I never reached a signed-in Save button, so I could not click Saved — Remove.
- What I saw (heading, button, list, or error text): not observed
- Result: not observed

### Script step: 7. Second investor cannot see the first shortlist

- What the script told me to do: Sign out, log in as Investor B, open Saved, and confirm A's property is absent.
- What I did: I did not sign in as Investor A or Investor B. I have no second test investor account.
- What I saw (heading, button, list, or error text): not observed
- Result: not observed

### Signed-out visit to /saved

- What I did: Opened http://localhost:3000/saved in a signed-out browser session, not the Production URL.
- Where I landed: http://localhost:3000/login
- What I saw: ACCOUNT. Heading Log in. Fields Email and Password. Button Log in. No Saved properties heading. No user-id box. No other investor's shortlist.
- Result: worked

## Mismatches with the script

- Script step 1: I could not sign in. This environment had no test investor account, so I never saw the dashboard as Investor A.
- Script step 2: Listing cards with Save were not on screen. /dashboard/listings sent a signed-out visitor to Log in.
- Script step 3: Search showed Search failed instead of a result with Save.
- Script step 4: There was no Saved nav link on the home page I opened. Direct /saved sent me to Log in instead of Saved properties. That matches the signed-out gate, not the signed-in Saved beat.
- Script steps 5, 6, and 7: not observed. I never saw More like this, Saved — Remove, or a second investor's Saved page.

## Privacy note

- Second test account available: no
- What I tried: Not run. I do not have a second test investor account.
- What I saw: not observed
- Privacy between two investors was not tested. I am not calling it proven.

## What I will tell the sponsor

I rehearsed on the local development server at http://localhost:3000/, not on the public Production URL. A signed-out visit to /saved sent me to the existing Log in page and did not show a shortlist. I could not sign in as a test investor here, so Save, Saved — Remove, More like this, and a second-investor privacy check were not observed. I am not saying this feature is merged or live.

## Honesty check

I wrote the facts from the screen first. These sentences match what I saw. I removed any sentence an agent added that I did not observe. No password, API key, or .env value is in this file.
