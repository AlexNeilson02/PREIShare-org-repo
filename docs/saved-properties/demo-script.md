# Saved Properties sponsor demo script

Audience: a sponsor who does not write code.
Branch: feature/saved-properties
This file is the talk track only. It is not the rehearsal notes and not a pull request.

## Who this is for

We will click through the private Saved list in the PREIshare app you already have. We will not tour code, and we will not claim this branch is already on the public site.

## What not to claim

Say these limits out loud if the sponsor asks "is this a new site?"

- This is not a new website and not a new hosting project. It is the same PREIshare app.
- We did not add a second embedding column, and we did not add a new similarity function. More like this reuses the search this app already had.
- This script is not proof the change is merged, and it is not proof it is already on the public Production URL.
- We will not show passwords, keys, or .env values.
- Hiding the Save button is not what keeps the list private.

## People in the demo

- Investor A: the test account that saves a property. Do not write the password here.
- Investor B: a different test account you already have. Used only to show B cannot see A's shortlist. Do not create a new database.

Learner note (do not read as a lecture): each shortlist row belongs to the signed-in account. That is the per-account database rule. The sponsor should hear only that this list belongs to the person who is signed in.

## Click map

Every beat below must appear in this table. Paths must be files that already exist.

| Beat | What you click | Words on screen | File this click maps to | Why this shows the list is private |
| --- | --- | --- | --- | --- |
| Sign in as Investor A | The existing Log in button | Page title Log in, fields Email and Password, button Log in | src/routes/saved.tsx sends a visitor who is not signed in to /login; src/routes/login.tsx is that existing login page | The shortlist is not a public page |
| Save from a property card | Save, then Saved — Remove. While it waits: Saving… | The card still shows status, title, and city, plus the save button | src/components/listings/ListingCard.tsx and src/components/listings/SavePropertyButton.tsx | The save belongs to this signed-in account, not a shared company list |
| Same control on search | Save on one result, then Saved — Remove. While it waits: Saving… | Result still shows title, description, and Similarity, plus the same save button | src/components/search/SearchResults.tsx and src/components/listings/SavePropertyButton.tsx | Search listings are shared. Only the shortlist row is private |
| Open Saved | Nav label Saved | Path is /saved, not /saved-properties. Page kicker Shortlist. Title Saved properties. Empty sentence: You have not saved any properties yet. | src/components/layout/navConfig.ts and src/routes/saved.tsx | The page loads this account's rows. Do not type a user id in the address |
| More like this | Point at the More like this block on a saved row | Heading More like this. Waiting: Looking for similar listings…. Empty: No similar listings yet. | src/components/saved/MoreLikeThis.tsx | Suggestions are similar listings, not another investor's private saves. No new embedding column |
| Remove one | Saved — Remove. While it waits: Removing… | The same button that said Save now says Saved — Remove | src/components/listings/SavePropertyButton.tsx on the card or search result you already used | This account removes its own row. The listing stays for everyone else |
| Investor B | Sign out, then Log in as B, then open Saved | Button Sign out. Then Log in. B does not see A's property | src/routes/dashboard.tsx for Sign out; src/routes/login.tsx for Log in; src/routes/saved.tsx for Saved | Same app, different account. The database keeps each shortlist private |

## Talk track

Write full sentences you can say. Do not paste code. Suggested order keeps More like this on screen: sign in, save two if you can, open Saved, More like this, remove one, then Investor B. Save from a card and from a search result so remove does not erase the only row before More like this. The Saved page lists the property and More like this; it does not add a second remove button. After More like this, go back to the card or search result to click Saved — Remove.

### 1. Sign in as Investor A

Say: We are signing in as Investor A on the login screen this app already uses. This is the same PREIshare app, not a new website.
Click: open the existing Log in page. Type Investor A's email. Do not read the password aloud. Click Log in.
You should see: the app remembers this signed-in person and opens the investor dashboard. You should not see a box that asks for a user id.
Privacy, in sponsor words: a person who is not signed in does not get this shortlist. The list belongs to the person who is signed in.

### 2. Save a property from a card

Say: This card is a listing that already exists. I am adding it to Investor A's shortlist, not hiding it from everyone else.
Click: on a property card, click Save. The card still shows the listing status, title, and city.
You should see: the button may say Saving… while it waits, then Saved — Remove.
Privacy, in sponsor words: this save is for Investor A only. Another investor must not see it.

### 3. Show the same control on search results

Say: Search is the shared list of listings. Saving still makes a private row for this signed-in person. We did not add a new similarity search.
Click: open search, run a search, then click Save on one result. Save a second property here if the card save already worked, so later we can remove one and still show More like this.
You should see: the result still shows title, description, and Similarity. The button uses the same words: Save, then Saved — Remove.
Privacy, in sponsor words: we did not make the listing private. We added it to this investor's shortlist.

### 4. Open Saved

Say: Now we open this account's shortlist. The address ends in /saved, not /saved-properties.
Click: the nav label Saved.
You should see: Shortlist, then the title Saved properties, and the property or properties you saved. You should not see a box that asks for a user id. If the list is empty, the page says You have not saved any properties yet.
Privacy, in sponsor words: this page is this account's list. The app already knows who is signed in. We do not type a user id in the address.

### 5. Open More like this

Say: These are similar listings, using the search we already had. We did not add a second fingerprint column or a new match tool.
Click or point: the More like this block on a saved row. If you only saved one property, do this before you remove it, and say that order out loud.
You should see: the heading More like this. If it is still loading, say Looking for similar listings…. If none appear, say No similar listings yet. Do not invent results.
Privacy, in sponsor words: these suggestions are not another investor's saved list. They are similar public listings for the person who is signed in.

### 6. Remove one

Say: We are taking this property off A's list, not deleting the listing for everyone.
Click: go back to the card or search result that still shows Saved — Remove, and click Saved — Remove. Leave at least one saved row if you saved two, so Saved still has something to show.
You should see: the button may say Removing… while it waits, then Save again. That property leaves A's shortlist. The listing remains in the shared list.
Privacy, in sponsor words: only this account's row changes. Another investor still sees the listing, not A's shortlist.

### 7. Second investor cannot see the first shortlist

Say: Same app, different signed-in person. Investor B must not see Investor A's shortlist.
Click: the Sign out control this app already has. Do not invent a new logout page. Sign in as Investor B with Log in. Open Saved again.
You should see: Investor A's property is absent. B may have their own saves. Those are not A's. If B has none, the page says You have not saved any properties yet.
Privacy, in sponsor words: this is the proof. Hiding a button would not be enough. Each shortlist belongs to the signed-in account. Another investor must not see it.

## Read-aloud check

- I can say this without opening a code file.
- Every beat maps to a path in the click map.
- No password, key, or .env value is in this file.
- I did not claim a new website, a new hosting project, a second embedding column, or a finished Production deploy.
