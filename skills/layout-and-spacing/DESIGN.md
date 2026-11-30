# Layout and Spacing

## Outcome

Layouts where space, not decoration, shows what belongs together, built on a
scale and verified from computed values across widths.

## Use it when

- Padding and gaps differ between equivalent components.
- Cards sit inside cards, or borders and shadows stack up.
- Things look slightly misaligned.
- A layout breaks between breakpoints, or a long word pushes a row off
  screen.

## Do not use it when

- The question is which element should lead: use `visual-hierarchy`.
- The question is line length or line height: use `typography`.
- The question is touch input, safe areas or device behavior: use
  `responsive-design`.

## How it works

The agent maps content into nested groups, chooses a layout primitive for
each relationship (stack, wrapping row, grid, sidebar, reading column), and
sets density from how often the screen is used. Exact rules cover the
spacing ratio, heading spacing, the scale, nested radii, alignment, shrinking
tracks, reflow at 320 px, DOM order and sticky headers.

Four checks are specific to this library:

- **Spacing ratio, measured:** gaps between groups at least twice the gaps
  inside them, and more space above headings than below, read from computed
  styles.
- **One grouping device:** each group uses space, a border, a tint or a
  shadow, never two at once.
- **Distinct-value count:** spacing, radius and shadow values tallied from
  the render, with near-duplicates clustered.
- **Breakpoints from content:** side panels join only when the main column
  keeps its minimum width.

## Example request

> Replace the one-off margins in this settings page with a coherent responsive
> layout and explain the grouping.

## What you get

A layout model, a value inventory, a prioritized findings table with evidence
tags, a CSS or token diff, and a list of checks that did not run.

## Package contents

- `SKILL.md`: the agent workflow.
- `references/thresholds.md`, `failures.md`, `examples.md`: numbers, named
  failures and before/after code.
- `references/severity.md`, `content-stress.md`, `render-verify.md`,
  `state-matrix.md`: shared library references, identical in every skill.

## Related skills

`visual-hierarchy` sets priority, `typography` sets intrinsic text size, and
`responsive-design` handles behavior across devices and input types.

## Sources and influences

Original writing. Ideas that informed it are recorded in `provenance.json`.
