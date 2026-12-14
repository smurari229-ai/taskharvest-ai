# TaskHarvest AI — MVP 0.1

A zero-cost, browser-based task ledger for tracking legitimate micro-work from multiple sources and consolidating verified earnings.

## What works now
- Add tasks with source, expected reward, URL and terms-check flag.
- Track task lifecycle: Queued → In progress → Submitted → Approved → Paid (or Rejected).
- Dashboard separates paid earnings from pending estimates.
- Data persists in the current browser using localStorage.
- No API keys, paid AI APIs, backend, or account credentials required.

## Important scope boundary
This is the first working foundation, **not an autonomous money-making bot**. It does not yet connect to task marketplaces or submit work. Each platform must explicitly permit automation and the user's participation. Never automate ad clicks, fake engagement, spam, CAPTCHA bypass, account farming, or tasks that violate platform rules.

## Run locally
Open `index.html` in a modern browser, or serve this folder with any static file server.

## Deploy to Vercel
Import this repository into Vercel as a static site. Framework preset: Other; build command: leave empty; output directory: `.`.

## Next engineering milestones
1. Source registry with documented APIs and eligibility/automation policies.
2. Read-only connector for one approved source.
3. Task eligibility and reward scoring.
4. Human approval gate before any submission.
5. Evidence capture and reconciliation against actual payout.
6. Add a second connector only after the first is tested.

## Data and limitations
All task records remain in browser localStorage. Clearing browser site data can erase them. This MVP has no cloud sync, marketplace integrations, automatic submissions, or withdrawal/wallet integration. No earnings are guaranteed.
