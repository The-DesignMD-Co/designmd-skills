# Visual hierarchy thresholds

Numbers this skill checks, with the reason for each. Values marked *taste* are
defaults to propose, not defects to report.

## Emphasis channels

Score each element 0 or 1 per channel, relative to body text in the same
region.

| Channel | Counts as 1 when |
| --- | --- |
| Size | Font or box size at least 1.2x the body equivalent |
| Weight | At least 200 heavier than body (400 to 600, for example) |
| Fill | Solid background or saturated foreground color |
| Contrast | Darker (light theme) or brighter (dark theme) than body text |
| Position | First in reading order within the region, or pinned |
| Isolation | Surrounded by at least 2x the region's usual gap |
| Motion | Animates without user input |

- Lead element: margin of **2 or more** over every neighbour.
- Secondary elements: at most **1** above body.
- Motion counts double against the budget, because it outranks every static
  channel and cannot be ignored. Reserve it for state changes the user caused
  or must respond to.

## Action ladder

| Level | Treatment | Count per region |
| --- | --- | --- |
| Primary | Solid fill, strongest contrast | 0 or 1 |
| Secondary | Outline or tonal fill | Up to 2 is comfortable; more suggests a menu |
| Tertiary | Text button or link | Any |
| Destructive | Danger color, never the default focus | Primary only inside a confirmation step |

A view may have zero primaries when no action clearly dominates, such as a
read-only report. Inventing one is worse than having none.

## Glance test

- Blur: 8 px at 100% zoom on a 1440 px wide capture; 4 px on a 390 px capture
  (smaller screens need less blur to lose the text).
- Pass: the first three noticed shapes appear in the intended order.
- Partial: the right three shapes, wrong order. Still a finding, usually P2.

## Headings

- One `h1` per page or per dialog.
- No level skipped going down. Going back up any number of levels is fine.
- Adjacent heading levels differ visibly: at least a 1.2x size ratio, or a
  200 weight step at the same size (owned by `typography`).

## Placement (task views)

- In a form or task flow, the primary action is reachable without scrolling
  at 390 x 844, or it sticks to the bottom edge. Long reading pages are
  exempt.
- The primary action sits next to the thing it commits (end of the form, foot
  of the dialog), not in a distant header. Distance over roughly one screen
  height between the last field and its submit button is a finding.

## Taste defaults

- One focal point per viewport on selling pages.
- Section headings 1.5x to 2x body size on reading pages; 1.2x to 1.5x in work
  tools.
- Eyebrow labels: once per page.
