# Typography failures

Each failure: name, when to report it, why it matters and the fix. Group
repeats into one finding with a count.

## Size soup

- **Flag when:** computed styles show more than 7 distinct font sizes in a
  product view, or two sizes within 1 px of each other (13 and 14, 15 and 16).
- **Why:** readers try to decode a meaning for every size; near-duplicates
  look like mistakes.
- **Fix:** map each size to a role, merge the near-duplicates, replace raw
  values with tokens.

## Twin roles

- **Flag when:** two neighbouring roles differ only by 1 or 2 px of size.
- **Why:** the level change is invisible at reading distance.
- **Fix:** separate by 200 weight, case or color, or merge them.

## Inherited overlap

- **Flag when:** a parent sets line height in px and a child renders larger
  text, so lines touch or overlap.
- **Why:** a px line height is passed down unchanged.
- **Fix:** unitless line height on containers; set line height per role.

## Endless lines

- **Flag when:** prose runs past 90 characters per line at any shipped width.
- **Why:** the eye misses the start of the next line.
- **Fix:** cap the text column with `max-width` in `ch`; let the page stay
  wide around it.

## Squeezed to fit

- **Flag when:** a label, button or cell drops below the floor (12 px, or the
  role's size) only in one component so the text fits.
- **Why:** the layout problem moved into a legibility problem.
- **Fix:** shorten the copy, allow wrapping, or give the slot more room.

## Hairline on dark

- **Flag when:** weights under 400 appear below 24 px, especially on a dark
  surface.
- **Why:** thin strokes break apart and shimmer.
- **Fix:** 400 or heavier; add a little tracking on dark.

## Cramped capitals

- **Flag when:** uppercase labels have zero or negative tracking.
- **Why:** capitals collide without lowercase shapes between them.
- **Fix:** +0.04em to +0.1em, or switch to sentence case.

## Dancing digits

- **Flag when:** a column of numbers, a timer, a counter or a price that
  updates uses proportional figures.
- **Why:** widths change as digits change; columns stop lining up and live
  values jitter.
- **Fix:** `font-variant-numeric: tabular-nums`; right-align number columns.

## Zoom clip

- **Flag when:** text is cut off at 200% zoom or under the text-spacing
  override.
- **Why:** a fixed `height` on a text box cannot grow.
- **Fix:** `min-height` plus padding; let the box grow.

## Focus zoom on iOS

- **Flag when:** an input, select or textarea renders under 16 px on a touch
  device.
- **Why:** Safari zooms the page on focus and does not zoom back.
- **Fix:** 16 px on touch widths; desktop may stay smaller.

## Swap jump

- **Flag when:** text reflows or the page shifts when the web font arrives,
  or text is invisible for more than about 100 ms.
- **Why:** content moves under the reader's eye or cursor.
- **Fix:** metric-matched fallback; `font-display: swap` or `optional`.

## Silent truncation

- **Flag when:** text ends in an ellipsis and the full value cannot be read
  anywhere on touch devices.
- **Why:** the user loses information with no way back to it.
- **Fix:** wrap, expand on tap, or show the full value in a detail view.
