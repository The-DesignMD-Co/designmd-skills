# Typography thresholds

Numbers this skill checks. Items marked *taste* are starting points to
propose, not defects.

## Role defaults for product UI

A compact starting set on a 4 px grid. Adjust sizes to the brand, but keep
each line box a multiple of 4 in interface contexts.

| Role | Size / line height | Weight | Tracking |
| --- | --- | --- | --- |
| Caption, metadata | 12 / 16 | 400 | +0.01em |
| Label, table cell, dense body | 14 / 20 | 400 or 500 | 0 |
| Body | 16 / 24 | 400 | 0 |
| Subheading | 18 / 28 or 20 / 28 | 600 | 0 |
| Section heading | 24 / 32 | 600 | -0.01em (*taste*) |
| Page title | 30 / 36 or 32 / 40 | 600 or 700 | -0.01em to -0.02em (*taste*) |
| Display | 40 and up, line height 1.05 to 1.2 | 600 to 800 | -0.02em (*taste*) |

Seven sizes is the ceiling, not the goal. Many tools need five.

## Line length and leading

| Context | Characters per line | Line height |
| --- | --- | --- |
| Prose body | 45 to 75 (about 65 is a good target) | 1.4 to 1.6 |
| Captions and notes beside prose | 35 to 55 | 1.3 to 1.5 |
| Headings | Wrap to 2 to 4 lines rather than one long line | 1.05 to 1.25 |
| Interface text | Not a measure question; follows the grid | Line box a multiple of 4 |

`ch` is the width of the zero digit, so `65ch` lands close to 65 average
characters in most Latin text fonts. Check the computed width.

## Separating neighbouring roles

| Difference | Minimum to read as a level |
| --- | --- |
| Size alone | 1.2x ratio, or 3 px or more between 12 and 20 px |
| Weight alone | 200 (400 to 600) |
| Case | Uppercase plus tracking against sentence case |
| Color alone | Weak; combine with one of the above |

## Floors

- Reading and mobile body: 16 px. Dense desktop body: 14 px. Any text a user
  must read: 12 px.
- Touch-device form fields: 16 px (avoids iOS focus zoom).
- Weights under 400: only at 24 px or larger.
- All-caps: +0.04em minimum tracking; +0.06em to +0.1em for 12 px labels.

## Dark surfaces

For light text on dark backgrounds at 16 px or smaller:

- Tracking: add 0.01em to 0.02em.
- Line height: add 0.05 to 0.1.
- Weight: 400 minimum. Display text may go one step lighter than in the
  light theme.

APCA readability targets used as an advisory second check (WCAG 2 ratios
remain the compliance bar; `color-and-contrast` owns the measurement):

| Text | Minimum absolute Lc |
| --- | --- |
| Body and long reading | 75 (90 preferred) |
| Other text the user must read | 60 |
| Large or heavy headings | 45 |

## Font loading

- Use `font-display: swap` or `optional`; text hidden for more than about
  100 ms while a font loads is a finding.
- Match the fallback: declare a local fallback face and tune it with
  `size-adjust` plus the three metric overrides (for ascent, descent and line
  gap) until its metrics sit close to the web font. Target: no line rewraps
  at the swap.
- Every weight and style the CSS uses must be loaded; otherwise browsers
  fake bold and italic.

## Scale ratio (*taste*)

- 1.125 to 1.2 between steps for dense tools.
- 1.25 to 1.333 for reading and selling pages.
