# پوشاک حبیبی implementation checklist
Scope is the supplied Persian retail brief. Local only. Each phase ends with a browser check for visible changes or a focused verification for internal changes.

- [x] 0. Empty Windows workspace, no Git history or AGENTS.md. Node 24, npm 11, pnpm 8, Python 3.13. Inspect skill files and query current APIs. Skip optional launchers.
- [x] 1. Record art direction, source original campaign and catalog imagery, verify fonts and licensing.
- [x] 2. Set strict Next app configuration. Build src/styles tokens, components/ui and /design-system. Check type, controls and responsive behavior.
- [x] 3. Implement shared shell, typed product repository, browser state boundaries and reusable commerce controls.
- [x] 4. Compare two hero compositions and inspect the rendered home, categories and editorial sequence.
- [x] 5. Implement URL-filtered catalog, categories and product pages. Check variant and gallery interactions.
- [x] 6. Connect normalized search, saved items, bag, totals and reload behavior.
- [x] 7. Add validated demo checkout and local account, order and tracking flows.
- [x] 8. Complete collections, looks, information, legal drafts, route errors and metadata.
- [x] 9. Audit RTL at all nine viewport widths and refine screenshots.
- [x] 10. Check keyboard, contrast, console, network and local production performance.
- [x] 11. Verify Vitest, Playwright, typecheck and production build. Retest regressions.
- [x] 12. Record results, sources, limitations, integration path and commands.

## Follow-up

- [x] Reproduce keyboard, two-tab checkout and saved-address issues with Playwright.
- [x] Apply fixes, capture historical price and payment choice, and test receipt compatibility.
- [x] Verify revised checkout at compact mobile and desktop sizes, address picker, confirmation, order detail and tablet footer.
- [x] Repeat unit tests, strict typecheck, production build and both browser suites. Update QA records and archive.

Use Next App Router, TypeScript, server-rendered content and small interactive modules. Keep data replaceable, cart prices derived from the repository and personal demo inputs local. Prefer native dialog and CSS motion. No database, external messaging, public indexing or real transactions.
