# Color and contrast thresholds

Numbers this skill checks. Items marked *taste* are defaults to propose.

## WCAG 2 contrast (compliance bar)

| Criterion | Applies to | Minimum ratio |
| --- | --- | --- |
| 1.4.3, level AA | Body and UI text | 4.5:1 |
| 1.4.3, level AA | Large text: 24 px and up, or 18.66 px and up at bold | 3:1 |
| 1.4.6, level AAA | Body text, enhanced target | 7:1 |
| 1.4.11, level AA | Control boundaries needed to find the control, focus indicators, icons that carry meaning, chart marks | 3:1 against adjacent colors |
| Exempt | Disabled controls, pure decoration, logos | No minimum, though disabled text should stay legible enough to explain itself |

Ratios are computed from relative luminance of the composited sRGB colors.
Use a calculator or the browser's contrast readout; do not eyeball.

Reference points on white (`#ffffff`):

| Foreground | Ratio |
| --- | --- |
| `#767676` | 4.54 (the lightest neutral gray that passes for body text) |
| `#6b7280` | 4.83 |
| `#9ca3af` | 2.54 (fails for text; fine only for decoration) |
| `#d1d5db` as an input border | 1.47 (fails 1.4.11 when it is the only boundary) |

## APCA (advisory second check, mainly for dark themes)

Report as a separate column; it does not replace the WCAG ratio.

| Use | Minimum absolute Lc |
| --- | --- |
| Body text, long reading | 75 (90 preferred) |
| Other text the user must read | 60 |
| Large or heavy headings | 45 |
| Placeholder, disabled or incidental text | 30 |
| Non-text marks such as dividers | 15 |

## Accent budget

- Work tools and reading pages: accent-colored pixels at about 10% of the
  viewport or less. Selling pages: *taste*.
- Count accent uses by meaning. More than one meaning per hue (brand
  decoration and clickable, for example) is a finding regardless of area.

## State steps

Pick one method per product and apply it to every interactive role.

| Method | Hover | Pressed | Notes |
| --- | --- | --- | --- |
| Overlay of the content color | 8% | 12% | Works on any fill; similar fixed opacities appear in Material Design 3 |
| Lightness steps in OKLCH | 0.03 to 0.05 change in L | Another 0.03 to 0.05, same direction | Darker on light themes, lighter on dark |

- Focus is not a step on this ladder. It is a separate ring.
- Selected states add a non-color mark (check, bar, weight).

## Focus ring on filled controls

- Ring contrast: 3:1 against the control fill and against the page.
- Recipe: a 2 px gap in the page color, then a 2 px ring in a high-contrast
  color. Implemented as `outline` with `outline-offset: 2px`, or as two
  stacked `box-shadow` rings.

## Scale-to-role mapping

A 12-step scale per hue maps cleanly to roles. Step 1 is closest to the
canvas, step 12 furthest from it.

| Steps | Role |
| --- | --- |
| 1 and 2 | Canvas and subtle surface |
| 3, 4, 5 | Component fill at rest, hover, pressed or selected |
| 6, 7, 8 | Borders: subtle divider, control boundary, strong or hovered |
| 9 and 10 | Solid fill (buttons, badges) and its hover |
| 11 | Muted text |
| 12 | Strong text |

Check that step 11 on steps 1 to 3 reaches 4.5:1; it is the pair most often
assumed and least often measured.

## Dark theme defaults (*taste* unless measured as a failure)

- Canvas around L 0.15 to 0.2 in OKLCH rather than pure black.
- Raised surfaces 0.02 to 0.04 lighter in L per level.
- Accents: lower chroma, higher lightness than the light-theme value.
- Body text slightly off-white, still meeting both contrast checks.

## Near-duplicate colors

Treat two colors as duplicates when their difference in OKLab is under 0.02
(roughly a delta E of 2). Each duplicate cluster in the computed styles is a
finding for `design-system-audit` and a merge suggestion here.
