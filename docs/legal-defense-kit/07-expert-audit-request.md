# Request for an external accessibility audit — email template and scope

## Who to ask
- A web-accessibility consultancy that tests with real assistive technology and issues a written report (ask for an Accessibility Conformance Report/VPAT against WCAG 2.1 AA). Examples of established firms: Deque, TPGi, Level Access. Get 2–3 quotes; confirm they test with NVDA/JAWS/VoiceOver and include a re-test after fixes.
- Avoid vendors that only sell an overlay widget or promise "ADA compliance guaranteed" — regulators and courts have criticised that approach.
- Ask your attorney whether the audit should be commissioned through the attorney (can help keep findings privileged).

## Email to send
Subject: Quote request — WCAG 2.1 AA audit of a small restaurant website

Hello,
We run three restaurants in Los Angeles (Glendale, Santa Monica, Downtown LA). Our website, www.jincooks.com, is a small Next.js site (about 11 pages, in English plus Korean, Simplified Chinese, Traditional Chinese and Spanish landing pages). Menu, food photos and ordering are provided by Toast and DoorDash and are out of scope.
We would like an independent audit against WCAG 2.1 Level A and AA, with:
1. Manual testing with at least NVDA + Chrome and VoiceOver + Safari (desktop and iOS), plus keyboard-only and zoom/reflow checks.
2. A written report listing each issue with page, WCAG criterion, severity and a recommended fix.
3. A conformance report (VPAT/ACR format) we can share.
4. A re-test after we fix the issues.
Please send: price, timeline, deliverables, and whether you can work through our attorney. We have already run automated scans (axe-core, 0 violations) and can share our audit notes and source code.
Thank you,
(Name, phone)

## Share with the auditor
docs/accessibility-audit-2026-12-10.md, docs/accessibility-conformance-report.md, docs/legal-defense-kit/05-screen-reader-test-script.md and site URL.

## After the audit
Fix the findings, ask for the re-test, save the final report in docs/, add a row to 01-evidence-timeline.md, and then update the Status paragraph on /accessibility (date + "independently audited") with your attorney's OK.
