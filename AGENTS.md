# پوشاک حبیبی · Codex session guide

This folder contains the working Persian storefront. Keep project memory in the six root files below so a new session can resume without access to previous chats. Follow the latest user request and preserve existing work.

## Begin or resume a session

1. Read this file, [PROJECT.md](PROJECT.md), [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md), [PROGRESS.md](PROGRESS.md), [TASKS.md](TASKS.md) and [DECISIONS.md](DECISIONS.md) before changing the project. Check for more specific AGENTS.md files under the paths you will edit.
2. Inspect the actual workspace. Check the working directory, visible and hidden entries, package scripts, relevant source and tests. If this is a Git worktree, inspect status, recent history and the relevant diff. Otherwise compare the files directly with the last handoff and available evidence. Preserve user edits. Never initialize Git, reinstall dependencies or scaffold the app just to resume.
3. Compare the latest task, decisions and recorded checks with the implementation. Verify any service or environment you need before using it. Earlier URLs, build output and test results are historical evidence. Resolve discrepancies from the current files and record what changed.
4. Continue the first unfinished step in the requested scope. Reuse completed work and rerun checks where something changed or evidence is missing. If the queue has no active work, follow the new request. Future production items are conditional, with no standing authorization to deploy or connect services.

## After every major task

Treat a feature, fix, QA pass, material decision or delivery as a checkpoint. Before reporting completion, review **all six files**, update each affected section in the same task and keep unchanged facts intact. If work pauses, record the partial state, blocker and exact next action before handing off.

| File | What to maintain |
| --- | --- |
| AGENTS.md | Session workflow, durable constraints and verification practices. Keep the generated Next.js blocks intact. |
| [PROJECT.md](PROJECT.md) | Current scope, entry points, data boundaries, environment and operating commands. |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | Actual tokens, component responsibilities, RTL, interaction and responsive conventions. |
| [PROGRESS.md](PROGRESS.md) | Newest dated checkpoint first. Record changed paths, outcome, commands and actual results, unrun checks and limitations. Link evidence. |
| [TASKS.md](TASKS.md) | Current priority, completed item, unresolved issues, dependencies and exact next action with its success condition. |
| [DECISIONS.md](DECISIONS.md) | Significant choices, rationale, consequences and when to revisit. Mark replaced decisions as superseded and link their replacements. |

Keep the latest handoff short. Link to detailed records in [docs](docs/) and update affected reference documents, tests, screenshots and any delivered archive. Distinguish prior results from checks performed in this session. Verify local links and paths before finishing. Never record secrets, private customer data or machine-specific process IDs.

## Project rules

- Work locally, code first. Do not use Figma. Use existing components, local fonts, permitted imagery and Persian RTL content. Keep demonstration data clearly identified and the site non-indexable.
- Keep purchases, login, messaging and shipping simulated unless the user explicitly changes scope. Do not publish, spend money or make external transactions without authorization.
- Use pnpm and the existing lockfile. Review the applicable local framework guides below. Use Context7 for current library APIs and inspect relevant skill instructions before use. Skip optional hooks, launchers and deployment commands.
- Match checks to risk. For logic changes, run focused regression tests and strict type checking. For UI changes, inspect actual RTL layouts and interactions with Playwright MCP and Chrome DevTools MCP, save evidence and check keyboard focus. For delivery of application changes, run the build and both browser suites as described in [README.md](README.md). For documentation alone, verify against the implementation and test records.

## Phase 2
- T3 · For cover crops check decoded height as well as width. Test tall phones, both alternate slides and the tablet campaign. Record shortfalls outside the master inventory.
- T14 · Verify the header immediately after reload. Check that both footer social links accept clicks with the floating controls present, including at 481px. Keep native resolution results separate from browser delivery checks.
- T13 · Derive category text from catalog.ts. Keep receipt storage independent of address autocomplete.
- T12 · Keep chat offline and avoid persisting free text, phone numbers or order IDs. Check keyboard dismissal, tab history and mobile receipt lookup.
- T11 · Test the floating controls against the sticky purchase bar, toast and modal dialogs. Respect reduced motion and focus main after returning.
- T10 · Keep account tabs scrollable on narrow screens and expose the active destination with aria-current. Keep logout in the header.
- T9 · Keep the six OTP cells in LTR order and test full-code entry, editing and resend with the simulated session.
- T8 · Keep logout in the header menu. Test focus, outside dismissal, guest links and logout on both account and shopping pages. Preserve direct access to saved items through the menus at compact widths. Use openHome from tests/e2e/helpers.ts before interacting with the home header. Scope header search and dialog combobox locators to their own landmarks on the results page.
- Use the [original brief](docs/codex-prompt-phase2.md) for acceptance criteria within the currently authorized scope. Its initial observations are historical. Preserve user changes and leave commits and pushes to the owner.
- T7 · Keep guest routes outside AccountShell. Run guest-tracking.spec.ts, shopping.spec.ts and continuity.spec.ts for tracking changes. A tab session must come from explicit login.
- T6 · Use the contact landing anchor until social URLs are supplied.
- T5 · Keep service prices derived from the checkout configuration.
- T4 · Check photography bounds with framing.spec.ts before changing editorial layouts.
- T3 · Never enlarge bitmaps to satisfy density checks. Measure the selected file and record master dimensions. Check both portrait formats, the populated cart, order review and both zoom views. Regenerate the mobile candidates together when replacing the portrait. Preserve images-before.csv as historical evidence.
- Run `node tests/audit-image-sources.mjs --write` after replacing masters. Keep both the [source report](docs/qa/image-sources.csv) and [compact report](docs/qa/compact-sources.csv) current even when the check exits 1. Passing browser delivery tests alone cannot close T3.
- T2 · Keep branding Persian in visible copy, metadata, icons and accessible names. Preserve technical identifiers.
- T1 · Use semantic Material roles, test aliases and new text pairs and keep one offset focus ring. Preserve the generated Next sections.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
