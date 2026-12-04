# Russian Resume and Theme Toggle Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the resume page in Russian using the original PDF's section order and add persistent light and dark themes.

**Architecture:** Keep the page as a dependency-free static site. `index.html` holds the PDF-derived Russian resume and accessible controls, `style.css` provides both restrained palettes and print/mobile layouts, and `theme.js` owns theme initialization and persistence. Node's built-in test runner checks resume structure and theme behavior.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node.js built-in `node:test`.

## Global Constraints

- Keep the order from the original PDF: name and contacts, education, summary, skills, jobs from newest to oldest, languages.
- Use the Russian wording and facts from the original PDF.
- Do not add an OL monogram, profile card, invented sections, or decorative marketing copy.
- Use calm text/background colors and compact, readable spacing.
- Provide both light and dark themes; use system preference when no explicit theme is saved and persist user selection in local storage.
- Preserve the PDF download link and keep print output light and free of interactive controls.

---

### Task 1: Add regression tests for resume structure and theme behavior

**Files:**
- Create: `tests/resume.test.mjs`
- Test: `node --test`

**Interfaces:**
- Tests read `index.html` and execute `theme.js` in a mocked browser context. The expected control selector is `[data-theme-toggle]`; the document root stores the active theme in `dataset.theme`.

- [x] **Step 1: Add failing tests**

Create tests that assert:
1. The document contains Russian headings/labels and all PDF-derived section content in the required order.
2. The page links to `assets/Oleg-Litasov-CV.pdf`, includes a `[data-theme-toggle]` control, and contains no `OL.` monogram.
3. With no saved setting, `theme.js` uses `matchMedia('(prefers-color-scheme: dark)')`.
4. Clicking the theme control switches the root `dataset.theme` and saves the new value under `resume-theme`.

- [x] **Step 2: Run tests and verify they fail**

Run: `node --test`
Expected: FAIL because the page and theme implementation do not yet match the Russian resume contract.

### Task 2: Rebuild the page with PDF-ordered Russian content

**Files:**
- Modify: `index.html`
- Test: `node --test`

**Interfaces:**
- Expose a theme control with `data-theme-toggle` and an accessible name.
- Keep the PDF URL `assets/Oleg-Litasov-CV.pdf`.
- Preserve this order: header/contact, education, summary, skills, DYNEVO SOFT, HKS Group, IMediaSolution, MediaMart, Trisoft, languages.

- [x] **Step 1: Replace the page content**

Use semantic headings and compact grouped lists. Reproduce Russian PDF text for education, summary, skills, job dates/stacks/responsibilities, and languages. Keep English role and company names where the PDF does. Place the theme toggle and PDF link as quiet utility controls in the document header.

- [x] **Step 2: Run tests**

Run: `node --test`
Expected: Structural/content tests pass; theme behavior tests still fail until Task 3.

### Task 3: Implement themes, responsive document layout, and print rules

**Files:**
- Modify: `style.css`
- Create: `theme.js`
- Modify: `index.html`
- Test: `node --test`

**Interfaces:**
- `theme.js` initializes `document.documentElement.dataset.theme` to saved theme or system preference and handles `[data-theme-toggle]` clicks.
- CSS palettes are selected by `:root[data-theme="light"]` and `:root[data-theme="dark"]`.

- [x] **Step 1: Implement theme controller**

Use only browser APIs: `localStorage`, `window.matchMedia`, and the theme button click handler. Save explicit choices with key `resume-theme`; do not add dependencies.

- [x] **Step 2: Implement page styling**

Use a restrained document layout with a readable centered column, a serif body face, clear heading hierarchy, close but legible spacing, and subtle blue-gray rules. Light mode uses a white/off-white page with charcoal text; dark mode uses charcoal surfaces with soft light text. Keep links and theme controls visibly accessible. On small screens reduce outer margins and allow contact details to wrap. In print, force the light palette and hide interactive controls.

- [x] **Step 3: Run automated tests**

Run: `node --test`
Expected: PASS for content ordering, PDF path, absence of monogram, system-default selection, and persisted toggle behavior.

- [x] **Step 4: Verify in browser**

Open the page locally. Confirm the full page in both themes, theme persistence after reload, the mobile layout, and that the PDF link returns successfully. Inspect print styling if browser print preview is available.
