# Connector policy and safety gate

TaskHarvest AI connects to a source only after a human has reviewed the source's current official documentation.

## Required checks before any connector
- Official source identity and canonical website confirmed.
- User's country, age, account, and task eligibility checked against current official rules.
- Current terms of service and automation policy reviewed.
- Official API documentation exists and permits the intended use.
- Rate limits, attribution, data retention, and payout conditions understood.
- No credential, cookie, CAPTCHA, anti-bot, or access-control bypass.
- Human approval required before external submission or any irreversible action.
- Earnings counted only after actual payment is received and reconciled.

## Disallowed behavior
No ad clicking, fake engagement, spam, account farming, CAPTCHA solving/bypass, scraping against terms, impersonation, or automated submission where prohibited.

## Source registry semantics
The browser's Source Registry is a user-maintained evidence checklist. It does not independently verify a platform's policy, and an "evidence recorded" label is not legal advice or permission from the platform. Keep unknown sources on Manual only.

## Connector development rule
Build read-only integrations first, using official documented APIs and test/sandbox environments where available. Do not request or store account passwords, browser cookies, wallet seed phrases, or payout credentials. Never promise a specific income or reward rate.
