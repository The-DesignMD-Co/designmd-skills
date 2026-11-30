# Layout and spacing examples

Synthetic examples in plain CSS, with one Tailwind line.

## 1. Settings groups that do not read as groups

Before: every gap is 16 px, and each group is a bordered card with a shadow.

```css
.settings { display: flex; flex-direction: column; gap: 16px; }
.group    { border: 1px solid var(--border); box-shadow: var(--shadow-sm);
            border-radius: 12px; padding: 16px; display: grid; gap: 16px; }
.group h2 { margin: 16px 0; }
```

Measured: inner gap 16, between-group gap 16 (ratio 1.0, needs 2.0); heading
16 above and 16 below (ratio 1.0, needs 1.5); two grouping devices.

After: space does the grouping; one light divider separates sections.

```css
.settings { display: flex; flex-direction: column; gap: 32px; }
.group    { display: grid; gap: 16px; }
.group + .group { border-top: 1px solid var(--border); padding-top: 32px; }
.group h2 { margin: 0 0 4px; }  /* 32 above (after the divider), 4 + 16 below */
```

New ratios: groups 64 apart (32 + divider + 32) vs 16 inside (4.0); heading
32 above and 20 below (1.6). Space does the grouping; the divider only marks
the boundary between peers.

## 2. A row that blows out on a long URL

Before: the link column refuses to shrink at 390 px.

```css
.row      { display: flex; gap: 12px; }
.row .url { flex: 1; white-space: nowrap; }
```

After: the text item may shrink; the URL wraps at any character.

```css
.row      { display: flex; gap: 12px; }
.row .url { flex: 1; min-width: 0; overflow-wrap: anywhere; }
```

Tailwind: `<span class="flex-1 min-w-0 break-words">` (works here because
the minimum width is now 0).

Stress check: the 61-character URL from the shared stress set no longer
causes horizontal scroll at 320 px.

## 3. Concentric corners

Before: both shapes use 16 px, and the corners look heavy.

```css
.tile       { border-radius: 16px; padding: 8px; }
.tile img   { border-radius: 16px; }
```

After:

```css
.tile     { --r: 16px; --pad: 8px; border-radius: var(--r); padding: var(--pad); }
.tile img { border-radius: max(0px, calc(var(--r) - var(--pad))); }
```

Why: the inner radius now follows the outer curve, so the gap stays an even
8 px all the way round.
