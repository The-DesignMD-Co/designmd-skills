# Color and Contrast

## Outcome

Color that means one thing per role, contrast measured on the rendered page,
state changes that move consistently, and an accent rare enough to matter.

## Use it when

- Text is hard to read, especially on tinted cards or images.
- The product has many near-identical grays.
- The brand color marks decoration, links and selection at once.
- Statuses or chart series differ only by hue.
- A dark theme exists and nobody has measured it.

## Do not use it when

- The question is which element should lead: use `visual-hierarchy`.
- The question is type settings for dark mode: use `typography`.
- You need a full assistive-technology review: use `accessible-interface`.

## How it works

The agent lists the color roles in use, names the surface and themes, and
measures every foreground and background pair after opacity is blended.
Exact rules cover WCAG text and non-text contrast, color-alone cues,
worst-spot contrast on images, one meaning per hue, one-directional state
changes and focus rings that survive on filled buttons.

Four checks are specific to this library:

- **Quieter before lower contrast:** recede text with size, weight or order
  first; lower contrast only while it still passes on every surface.
- **Accent budget:** about 10% of the screen or less on tools and reading
  pages, checked from a screenshot.
- **Worst pixel:** contrast on images is measured against the most extreme
  patch under the text, at each width.
- **Dark theme pass:** lighter surfaces for elevation, calmer accents, and an
  APCA reading next to the WCAG ratio.

## Example request

> Consolidate these color tokens into semantic roles and show which text,
> focus, and status combinations fail in light and dark themes.

## What you get

A role map, a contrast table of real pairs, a prioritized findings table with
evidence tags, a token diff, and a list of checks that did not run.

## Package contents

- `SKILL.md`: the agent workflow.
- `references/thresholds.md`, `failures.md`, `examples.md`: numbers, named
  failures and before/after code.
- `references/severity.md`, `content-stress.md`, `render-verify.md`,
  `state-matrix.md`: shared library references, identical in every skill.

## Related skills

`visual-hierarchy` governs emphasis. `typography` tunes text for dark
surfaces. `accessible-interface` covers the wider assistive-technology
experience.

## Sources and influences

Original writing. Ideas that informed it are recorded in `provenance.json`.
Contrast thresholds are cited from WCAG 2.2.
