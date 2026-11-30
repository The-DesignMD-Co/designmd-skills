# Color and contrast failures

Each failure: name, when to report it, why it matters and the fix.

## Muted on tint

- **Flag when:** secondary text passes on the page background but drops under
  4.5:1 on a tinted card, banner or table stripe.
- **Why:** the token was tested once, on white.
- **Fix:** a darker muted step for tinted surfaces, or quiet the text with
  size or weight instead.

## Alpha guess

- **Flag when:** text or icons use `opacity` or an alpha color and nobody
  measured the blended result on each background.
- **Why:** 45% black on white is 3.36:1, a fail, while the token looks fine
  in the stylesheet.
- **Fix:** composite and measure, or switch to solid tokens.

## Faint boundary

- **Flag when:** an input, checkbox or toggle is identified only by a border
  or fill under 3:1 against its surroundings.
- **Why:** the control reads as plain text or empty space.
- **Fix:** a darker boundary, or a filled field background that reaches 3:1.

## Overloaded accent

- **Flag when:** the accent hue marks brand decoration and clickable items
  (or clickable and selected, or selected and success).
- **Why:** users cannot predict what the color means.
- **Fix:** split the roles; decoration moves to neutral or a second hue.

## Accent flood

- **Flag when:** on a work tool or reading page, accent pixels clearly exceed
  about 10% of the viewport.
- **Why:** when everything is highlighted, nothing is.
- **Fix:** keep the accent for the primary action and current state.

## Traffic lights only

- **Flag when:** success, warning and error, or chart series, differ only by
  hue.
- **Why:** red and green are the most commonly confused pair.
- **Fix:** add an icon and a word; vary shape or pattern in charts.

## Camouflaged links

- **Flag when:** links in running text have no underline and differ from body
  text only by color.
- **Why:** WCAG 1.4.1 needs a non-color cue, and users miss them.
- **Fix:** underline links in prose. Navigation and buttons are exempt when
  their position or shape makes them obvious.

## Vanishing ring

- **Flag when:** the focus ring color matches or nearly matches the filled
  button it surrounds, or the page behind it.
- **Why:** keyboard users lose focus on the most important control.
- **Fix:** gap plus ring, with 3:1 against both neighbours.

## Backwards hover

- **Flag when:** hover lowers contrast on some controls and raises it on
  others, or pressed is lighter than hover on a light theme.
- **Why:** inconsistent feedback reads as a glitch.
- **Fix:** one state method for every interactive role.

## Inverted dark mode

- **Flag when:** the dark theme was made by flipping lightness: shadows on
  near-black, saturated accents vibrating, raised surfaces darker than the
  canvas.
- **Why:** depth and emphasis come out backwards.
- **Fix:** lighter surfaces for elevation, desaturated accents, separate
  contrast measurements.

## Hero text on a photo

- **Flag when:** text over an image passes against the average color but fails
  against the brightest or darkest patch under it at some width.
- **Why:** image crops shift with the viewport.
- **Fix:** a scrim or gradient behind the text, measured at the worst point.

## Gray drift

- **Flag when:** computed styles hold several grays that sit less than 0.02
  apart when measured in OKLab.
- **Why:** near-identical values mean no one knows which to use.
- **Fix:** merge into the role scale; remove unused values.
