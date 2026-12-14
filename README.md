# TaskHarvest AI — MVP 0.2

A zero-cost browser app for tracking legitimate micro-work, source policies, and verified earnings.

## Features
- Task dashboard: record tasks, rewards, source, URL, and terms-check status.
- Task lifecycle: Queued → In progress → Submitted → Approved → Paid (or Rejected).
- Earnings: paid totals are separate from pending estimates; only actual payments count as earnings.
- Source Registry: record official websites, API documentation, terms/policy URLs, country eligibility, and automation status.
- Policy gate: an automation-allowed record requires API docs, terms URL, and an eligibility selection. This is a user-maintained evidence checklist, not independent verification or platform permission.
- Browser localStorage only. No API keys, paid AI APIs, backend, passwords, cookies, or payout credentials.

## Run locally
Open `index.html` in a modern browser, or serve this folder with any static file server.

## Deploy to Vercel
Static site. Framework preset: Other; build command: leave empty; output directory: `.`.

## Critical scope boundary
This is **not an autonomous money-making bot** and does not yet connect to task marketplaces or submit work. Keep sources Manual only until current official rules and documented APIs have been reviewed. Never automate ad clicks, fake engagement, spam, CAPTCHA bypass, account farming, or tasks that violate platform rules. Require human approval before external submissions. Count earnings only after actual payout.

See [CONNECTOR_POLICY.md](./CONNECTOR_POLICY.md) before implementing any integration.

## Next engineering milestones
1. Select one platform only after confirming country eligibility and official API/automation permissions.
2. Build a read-only connector using the documented API and test/sandbox environment if available.
3. Add eligibility and reward-per-time scoring.
4. Add a human approval gate and evidence capture before submissions.
5. Reconcile platform payout records before marking tasks Paid.

## Data and limitations
Task and source records are stored separately in the current browser's localStorage. Clearing browser site data can erase them. No cloud sync, marketplace integration, automatic task submission, or withdrawal/wallet integration exists yet. No income is guaranteed.