# Visual hierarchy failures

Each failure names a pattern, the condition that makes it reportable, the
reason it hurts and the fix. Report one row per root cause, with a count.

## Twin primaries

- **Flag when:** two or more solid-fill buttons of the same size appear in
  one region.
- **Why:** equal weight asks the user to compare choices the design should
  have ranked.
- **Fix:** keep one filled; make the other outline or text. If both really
  are equal, the screen is asking two questions; split it.

## Everything bold

- **Flag when:** more than about a third of the text in a region is weight
  600 or heavier, or every card title, label and value is bold.
- **Why:** weight only signals priority when most text lacks it.
- **Fix:** return labels and secondary text to regular weight; keep bold for
  the value or heading that leads.

## Shouting labels

- **Flag when:** a label (`Revenue`, `Status`) outranks its value on the
  emphasis budget.
- **Why:** people scan for the number or the state, not the caption.
- **Fix:** smaller, regular-weight label; larger or heavier value.

## Badge confetti

- **Flag when:** pills, counters or colored tags appear on more than half the
  rows of a list, or three or more appear on one card.
- **Why:** markers meant to flag exceptions become the background.
- **Fix:** show markers only for states that need action; move the rest to a
  plain text column.

## Flat grid

- **Flag when:** a dashboard or overview shows four or more cards of equal
  size, weight and color while the brief names one of them as most important.
- **Why:** the reader has to read everything to find the one that matters.
- **Fix:** give the lead card more area or a stronger value style, or move it
  first and alone on its row.

## Color-only priority

- **Flag when:** the glance test passes in color but fails in greyscale.
- **Why:** color perception varies; greyscale shows what remains.
- **Fix:** add a size, weight, position or spacing difference.

## Heading by costume

- **Flag when:** a styled `div` or `span` acts as a heading, or a heading
  level was chosen for its default size.
- **Why:** the outline that assistive tech reads no longer matches the page.
- **Fix:** pick the level by structure and style it with a class.

## Orphaned primary

- **Flag when:** the submit or confirm button sits in a page header or a
  distant toolbar, away from the fields it commits.
- **Why:** users finish the task where their attention already is.
- **Fix:** place the action at the end of the content it completes; a sticky
  footer bar is fine.

## Motion for attention

- **Flag when:** something pulses, loops or bounces without being a response
  to the user or an urgent state.
- **Why:** motion beats every static cue, so it wins attention the content did
  not earn, and it distracts people with attention disorders.
- **Fix:** remove the loop; use static emphasis. Keep motion for feedback.

## Order flips on mobile

- **Flag when:** at 390 px a sidebar, filter panel or promo stacks above the
  main content and pushes the lead below the first screen.
- **Why:** the narrow layout silently changes what the page is about.
- **Fix:** put the main content first in the DOM; collapse secondary panels
  behind a toggle on narrow screens.
