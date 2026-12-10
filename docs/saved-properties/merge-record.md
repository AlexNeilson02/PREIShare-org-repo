# Saved Properties merge record

This file is the receipt for moving Saved Properties from the side branch onto main. It does not turn on branch protection. It does not deploy the site. It does not replace the pull request on GitHub.

## Sources I read before deciding

- docs/ci/branch-protection-checklist.md
- docs/saved-properties/human-review-record.md
- docs/saved-properties/pr-ci-run-log.md
- docs/saved-properties/pr-description.md

I did not ask an AI assistant to approve or merge.

Scratch answers before the GitHub click: main is described as protected, not actually protected. pr-ci `quality` was green on the Saved Properties pull request. The human review was not complete: privacy is needs-info and the record says it is not ready to merge.

## Branch protection on main

- Date I checked the checklist and GitHub: 2026-12-10
- GitHub user: AlexNeilson02
- Could I change Settings on this repo: no
- What the enforcement record says is actually saved for main: nothing. docs/ci/branch-protection-checklist.md dated 2026-11-20 says Settings was missing or save was refused, GitHub still shows main unprotected, and no rule was saved after refresh.
- Required status check name the checklist tried to require, from the existing workflow .github/workflows/pr-ci.yml, not a new workflow: quality
- If I could not change settings, the maintainer must confirm: Alex Neilson, repository owner, must still open Settings → Branches or Rulesets and confirm whether any rule is saved. Lack of admin rights is not permission to merge on a red check.

Writing this file does not turn a rule on. A rule that did not save is not enforced.

## Gate 1 — existing pr-ci check

- Pull request: 85 and https://github.com/AlexNeilson02/PREIShare-org-repo/pull/85
- Head branch: feature/saved-properties
- Base branch: main
- Result on the latest commit before I clicked Merge: green. I did not click Merge in this step. GitHub Checks on pull/85 used the existing workflow `.github/workflows/pr-ci.yml`, job name `quality`. I did not treat the Vercel Preview check as pr-ci.
- Run id or run URL from GitHub, compared with docs/saved-properties/pr-ci-run-log.md: log first green run https://github.com/AlexNeilson02/PREIShare-org-repo/actions/runs/48326690231 on 8c71396; log newest quality after the log push https://github.com/AlexNeilson02/PREIShare-org-repo/actions/runs/48327117469 on 5e5ee1e, passed. Head of pull/85 when GitHub showed Merged: 10f8a04, quality success at https://github.com/AlexNeilson02/PREIShare-org-repo/actions/runs/48327355137
- Commit id that the green check covered: 10f8a04fdfab33809a221b6808ce0dcc471cb232 (latest pull/85 head). Earlier logged greens: 8c71396ec84ea0b2931b874a5265ddc1e909a529 and 5e5ee1eba2868b8f5bbf37d0d2dda8cf0f3a35ba
- I merged while pr-ci was red or not run: no

## Gate 2 — human review

- Was docs/saved-properties/human-review-record.md complete before merge: no
- Human reviewer name, a person and not an AI tool: Thor Anderson is named in that record as the second human. That person has not looked. GitHub reviews on pull/85: none. Alex Neilson walked the checklist as author and marked privacy needs-info. An AI assistant is not the approver.
- Review date: 2026-12-10 (human-review-record.md). Ready for the later merge step in that file: no
- Open blockers at merge time: privacy needs-info. Another investor must not see this shortlist. The second named human has not checked. Two-investor rehearsal was not observed.

## Merge decision

- Both gates passed: no
- I clicked Merge: no
- If I did not merge, the gate that failed and why I stopped: Gate 2 failed. docs/saved-properties/human-review-record.md is not complete: privacy is needs-info, Thor Anderson has not reviewed, and that file says the later merge step is not ready. A green pr-ci check is not permission to merge. I did not click Merge while that human gate was open.
- Merge method GitHub showed: not merged
- Merge commit id GitHub showed after merge: not merged
- If squash or rebase created a different id than the commit pr-ci checked, both ids: not merged
- Date and time merged: not merged
- How this receipt reached the repo: committed on feature/saved-properties and pushed. Not pushed to main. This is not a second Saved Properties feature.

GitHub already showed pull/85 as Merged when this step opened the page (merged_at 2026-12-09T14:47:21Z, merged_by AlexNeilson02, squash commit 446df9bcba1069648537fda4fcf334a71f371cef, one parent, message "Add Saved Properties shortlist (#85)"). That earlier click was too early for Gate 2. This receipt does not treat it as both gates passing, does not invent a merge for this step, and does not click Merge now. Pull/86 is a docs follow-up for the human review record only, not a second feature, and was not merged in this step.

## What this step did not do

- Did not create a new Vercel project or treat a Preview URL as the ship.
- Did not add a second workflow beside .github/workflows/pr-ci.yml.
- Did not rebuild the shortlist, the properties table, or pgvector.
- Did not paste secrets, keys, or passwords.
