# Typography

## Outcome

A small set of named text roles with explicit numbers, checked on the render
and against real content, in every theme the product ships.

## Use it when

- Headings, labels and body text blur together.
- The codebase holds many one-off font sizes.
- Text is cramped, lines run too long, or numbers jitter in tables.
- Dark-mode text looks smeary or thin.
- A font change is planned and needs a safe fallback.

## Do not use it when

- The question is which element should lead: use `visual-hierarchy`.
- The question is spacing between blocks: use `layout-and-spacing`.
- The question is text color contrast: use `color-and-contrast`.

## How it works

The agent first labels each text block as prose, interface or display,
because each follows different rules. It then builds a role map and checks
it against exact rules: body size floors, 16 px mobile inputs, 45 to 75
character lines, unitless line height, tracking for capitals, a weight floor
for thin faces, tabular numerals and zoom survival.

Four checks are specific to this library:

- **Steps you can tell apart:** neighbouring roles separated only by size
  need a 1.2x ratio; otherwise they must differ in weight, case or color, or
  be merged.
- **A 4 px grid for interface text only:** pairs like 14/20 and 16/24 keep
  controls on the spacing grid; prose ignores the grid.
- **Light-on-dark settings:** small light text on dark gets a little more
  tracking and leading and no thin weights, then a contrast handoff.
- **Fallback match:** the web-font swap must not rewrap lines.

## Example request

> Consolidate this page into a readable type system and show which existing
> one-off styles should become tokens.

## What you get

A role map (current versus proposed), a prioritized findings table with
evidence tags, a token or CSS diff, and a list of checks that did not run.

## Package contents

- `SKILL.md`: the agent workflow.
- `references/thresholds.md`, `failures.md`, `examples.md`: numbers, named
  failures and before/after code.
- `references/severity.md`, `content-stress.md`, `render-verify.md`,
  `state-matrix.md`: shared library references, identical in every skill.

## Related skills

`visual-hierarchy` decides relative priority. `layout-and-spacing` controls
the space around text. `color-and-contrast` measures text contrast.

## Sources and influences

Original writing. Ideas that informed it are recorded in `provenance.json`.
