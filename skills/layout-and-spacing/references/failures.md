# Layout and spacing failures

Each failure: name, when to report it, why it matters and the fix.

## Even spacing

- **Flag when:** the gap inside groups and the gap between groups differ by
  less than 2x.
- **Why:** the eye cannot find the groups, so the page reads as one long list.
- **Fix:** shrink inner gaps a step, grow outer gaps a step.

## Floating heading

- **Flag when:** a heading has equal or larger space below it than above it.
- **Why:** it appears to belong to the previous section.
- **Fix:** at least 1.5x more space above than below.

## Box in a box

- **Flag when:** a group uses two grouping devices at once (border plus
  shadow, tint inside tint, divider inside a padded card), or cards nest more
  than one level.
- **Why:** each extra frame adds edges to read and steals space from content.
- **Fix:** keep the lightest device that still groups; often just space.

## Off-scale drift

- **Flag when:** a spacing, radius or shadow value outside the scale appears
  3 or more times, or near-duplicates (13, 14, 15 px) coexist.
- **Why:** repeated one-offs signal a missing token and spread by copy-paste.
- **Fix:** snap to the scale, or add a token with a stated reason.

## Thick corners

- **Flag when:** a rounded element sits inside another rounded element with
  the same radius and visible padding between them.
- **Why:** the gap looks wider at the corners than along the edges.
- **Fix:** inner radius = outer radius minus padding.

## Edge jitter

- **Flag when:** elements meant to share an edge are 1 to 4 px apart.
- **Why:** reads as a mistake, which lowers trust in the whole page.
- **Fix:** align to one column line; remove stray padding or borders that
  cause the shift.

## Blowout

- **Flag when:** a long word or URL makes a row, card or table wider than its
  container or the viewport.
- **Why:** flex and grid items default to a minimum width equal to their
  content.
- **Fix:** `min-width: 0` on the item or `minmax(0, 1fr)` on the track, then
  wrap (`overflow-wrap: anywhere`) or truncate with access to the full value.

## Gap between breakpoints

- **Flag when:** the layout overlaps, clips or leaves a dead column at a width
  between the named breakpoints (for example 900 px).
- **Why:** breakpoints were picked from device names rather than content.
- **Fix:** derive the switch width from content minimums; use intrinsic
  layouts (`auto-fit`, `minmax`) or container queries.

## Reorder trap

- **Flag when:** CSS `order`, `row-reverse` or grid placement makes the visual
  sequence differ from the DOM sequence.
- **Why:** keyboard focus and screen readers follow the DOM and jump around.
- **Fix:** reorder the markup.

## Hidden focus

- **Flag when:** a focused element or a jump-link target scrolls under a
  sticky header, or a focus ring is clipped by `overflow: hidden`.
- **Why:** keyboard users lose track of where they are (WCAG 2.4.11).
- **Fix:** `scroll-padding-top` equal to the header height; give rings room
  or draw them inside the element.

## Clipped box

- **Flag when:** a fixed `height` on a text container cuts content at 200%
  zoom, under the text-spacing override, or with translation growth.
- **Why:** text needs to grow; the box will not.
- **Fix:** `min-height` and padding.

## Full-bleed prose

- **Flag when:** paragraphs stretch the full width of a wide screen.
- **Why:** line length runs past 90 characters.
- **Fix:** cap the text column; keep the page background full width.
