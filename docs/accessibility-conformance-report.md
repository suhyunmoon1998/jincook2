# Accessibility Conformance Report (VPAT-style) — jincooks.com

Standard: WCAG 2.1 Level A and AA. Date: 2026-12-10. Scope: all pages of jincooks.com (home, order, contact, about, privacy, terms, accessibility, /ko /zh /zh-tw /es).
Out of scope: Toast and DoorDash (menu, photos, descriptions, ordering) and the embedded Google Maps — third-party services.
Method: axe-core automated scan (desktop and mobile), scripted checks (320px reflow, text spacing, focus indicators, media controls, names/alt/title), accessibility-tree review, keyboard-only walkthrough. NOT performed: testing with NVDA/JAWS/VoiceOver, external expert audit.
This is a self-assessment, not a certification and not legal advice.

| WCAG criterion | Result | Notes |
|---|---|---|
| 1.1.1 Non-text content | Supports | All images have alt text or are marked decorative; automated + tree check |
| 1.2.x Time-based media | Not applicable | Videos are silent decorative loops; no audio, no information |
| 1.3.1 Info and relationships | Supports | Landmarks, one h1 per page, heading order checked |
| 1.3.4 Orientation / 1.3.5 Input purpose | Supports | No orientation lock; no data-entry forms on the site |
| 1.4.1 Use of color | Supports | axe |
| 1.4.3 Contrast (minimum) | Supports | axe on all pages and open states; contrast fix applied to accessibility panel |
| 1.4.4 Resize text | Supports | Text-size control; page usable at 200% |
| 1.4.10 Reflow | Supports | No horizontal scroll at 320px |
| 1.4.11 Non-text contrast | Supports (automated) | Not manually measured for every state |
| 1.4.12 Text spacing | Supports | Override test + axe on all pages |
| 1.4.13 Content on hover or focus | Supports | No tooltip-style hover content |
| 2.1.1 / 2.1.2 Keyboard, no trap | Supports | Menu, panel, popup close with Esc; popup does not trap focus |
| 2.2.2 Pause, stop, hide | Supports | Pause/Play control on background videos; videos skipped for reduced motion |
| 2.4.1 Bypass blocks | Supports | "Skip to main content" |
| 2.4.2 Page titled | Supports | |
| 2.4.3 Focus order / 2.4.7 Focus visible | Supports | Tab order reviewed; Google Maps iframes use the browser's own focus |
| 2.4.4 Link purpose | Supports | Names checked automatically; context not reviewed by a person for every link |
| 2.5.x Pointer gestures / target size | Supports | Targets at least 24px (carousel dots fixed) |
| 3.1.1 / 3.1.2 Language | Supports | html lang set; lang on Korean and localized sections |
| 3.2.x Predictable | Supports | |
| 3.3.x Input assistance | Not applicable | No forms on the site (orders happen at Toast/DoorDash) |
| 4.1.2 Name, role, value | Supports | axe + accessibility tree; custom controls reviewed |
| 4.1.3 Status messages | Not evaluated | No dynamic status messages found; not tested with AT |

Known limitations: third-party services (Toast, DoorDash, Google Maps); no assistive-technology user testing yet.
