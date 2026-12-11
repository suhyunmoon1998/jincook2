# One-page briefing for an attorney — Jin Cook website

**Business:** Jin Cook, three Korean restaurants in Glendale, Santa Monica and Downtown LA (each operated by a separate corporation; see site footer). Site: www.jincooks.com (Next.js on Vercel).
**How customers order:** menu, food photos, descriptions and ordering are on Toast (pickup) and DoorDash (delivery). The Jin Cook site links to them and lists locations, hours, phone numbers.
**Accessibility work (all dated in git):** Accessibility Statement and footer link; contrast, heading order, ARIA, target-size fixes; keyboard support with skip link and Escape handling; pause control for background video; lang attributes for Korean/Chinese/Spanish content; text-size/contrast/spacing panel; reduced-motion respected. Automated scan: 0 violations on 11 pages (desktop and mobile) on 2026-12-10.
**Gaps we know of:** no assistive-technology (NVDA/JAWS/VoiceOver) testing yet; no independent audit; third-party services (Toast, DoorDash, Google Maps) are outside our control.
**Alternatives to the website:** phone number for each location (listed on /accessibility) — confirm which locations take phone orders before relying on this.
**Questions:** (1) Does the Toast/DoorDash flow shift responsibility for ordering accessibility? (2) Best response to a pre-suit letter under Cal. Civ. Code 55.3/55.31 and Unruh? (3) Does our insurance cover this? (4) Should the Accessibility Statement wording change?
