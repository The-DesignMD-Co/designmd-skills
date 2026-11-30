---
name: visual-hierarchy
description: Fix flat, noisy or mis-prioritized screens so reading order and the one primary action are clear at a glance. Use when everything looks equally important, buttons compete, a dashboard is hard to scan, or headings do not outline the page.
---

# Visual Hierarchy

Hierarchy is the order in which a screen asks to be read. This skill makes
that order deliberate, measures whether the render matches it, and fixes it
mostly by taking emphasis away.

Hand off neighbouring work: type scale and line length to `typography`,
spacing values and grids to `layout-and-spacing`, color roles and contrast
math to `color-and-contrast`, whole-product reviews to `interface-critique`.

## Decide first

1. **Write the intended order before looking.** Name the three things a user
   must notice, in sequence, and the single action the view exists for. If
   you cannot, the problem is product priority, not styling; ask, or run
   `design-context` first.
2. **Identify the surface.** The surface sets how much contrast between levels
   is appropriate:
   - *Selling pages* (landing, pricing): one dominant focal point per viewport,
     large jumps between levels.
   - *Work tools* (admin, dashboards, editors used daily): quiet overall; the lead
     is whatever changed or needs a decision; the primary action is per region.
   - *Reading pages* (docs, articles): the heading outline is the hierarchy; keep
     decoration near zero.
3. **Scope the region.** Rules below apply per region (a card, a panel, a
   dialog, a page section), not per page, unless stated.

## Exact rules

A miss on any of these is a finding with at least P2 severity.

| Rule | Threshold | Why | Instead |
| --- | --- | --- | --- |
| One filled primary | At most one solid-fill button per region | Two equal calls to action make the user compare instead of act | Demote the rest to outline, tonal or text buttons |
| Glance order | Blurred greyscale render: first three shapes match the written intended order | If order only survives in color, it fails for many users and on poor screens | Change size, weight, position or space, not hue |
| Primary lead | The lead element beats each neighbour on at least 2 emphasis channels | One channel alone (only bigger, only bolder) reads as noise | Add a second channel or strip one from the neighbour |
| One h1, no skipped levels | Exactly one `h1`; never `h2` to `h4` | Screen-reader users navigate by heading; gaps look like missing content | Re-level the markup; restyle with classes |
| Visual level follows semantic level | A heading never renders larger or heavier than its parent heading | The outline and the look disagree, so one of them lies | Choose the level by structure, then style it |
| Reading order equals focus order | Tab order follows the visual sequence | Reordering with CSS alone strands keyboard users | Fix DOM order; avoid `order` and grid placement that cross reading order |
| Status not by color alone | Every priority or state cue also has text, an icon or shape | Color-blind users and greyscale screens lose it | Pair the hue with a word or a glyph |

## Signature checks

**Glance test.** Blur the render 8 px and remove color (snippet in
`references/render-verify.md`). Write down the first three blobs you notice.
Compare with the intended order. A mismatch is a finding; describe which blob
stole attention and why (size, darkness, isolation).

**Emphasis budget.** For each element in a region, count its emphasis
channels: size, weight, fill, contrast, position (top or leading edge),
isolation (surrounding space), motion. The lead needs a margin of 2 or more
over every neighbour. Secondary items may sit at most 1 channel above body
text. When the budget is blown, remove channels from the competitors before
adding any to the lead.

**Quieter before louder.** To raise one thing, lower its rivals: reduce the
weight of labels, turn secondary buttons into text buttons, drop borders that
merely separate. Only after that, enlarge the lead. When quieting text, change
size, weight or position before contrast, and never take text contrast below
4.5:1 (see `color-and-contrast`).

**Outline read.** Extract headings in DOM order and read them as a table of
contents. If the list would not orient a newcomer, the hierarchy is wrong even
if the page looks right.

## Taste

Report these only when they break a rule the project already set for itself;
otherwise offer them as options, never as defects.

- How many focal points a long marketing page carries (one per viewport is a
  strong default, not a law).
- Left-aligned versus centered section heads.
- Eyebrow labels above headings; useful once per page, tiring on every block.
- Icons beside headings. They help scanning in lists of peers and add noise
  above prose.

## Stress and render

Run the shared content stress set (`references/content-stress.md`): long
translated titles often overtake the primary action, and empty values let
secondary items move up. Then follow `references/render-verify.md` at the
listed widths and in both themes, because hierarchy often inverts on narrow
screens when side panels stack above the main content. Check the button
states in `references/state-matrix.md` so the primary stays primary on hover
and focus.

## Output

Return, in this order:

1. **Intended order:** the three items and the one action, as written in step 1.
2. **Observed order:** the glance-test result, marked observed or inferred.
3. **Findings table:**

   | # | Priority | Evidence | Region | Rule broken | Measured | Fix |
   | --- | --- | --- | --- | --- | --- | --- |

   Priority and evidence tags follow `references/severity.md`. Merge repeats
   of one cause into a single row with a count.
4. **Fix plan:** removals first, then additions, each with the code change.
5. **What already works:** at most three items, so the fix does not undo them.
6. **Not tested:** every check from the render procedure that did not run.

## References

- `references/thresholds.md`: channel scoring, button ladder, numbers.
- `references/failures.md`: named failures with flag-when and fixes.
- `references/examples.md`: before and after code.
- Shared: `severity.md`, `content-stress.md`, `render-verify.md`,
  `state-matrix.md` in `references/`.
