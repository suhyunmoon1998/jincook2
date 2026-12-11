# Screen-reader test script — jincooks.com

Purpose: a person who can run a screen reader walks through the site and records what happens. Dated results become evidence (see 01-evidence-timeline.md). Anyone can do this; it takes about 60–90 minutes. Ideally also ask a blind or low-vision user to repeat it.

## Setup (pick at least two combinations)
| Device | Screen reader | Browser | Cost |
|---|---|---|---|
| Mac | VoiceOver (turn on: Cmd+F5) | Safari | built in |
| iPhone | VoiceOver (Settings > Accessibility; triple-click side button) | Safari | built in |
| Windows | NVDA (nvaccess.org) | Chrome or Firefox | free |
| Android | TalkBack | Chrome | built in |
Close your eyes or turn the screen off while testing (iPhone: Screen Curtain), so you rely on sound only.

## Tasks (do each; mark Pass / Partly / Fail and write what you heard)
1. Home page: can you tell what the restaurant is and find the three locations without seeing the screen?
2. Skip link: press Tab once from the top. Does it say "Skip to main content" and does Enter jump to the content?
3. Navigation: open the menu (mobile) and reach About, Locations, Order. Does Esc close it?
4. Order: from the home page, reach the Toast (pickup) and DoorDash (delivery) buttons for one location. Are they described clearly ("Pickup from Glendale, opens in a new tab")?
5. Locations/contact: find the phone number, address and hours of Santa Monica. Are phone and email links read as links?
6. Headings: use the headings shortcut (VoiceOver: Ctrl+Opt+Cmd+H; NVDA: H). Is the page outline sensible?
7. Images: are food photos described sensibly or silently skipped when decorative?
8. About page: the photo carousel dots (say "Photo 1 .. 4"), star ratings (heard as "5 out of 5 stars").
9. Accessibility panel: open, change text size and contrast, close with Esc. Is focus returned to the button?
10. Order pop-up (appears after about 15 seconds): is it announced, can you dismiss it with Esc, did it steal focus?
11. Background video: is there a labelled Pause button, and is the video itself silent to the reader?
12. Korean/Chinese/Spanish pages (/ko /zh /zh-tw /es): does the reader switch to the right language voice?
13. Accessibility Statement (/accessibility): readable, phone link works.
14. Anything confusing, repeated, or missing? Write it down verbatim.

## Record results
Copy the table below into docs/legal-defense-kit/06-screen-reader-results-YYYY-MM-DD.md for each session.

| # | Task | Pass/Partly/Fail | What was heard / problem | Device + reader + browser |
|---|---|---|---|---|

Tester name, date, screen-reader version:
