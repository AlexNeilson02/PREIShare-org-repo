# Saved Properties pr-ci run log

## What this log proves
This file records the existing PR CI run for the Saved Properties pull request.
It is not a merge record. It is not a Production deploy check.
No second workflow was added. The only workflow that counts is `.github/workflows/pr-ci.yml`.

## Pull request
- Branch: feature/saved-properties
- Base branch: main
- Pull request URL: https://github.com/AlexNeilson02/PREIShare-org-repo/pull/85
- Pull request title: Add Saved Properties shortlist
- Body source: docs/saved-properties/pr-description.md (pasted into the pull request; not rewritten here)

## Commit the green run tested
- Commit SHA tested by the green quality run: 8c71396ec84ea0b2931b874a5265ddc1e909a529
- Short SHA (first 7 characters): 8c71396
- Commit message: Add Saved Properties pull request proposal note
- This SHA is the snapshot PR CI actually ran, not only the branch name.

## Workflow
- Workflow file: .github/workflows/pr-ci.yml
- Workflow name on GitHub: PR CI
- Job name: quality
- Trigger that started the recorded run: opened
- Run URL (the Checks / Actions link for this run): https://github.com/AlexNeilson02/PREIShare-org-repo/actions/runs/48326690231
- Date and time you observed the result (include timezone): 2026-12-09 14:40 UTC

## Step results on that run
Record what the quality job showed. Use passed or failed. Overall must be passed before this log is done.

| Step | Result | Notes |
| --- | --- | --- |
| install | passed | Step name on GitHub: Install dependencies |
| typecheck | passed | Step name on GitHub: Typecheck |
| build | passed | Step name on GitHub: Build |
| lint | passed | Step name on GitHub: Lint |
| test | passed | Step name on GitHub: Test |

- Overall pr-ci result: passed
- First run passed with no earlier failure: yes

## If an earlier run failed
If the first run passed, write "No earlier failure."
If a run failed first, fill every line. Do not hide the failure.

No earlier failure.

## Log commit after the green feature run
Pushing this file starts another pr-ci run. Do not pretend this log commit is the feature SHA above.

- Log commit SHA: 5e5ee1eba2868b8f5bbf37d0d2dda8cf0f3a35ba
- Newest quality run after the log push: https://github.com/AlexNeilson02/PREIShare-org-repo/actions/runs/48327117469
- Newest quality result: passed

## What this step did not do
- Did not add a second workflow file.
- Did not edit branch protection.
- Did not merge the pull request.
- Did not treat a Vercel Preview URL, localhost, or a 404 as the pr-ci result.
- Did not paste secrets, .env values, or service-role keys.
