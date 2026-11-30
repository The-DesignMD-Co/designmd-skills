---
name: color-and-contrast
description: Build and review interface color as named roles with measured contrast, consistent state changes and a sparing accent. Use when text is hard to read, grays multiply, the brand color is on everything, states or statuses rely on hue alone, text sits on images, or a dark theme needs checking.
---

# Color and Contrast

Color in an interface should mean something every time it appears. This skill
maps colors to roles, measures contrast on the rendered result rather than
guessing, and keeps the accent rare enough to keep its meaning.

Hand off neighbouring work: what should lead to `visual-hierarchy`, light-on-
dark type settings to `typography`, full assistive-technology review to
`accessible-interface`.

## Decide first

1. **List the roles in use.** Canvas, surface, raised surface, border,
   text (strong, default, muted), accent or action, focus, selection, and
   status (success, warning, danger, info). Add data-series colors only if
   the product draws charts.
2. **Name the surface.** Work tools and reading pages are mostly neutral with
   a rare accent. Selling pages may run bolder, so treat the accent budget
   there as taste. Charts follow their own palette rules.
3. **Name the themes.** Every shipped theme gets its own pass. A dark theme
   is a second design, not an inversion.
4. **Measure, never estimate.** Contrast comes from computed colors after
   opacity and blending, read from the render. A token name such as
   `text-muted` proves nothing.

## Exact rules

A miss is a finding of at least P2.

| Rule | Threshold | Why | Instead |
| --- | --- | --- | --- |
| Text contrast | 4.5:1; 3:1 for text at 24 px, or 18.66 px bold, and larger (WCAG 1.4.3) | Below this, many readers cannot make out the text | Darken text or lighten the surface; check every surface it sits on |
| Non-text contrast | 3:1 for control boundaries, focus indicators and meaningful icons against neighbours (WCAG 1.4.11) | An input whose border vanishes looks like plain text | Darken the border, or give the control a filled background |
| Composited values | Contrast measured after alpha is blended onto the real background | `rgba` text and translucent panels change with what is behind them | Composite first, or replace alpha with a solid token |
| Not color alone | Links in running text, statuses and selected states also have an underline, icon, text or shape (WCAG 1.4.1) | Hue alone fails color-blind users and greyscale displays | Add the second cue |
| Worst-spot contrast | Text on an image or gradient passes 4.5:1 against the most extreme pixel under its glyphs, at every crop | The average area can pass while the brightest patch hides a word | Add a scrim or a solid plate; recheck at each width |
| One color, one meaning | Each hue role carries one meaning across the product | If blue is both brand decoration and clickable, users click decoration | Split into a brand role and an action role |
| States move one way | Rest to hover to pressed shifts lightness in one direction, each step visible | A hover that lightens on one button and darkens on another reads as a bug | Use a fixed overlay or step per state (see thresholds) |
| Focus survives fill | The focus ring reaches 3:1 against both the filled control and the page | A ring in the button's own color disappears on that button | Draw a gap in the surface color, then the ring |

## Signature checks

**Quieter before lower contrast.** When text must recede, first make it
smaller, lighter in weight or later in the order. Lower its contrast only
while it stays at or above 4.5:1 on every surface it appears on. Muted text
on a tinted card is the classic place this breaks.

**Accent budget.** On work tools and reading pages the accent should cover
roughly 10% of the screen or less. Estimate from a screenshot histogram, or
by counting accent-filled elements. When the accent is everywhere, it stops
pointing at anything; demote decorative uses to neutrals.

**Worst pixel.** For text over imagery, sample the brightest (for light text)
or darkest (for dark text) point under the text box at each tested width,
and compute contrast against that sample, not the average.

**Dark theme pass.** Surfaces get lighter as they rise, rather than relying
on shadows. Accents usually need lower chroma and higher lightness than in
light mode. The WCAG 2 ratio is unreliable close to black, where passing
pairs can still read poorly, so add an APCA check as advisory (targets in
thresholds) and report both numbers.

## Taste

Report as findings only when they break the project's written palette rules.

- Tinted neutrals (grays carrying a trace of the brand hue) versus pure gray.
- Building palettes in OKLCH for even lightness steps.
- Avoiding pure black canvases and pure white text in dark mode.
- How bold the accent runs on selling pages.

## Stress and render

Walk `references/state-matrix.md` for each interactive role in both themes
and in forced-colors mode. Follow `references/render-verify.md`: measure on
the rendered page at every listed width, because images crop differently and
surfaces change. From `references/content-stress.md`, the empty and huge
cases matter most here: they move text onto different backgrounds.

## Output

1. **Role map:** role, token, light value, dark value, where it is used.
2. **Contrast table:** each foreground and background pair actually found,
   with ratio, APCA Lc for dark themes, pass or fail, and evidence tag.
3. **Findings table:**

   | # | Priority | Evidence | Element | Rule broken | Measured | Fix |
   | --- | --- | --- | --- | --- | --- | --- |

   Priority and evidence follow `references/severity.md`.
4. **Token diff.**
5. **Not tested:** themes, states, images or widths not measured.

## References

- `references/thresholds.md`: contrast numbers, state steps, APCA levels,
  scale-to-role mapping.
- `references/failures.md`: named failures with flag-when and fixes.
- `references/examples.md`: before and after code.
- Shared: `severity.md`, `content-stress.md`, `render-verify.md`,
  `state-matrix.md` in `references/`.
