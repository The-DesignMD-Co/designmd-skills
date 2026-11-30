# Content stress set

Shared by every Design Skills package; copies must stay identical. Designs are
usually judged with tidy sample data. Real products receive the values below.
Feed them into the component or page before calling any layout, type or color
decision finished.

## The set

| Case | Value to paste | What it exposes |
| --- | --- | --- |
| Translation growth | The longest real string, plus 40% more text. For labels under 10 characters, double them. | Buttons, tabs and table headers that only fit English |
| Single character | `A` | Collapsed widths, lopsided centering, avatars that assume two initials |
| Empty | an empty string, `null`, a missing image | Boxes that collapse, stray separators, labels with nothing after them |
| Huge number | `99,999,999.99` and `-1,234.50` | Clipped totals, misaligned columns, minus signs that wrap |
| Right-to-left name | `نور الهدى` | Mirroring, punctuation drift, icons that should or should not flip |
| Joined emoji | `👩‍👩‍👧‍👦` (one grapheme built from seven code points) | Length limits that count code units, cut-off glyphs, odd line heights |
| Unbroken string | `https://example.com/a-very-long-path-without-any-breaks-at-all` (61 characters) | Flex and grid children that refuse to shrink, horizontal scroll |
| Counts | 0 items, 1 item, 2 items, 10,000 items | Plural text, empty states, pagination, totals that overflow badges |
| Long name with no spaces | `Wolfeschlegelsteinhausenbergerdorff` | Truncation and hyphenation behavior |

## How to use it

1. Pick the cases that apply to the component. Every text slot gets the
   translation, empty and unbroken cases at minimum.
2. Render each case at the narrowest shipped width and at 200% zoom.
3. Record breakage as findings with the exact case that caused it.
4. A fix must hold for the case; shortening the sample text is not a fix.

When truncation is the right answer, the full value must remain reachable: a
title attribute is not enough on touch screens, so prefer an expandable row,
a detail view or wrapping.
