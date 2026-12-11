# Accessibility regression checks

Run against a production build (`npm run build && npx next start -p 3120`):

    npm i --no-save axe-core playwright     # not added to package.json on purpose
    node scripts/a11y/axe-run.js http://localhost:3120 [/extra,/paths]   # axe, 11 pages x desktop+mobile
    node scripts/a11y/deep-check.js http://localhost:3120                # reflow, text spacing, focus, video pause, alt/title
    node scripts/a11y/states.js http://localhost:3120                    # menu / panel / popup, Esc, tab order

Run these before every deploy that changes UI. Save the output with the date in docs/ (see the audit report).
