# State matrix

Shared by every Design Skills package; copies must stay identical. A component
is not designed until every state it can reach has been designed in every
theme it ships in. Missing cells are where bugs hide.

## Build the grid

Rows are states; columns are themes plus forced-colors mode. Drop rows the
component cannot reach, and say why.

| State | Light | Dark | Forced colors |
| --- | --- | --- | --- |
| Rest | | | |
| Hover (pointer only) | | | |
| Focus-visible | | | |
| Pressed / active | | | |
| Selected / checked / current | | | |
| Disabled | | | |
| Loading / busy | | | |
| Invalid / error | | | |
| Read-only | | | |
| Visited (links only) | | | |

Then check the combinations people actually hit: focus plus hover, focus plus
error, selected plus disabled, selected plus hover.

## Rules for the cells

- **One direction.** Moving from rest to hover to pressed, the change keeps
  going the same way (each step a little darker on light themes, a little
  lighter on dark ones). A hover that is quieter than rest reads as broken.
- **Focus has its own channel.** Show focus with an outline or ring, not by
  reusing the hover color, so focus and hover can both be visible at once.
  The ring needs 3:1 against whatever it sits on, including a filled button.
- **Disabled stops inviting.** Lower its contrast, remove hover and pressed
  feedback and the pointer cursor. It must still be readable enough to tell
  the user what is unavailable; if the reason matters, say it in text nearby.
- **Selected is not hover.** A selected item keeps a mark that does not depend
  on color alone (a check, a bar, a weight change).
- **Errors add, never replace.** An invalid field keeps its label and value
  and adds a message and an icon; color alone is not enough.
- **Forced colors keeps meaning.** Boundaries drawn only with background color
  vanish in forced-colors mode. Give controls a border (a transparent one is
  enough; the system recolors it) and make sure focus is still drawn.

## Report

Return the filled grid. Each empty or failing cell is one finding, rated with
the shared severity scale (`severity.md`).
