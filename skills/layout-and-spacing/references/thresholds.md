# Layout and spacing thresholds

Numbers this skill checks. Items marked *taste* are defaults to propose.

## Spacing scale

A 4 px based scale that covers most products:

| Token | Value | Typical use |
| --- | --- | --- |
| space-1 | 4 px | Icon to label, tight inline pairs |
| space-2 | 8 px | Inside a control, between related lines |
| space-3 | 12 px | Label to field, list item padding (dense) |
| space-4 | 16 px | Card padding (dense), between fields in a group |
| space-5 | 24 px | Card padding (comfortable), between groups (dense) |
| space-6 | 32 px | Between groups (comfortable) |
| space-7 | 48 px | Between sections in an app view |
| space-8 | 64 px | Between sections on reading pages |
| space-9 | 96 px | Between sections on selling pages |

Steps get further apart as they grow, so neighbouring levels stay
distinguishable. Values between steps need a written reason.

## Ratios

| Relationship | Minimum |
| --- | --- |
| Between groups vs. within a group | 2x |
| Above a heading vs. below it | 1.5x |
| Between sections vs. between groups | 1.5x |

Example that passes: fields 16 px apart, field groups 32 px apart, section
heading with 48 px above and 16 px below.

## Distinct-value budgets (product UI)

Count computed values in one view; merge values within 2 px.

| Property | Budget |
| --- | --- |
| Spacing (margin, padding, gap) | 8 or fewer |
| Border radius | 3 or fewer, plus fully round |
| Shadow / elevation | 3 or fewer levels |

Selling pages may exceed these; report only near-duplicate clusters there.

## Density by usage

| Usage | Base step | Control height | Notes |
| --- | --- | --- | --- |
| Hours a day (editors, consoles, trading) | 4 px | 28 to 32 px | Keyboard paths matter more than space |
| Daily, short sessions | 4 or 8 px | 36 to 40 px | Default for most apps |
| Monthly or rarer (setup, tax, onboarding) | 8 px | 44 to 48 px | One task per screen, generous gaps |

Touch targets have their own floor (24 by 24 CSS px under WCAG 2.5.8, 44 to
48 recommended on touch); `accessible-interface` and `responsive-design` own
that rule.

## Nested radius

`inner = max(0, outer - padding)`

| Outer radius | Padding | Inner radius |
| --- | --- | --- |
| 16 px | 8 px | 8 px |
| 12 px | 4 px | 8 px |
| 12 px | 16 px | 0 px (any small value reads fine) |

## Breakpoint arithmetic

A side panel fits next to the main column when:

`viewport >= main minimum + panel width + gutters`

Example: prose minimum 65ch at 16 px (about 520 px in a typical sans), a
280 px panel and three 24 px gutters give about 872 px. Below that width,
stack. Use a container query when the component, not the page, owns the
decision.

## Alignment

- One shared left edge (in left-to-right scripts) per column in a region.
- Offsets of 1 to 4 px from a shared edge are findings; offsets of 8 px or
  more are presumed intentional.
- Optical corrections (icons, round shapes, quotes hanging into the margin)
  are fine when they are consistent and commented.

## Taste defaults

- `gap` on parents rather than margins on children.
- Content width cap for app views: about 1200 to 1440 px; wider only for
  tables, boards and canvases.
