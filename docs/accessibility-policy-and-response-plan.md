# Accessibility policy and response plan — Jin Cook

## Policy
Jin Cook aims to keep jincooks.com conformant with WCAG 2.1 AA. Every UI change is checked with scripts/a11y before deploy. A scan is run at least every quarter and after any redesign. Results are saved in docs/ with the date.

## Feedback handling
- Public contact: (808) 208-4090 and the three location emails (listed on /accessibility).
- Log every report (date, who, what, page). Acknowledge within 2 business days. Fix or offer an alternative (take the order by phone) and record the date fixed.

## If a demand letter or lawsuit arrives
1. Do not reply to the sender and do not discuss it publicly.
2. Send the letter/complaint to a California ADA/Unruh attorney the same day; deadlines can be short (often about 30 days after service).
3. Do not delete or change old pages, logs, or records. Preserve: this folder, the git history, deployment history, the feedback log, the accessibility statement and its date.
4. Give the attorney: docs/accessibility-audit-2026-12-10.md, docs/accessibility-conformance-report.md, the commit history of a11y changes, and the Toast/DoorDash scope explanation.
5. Let the attorney decide whether to remediate quickly, ask for a stay, or negotiate.

## Not done yet (be honest with the attorney)
Assistive-technology testing and an independent expert audit.

## California legal notes (research summary — verify with counsel; not legal advice)
- **ADA applies to restaurant websites with a link to a physical location.** Robles v. Domino's (9th Cir. 2019): a "no regulation, so no notice" due-process defense was rejected; the court did not make WCAG mandatory but said WCAG may be an appropriate remedy. Practical effect: WCAG 2.1 AA is the working benchmark.
- **Unruh Civil Rights Act (Cal. Civ. Code 51, 52):** an ADA violation is also an Unruh violation, which carries statutory damages (commonly cited as a $4,000 minimum per violation) and attorney's fees, and these cannot be avoided by fixing the site after suit.
- **Defense that has worked in California state court:** a plaintiff must show a genuine intent to use the business (White v. Square, Cal. 2019; Thurston v. Omni Hotels, Cal. Ct. App. 2021 — jury found no bona fide intent, in part because the plaintiff did not use phone or third-party booking). Keep phone ordering and Toast/DoorDash available and documented. This usually wins late (summary judgment/trial), not early.
- **Demand letters (Cal. Civ. Code 55.31):** for construction-related accessibility claims a letter may not demand money and must describe the barrier, dates and how it blocked access. The sources I found tie these rules to construction-related claims; whether they apply to a website-only claim should be confirmed by an attorney. Do not assume a letter that asks for money is improper.
- **Open questions for the attorney:** (1) does the Toast/DoorDash ordering flow shift responsibility; (2) whether a short pre-suit fix and written notice limits fee exposure; (3) whether insurance (general liability / cyber) covers ADA website claims.
