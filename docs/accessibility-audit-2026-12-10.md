# Accessibility audit — jincooks.com (2026-12-10)

Target: WCAG 2.1 Level AA (axe-core tags wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice).
Method: axe-core against a production build, 11 pages (/, /order, /contact, /about, /privacy, /terms, /accessibility, /ko, /zh, /zh-tw, /es) at desktop and mobile widths, plus scripted keyboard/state checks (menu, accessibility panel, order prompt, Escape, tab order).

## Found and fixed
| Issue | Where | Fix |
|---|---|---|
| Heading order skipped (h1 → h3) | /order, /contact (LocationBoard) | h3 → h2 |
| aria-label on div with no role | /about star ratings | role="img" |
| Target size < 24px | /about carousel dots | 24px minimum hit area |
| Low contrast (10px label) | Accessibility panel | text-beige/50 → /80 |
| Escape did not close panel | Accessibility panel | Esc closes, focus returns to toggle |
| Pop-up stole focus, marked modal, Esc ignored | Order prompt | non-modal region, no auto-focus, Esc closes, icon aria-hidden |

## Result after fixes
axe: 22 of 22 page/viewport combinations with no violations. Mobile menu, accessibility panel and order prompt: no violations, Esc closes each. Tab order logical, skip link first.

## Not covered / limits
- Automated tools find roughly a third of WCAG issues; no screen-reader (NVDA/JAWS/VoiceOver) pass was done.
- Toast, DoorDash and other third-party pages are out of scope.
- This is not a VPAT or a legal certification (none exists for ADA). Not legal advice.

## Hardening pass (same day, beyond axe)
Extra checks run on a production build: reflow at 320px and 640px (no horizontal scroll, WCAG 1.4.10), WCAG 1.4.12 text-spacing override re-checked with axe, keyboard focus indicator on every tab stop (2.4.7), image alt / iframe title / link names, and background-video controls.

| Gap found | Fix |
|---|---|
| Looping background video had no way to stop it (WCAG 2.2.2) | Pause/Play button (44px, labelled) on the home and About videos |
| Korean text inside English pages not marked as Korean (3.1.2) | lang="ko" on Hangul spans (home photo captions, About page) |
| Huge decorative glyphs (한, 식, 맛) read aloud by screen readers | aria-hidden |
| Carousel dot focus ring tiny | Ring now on the 24px button |

Result: reflow, text spacing, pause control, alt/title/name checks pass at all 11 pages; axe 20/20 clean.
Not a failure but noted: the Google Maps iframes on /contact draw their own focus; that is third-party content.
Still not done: screen-reader pass (NVDA/JAWS/VoiceOver) and an outside expert review.
