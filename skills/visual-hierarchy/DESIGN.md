# Visual Hierarchy

## Outcome

A screen whose reading order is deliberate, written down, and confirmed on
the rendered page, with one clear primary action per region.

## Use it when

- Everything on a dashboard or page carries the same weight.
- Two or more buttons compete to be the main action.
- Labels are louder than the values they describe.
- Headings look right but do not outline the page for assistive tech.

## Do not use it when

- You need a type scale or line length: use `typography`.
- You need spacing values or a grid: use `layout-and-spacing`.
- You need contrast numbers or palette roles: use `color-and-contrast`.
- You want a full product review: use `interface-critique`.

## How it works

The agent writes the intended order (three items and one action) before it
looks at the screen. It then checks the render against that intent with four
tests that are specific to this library:

- **Glance test:** blur the screenshot 8 px and remove color; the first three
  shapes must match the intended order.
- **Emphasis budget:** count emphasis channels per element; the lead needs a
  margin of two over each neighbour.
- **Quieter before louder:** fix competition by removing emphasis from rivals
  before adding it to the lead.
- **Outline read:** the heading list must work as a table of contents.

Rules with numbers (one filled primary per region, one `h1`, no skipped
levels) are reported as defects. Style preferences are offered as options.

## Example request

> This dashboard feels flat. Make the next action and the account risk obvious
> without hiding the supporting metrics.

## What you get

Intended versus observed order, a prioritized findings table with evidence
tags, a removal-first fix plan with code, what already works, and a list of
checks that did not run.

## Package contents

- `SKILL.md`: the agent workflow.
- `references/thresholds.md`, `failures.md`, `examples.md`: numbers, named
  failures and before/after code.
- `references/severity.md`, `content-stress.md`, `render-verify.md`,
  `state-matrix.md`: shared library references, identical in every skill.

## Related skills

`typography`, `layout-and-spacing` and `color-and-contrast` tune the
individual tools of hierarchy. `interface-critique` judges the whole product.

## Sources and influences

Original writing. Ideas that informed it are recorded in `provenance.json`.
