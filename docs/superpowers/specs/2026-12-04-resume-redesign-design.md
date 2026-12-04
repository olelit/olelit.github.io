# Resume redesign

## Goal

Present Oleg Litasov's resume as a readable, polished web document that follows
the content order and section structure of the original Russian PDF. Provide
comfortable light and dark themes without decorative branding.

## Content and structure

Keep the resume in Russian and use the PDF as the source of truth for wording,
dates, skills, education, languages, and ordering:

1. Name and contact details
2. Education
3. Professional summary
4. Skills, with the original five bullet categories
5. Work experience in reverse chronological order, with dates, stack, and
   accomplishments where present
6. Languages

Keep the PDF download available as a small utility link. Do not add a logo,
monogram, profile card, invented sections, or marketing copy.

## Visual design

Use a restrained document layout: a readable single column, clear typographic
hierarchy, compact but comfortable spacing, and quiet separators between
sections and jobs. Avoid large empty areas, oversized hero headings, cards,
gradients, and decorative animation.

The light theme uses an off-white page, dark charcoal text, secondary gray
text, and a subtle muted blue accent. The dark theme uses a soft charcoal
background with warm light text and the same restrained accent. Both themes
must preserve contrast and the same layout.

Include a visible theme toggle. Start with the system color preference unless
the user has previously selected a theme; persist an explicit selection in
local storage. The page remains readable and usable on narrow screens. Print
uses the light document palette and hides interactive controls.

## Acceptance checks

- Russian content and section sequence match the source PDF.
- No OL monogram, decorative profile card, or excessive vertical gaps.
- Theme toggle switches both palettes and remembers the selection.
- System color preference is used when there is no saved selection.
- Layout remains readable on mobile and in print.
- PDF download link still resolves to the committed file.
