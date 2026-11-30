---
name: typography
description: Set and review interface type with measurable rules for size, line length, line height, tracking, weight and numerals. Use when headings and labels blur together, text is cramped or hard to read, there are too many one-off font sizes, dark-mode text looks off, or a font change is planned.
---

# Typography

This skill turns type choices into a small set of roles with numbers, checks
them against the render, and catches defaults that make product text tiring.

Hand off neighbouring work: which element should lead goes to
`visual-hierarchy`, space around text blocks to `layout-and-spacing`, text
color and contrast to `color-and-contrast`.

## Decide first

1. **Name the context of each text block.** The rules differ:
   - *Prose*: articles, docs, long help. Governed by line length and
     comfortable leading.
   - *Interface*: labels, buttons, menus, table cells. Governed by a 4 px
     grid and density.
   - *Display*: hero and section titles at 32 px and up. Governed by tight
     leading and optical tracking.
2. **Inventory roles, not sizes.** List what text does: page title, section
   heading, body, label, control, caption or metadata, numeric data, code.
   Each role gets one size, weight, line height and tracking.
3. **Reuse what exists.** Read current tokens before proposing new ones.

## Exact rules

Missing one is a finding of at least P2.

| Rule | Threshold | Why | Instead |
| --- | --- | --- | --- |
| Body floor | Reading and mobile body 16 px or more; dense desktop tools 14 px or more; nothing a user must read below 12 px | Small text costs accuracy and is the first thing to fail on low-quality screens | Cut words or widen the column before shrinking |
| Mobile input size | Form fields 16 px or more on touch devices | iOS Safari zooms the page when a smaller field gets focus | Set the field to 16 px; keep labels as they are |
| Line length | Prose 45 to 75 characters per line; over 90 is a finding | Long lines make the eye lose its place on the return sweep | `max-width: 65ch` on the text column, not the page |
| Prose leading | Body line height 1.4 to 1.6, unitless | Too tight crowds ascenders; too loose breaks lines apart | Set a unitless value on the text container |
| Unitless inheritance | No px line height on an element whose children change font size | A fixed px value is inherited as-is and overlaps larger child text | Use unitless line height, or set it per role |
| Distinguishable steps | Two roles that differ only by size need a 1.2x ratio (3 px or more near body size) | Smaller gaps look like an error, not a level | Also change weight by 200, case or color, or merge the roles |
| Size count | Product UI uses 7 or fewer distinct font sizes | Each extra size is a decision readers must decode | Merge sizes within 2 px of each other |
| Caps need air | All-caps text gets +0.04em to +0.1em tracking | Capitals are spaced for lowercase neighbours and crowd on their own | Add tracking, or use sentence case |
| Thin weights | Weights below 400 only at 24 px and up | Hairline strokes break up at small sizes, worst on dark surfaces | Use 400 or heavier for body and labels |
| Aligned numerals | `font-variant-numeric: tabular-nums` on table columns, prices, timers and counters | Proportional digits shift width as values change and break columns | Turn on tabular figures; right-align number columns |
| Survives zoom | No clipping at 200% zoom or under the text-spacing override | Fixed heights on text boxes cut off enlarged text | `min-height` and padding instead of `height` |

## Signature checks

**Steps you can tell apart.** List every role pair that sits near each other
(heading and body, label and value, title and metadata). For each pair, name
the property that separates them and its size. A pair separated only by a 1
or 2 px size change fails; fix it with weight, case or color, or merge it.

**A 4 px grid for interface text, not prose.** In interface contexts pick
size and line-height pairs whose line box is a multiple of 4: 12/16, 14/20,
16/24, 20/28, 24/32. Controls then land on the same grid as spacing, and
icons center cleanly. Prose ignores the grid and follows line length and
comfortable leading instead.

**Light on dark.** Light text on a dark surface reads heavier and its edges
bloom. For text at 16 px and under, add about 0.01em to 0.02em tracking and
0.05 to 0.1 more line height, and do not go below weight 400. Large display
text may drop one weight step. Then hand the result to `color-and-contrast`
for the dark-theme contrast check, which includes an APCA pass.

**Fallback match.** Throttle the network and watch the font swap. If lines
rewrap or the layout jumps, tune the fallback (details in thresholds).

## Taste

Offer these as options. Report them as findings only when they break the
project's written type rules.

- Display tracking slightly negative (about -0.01em to -0.02em) at 32 px and
  up.
- `text-wrap: balance` on headings of up to four lines; `text-wrap: pretty`
  on paragraphs to avoid one-word last lines.
- Typographic punctuation in user-facing copy: curly quotes and apostrophes,
  an en dash for ranges (9–5), the ellipsis character, the multiplication
  sign for dimensions.
- Scale ratio and font choice, provided the rules above hold.

## Stress and render

Run `references/content-stress.md` on every text slot, with special attention
to translation growth, the unbroken string and the joined emoji. Then follow
`references/render-verify.md`: read computed font size, line height and
weight rather than the stylesheet, apply the text-spacing override, and check
both themes. Truncated text must stay reachable in full.

## Output

1. **Role map:** a table of role, context (prose, interface, display), size,
   line height, weight, tracking and token name, current versus proposed.
2. **Findings table:**

   | # | Priority | Evidence | Role or selector | Rule broken | Measured | Fix |
   | --- | --- | --- | --- | --- | --- | --- |

   Priority and evidence follow `references/severity.md`.
3. **Token or CSS diff** for the proposed roles.
4. **Not tested:** fonts not loaded, themes or widths skipped, missing real
   strings.

## References

- `references/thresholds.md`: role defaults, grid pairs, APCA levels.
- `references/failures.md`: named failures with flag-when and fixes.
- `references/examples.md`: before and after code.
- Shared: `severity.md`, `content-stress.md`, `render-verify.md`,
  `state-matrix.md` in `references/`.
