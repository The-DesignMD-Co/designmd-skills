---
name: layout-and-spacing
description: Build and review layouts whose spacing, grouping and alignment show how content relates, using a spacing scale and checks on computed values. Use when padding and gaps are inconsistent, cards are nested in cards, things look slightly misaligned, a layout breaks between breakpoints, or long content blows out a row.
---

# Layout and Spacing

Space is how a layout says what belongs together. This skill picks layout
primitives from content relationships, makes spacing follow a scale with a
clear ratio between levels, and verifies the result from computed values.

Hand off neighbouring work: what should lead to `visual-hierarchy`, line
height and measure to `typography`, cross-device behavior beyond a single
layout (input modes, safe areas, container queries) to `responsive-design`.

## Decide first

1. **Map relationships before columns.** Sketch the content as nested groups:
   which items are peers, which belong to a parent, which are a sequence.
   The grouping drives every spacing value that follows.
2. **Pick the primitive from the relationship.**
   - Sequence of blocks: a vertical stack with one gap.
   - Peers that wrap (tags, buttons, filters): a wrapping row with `gap`.
   - Two-dimensional alignment (cards, forms with columns): a grid.
   - Main content plus a side panel: a sidebar pattern that stacks when the
     main column would drop below its minimum width.
   - Reading: a centered column capped by line length.
3. **Pick density from usage.** Tools used for hours a day can run on a tight
   4 px step scale with small gaps; screens used once a month or once a year
   deserve generous space and one task per screen.
4. **Find the scale.** Use the project's spacing tokens. If none exist,
   propose one built on 4 px: steps of 4 up to 16, then 24, 32, 48, 64
   and 96.

## Exact rules

A miss is a finding of at least P2.

| Rule | Threshold | Why | Instead |
| --- | --- | --- | --- |
| Between beats within | Gap between groups at least 2x the gap inside a group | Proximity is the strongest grouping cue; at equal spacing, groups dissolve | Step up the scale for outer gaps, down for inner |
| Headings bind down | Space above a heading at least 1.5x the space below it | A heading belongs to the content it introduces | Increase top margin or reduce bottom margin |
| On the scale | Spacing values come from the scale; a raw value used 3+ times is a finding | Near-misses read as sloppiness and multiply in code | Snap to the nearest step or add a token with a reason |
| Nested radius | Inner radius equals outer radius minus the padding between them, floored at 0 | Equal radii on nested shapes make the gap look thicker at the corners | Compute the inner radius from the outer one |
| Shared edges | Items in a region align to the same edges; offsets of 1 to 4 px from a shared edge are findings | Tiny misalignments look like errors, larger ones look intended | Align to the column line, or offset clearly |
| Tracks can shrink | Flex and grid children holding text have `min-width: 0` or a `minmax(0, 1fr)` track | Default minimums let one long word push the layout wider than the screen | Set the minimum and wrap or truncate inside |
| Reflow | No horizontal scrolling at 320 CSS px, except data tables, maps, code and diagrams | WCAG 1.4.10; zoomed users depend on it | Stack, wrap or scroll only the wide element |
| Order holds | DOM order matches visual order; no `order`, reversed rows or grid placement that changes reading sequence | Keyboard and screen-reader order follow the DOM | Change the DOM, not just the paint |
| Sticky does not cover focus | Pages with sticky headers set `scroll-padding-top` to at least the header height | Focused or linked elements otherwise land under the header | Add scroll padding; recheck after header height changes |
| Text boxes grow | No fixed `height` on containers of text | Zoom and translations overflow and clip | `min-height` and padding |

## Signature checks

**Spacing ratio, measured.** Pick three spots: inside a group, between
groups, and around a heading. Read the computed margins and gaps (snippet in
`references/render-verify.md`). Report the actual ratios. A between-group gap
under 2x the inner gap fails even if it looks fine in a mockup.

**One grouping device.** Each group is held together by exactly one of:
space, a border, a background tint, or a shadow. Two at once is noise: a
bordered card that also casts a shadow, tint stacked on tint, or a rule drawn
inside a card whose padding already separates things. Choose the lightest
device that works, usually space alone.

**Distinct-value count.** Tally computed spacing, radii and shadows across
the view. Treat values within 2 px as the same intent. Budget for product UI:
8 or fewer spacing values, 3 or fewer radii (plus fully round), 3 or fewer
shadow levels. Report each cluster of near-duplicates with where it occurs.

**Breakpoints from content.** A side panel joins the main column only when
the main column still gets its minimum (for prose, about 65 characters plus
gutters). Derive breakpoints from that arithmetic, not from device names.

## Taste

Report as findings only when they break the project's written system.

- Using `gap` on the parent instead of margins on children.
- A 4 px versus 8 px base step.
- Whether to frame groups with cards at all in a calm, low-density page.
- Asymmetric layouts and deliberately broken grids on selling pages.

## Stress and render

Use the shared stress set (`references/content-stress.md`): the unbroken URL
tests track shrinking, empty values test collapse, and 10,000 items test
lists and pagination. Follow `references/render-verify.md` with the slow
320 to 1920 drag; layouts most often break between named breakpoints. Check
focus rings in `references/state-matrix.md`: they need room and must not be
clipped by `overflow: hidden`.

## Output

1. **Layout model:** the group tree and the primitive chosen for each level.
2. **Value inventory:** counts of spacing, radius and shadow values, with
   near-duplicate clusters.
3. **Findings table:**

   | # | Priority | Evidence | Region | Rule broken | Measured | Fix |
   | --- | --- | --- | --- | --- | --- | --- |

   Priority and evidence follow `references/severity.md`.
4. **CSS or token diff.**
5. **Not tested:** widths, zoom levels and stress cases that did not run.

## References

- `references/thresholds.md`: scale, density, budgets, breakpoint math.
- `references/failures.md`: named failures with flag-when and fixes.
- `references/examples.md`: before and after code.
- Shared: `severity.md`, `content-stress.md`, `render-verify.md`,
  `state-matrix.md` in `references/`.
