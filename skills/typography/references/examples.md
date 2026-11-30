# Typography examples

Synthetic examples in plain CSS, with one Tailwind line.

## 1. Consolidating a size soup

Before: nine sizes found in computed styles, several within 1 px.

```css
.card-title   { font-weight: 600; font-size: 17px; line-height: 22px; }
.card-meta    { font-size: 13px; color: var(--text-muted); }
.card-body    { font-size: 15px; line-height: 1.3; }
.table-cell   { font-size: 14px; }
.badge        { font-size: 11px; text-transform: uppercase; }
.section-head { font-size: 18px; font-weight: 600; }
.page-title   { font-size: 26px; }
.stat         { font-size: 27px; }
.hint         { font-size: 12.5px; }
```

After: five roles on a 4 px grid, mapped to tokens.

```css
:root {
  --text-caption: 12px/16px;  /* meta, hints, badges */
  --text-label:   14px/20px;  /* table cells, dense body */
  --text-body:    16px/24px;
  --text-heading: 20px/28px;  /* card titles, section heads */
  --text-title:   28px/36px;  /* page title, large stats */
}
.card-title, .section-head { font: 600 var(--text-heading) var(--font-sans); }
.card-meta, .hint { font: 400 var(--text-caption) var(--font-sans); }
.badge { font: 500 var(--text-caption) var(--font-sans);
         text-transform: uppercase; letter-spacing: 0.06em; }
```

Why: 17 and 18, 26 and 27, 12.5 and 13 were each one role in disguise. The
badge was 11 px, under the 12 px floor, and uppercase without tracking.

## 2. Numbers that line up

Before: proportional digits, left-aligned.

```css
.invoices td.amount { text-align: left; }
```

After:

```css
.invoices td.amount { text-align: end; font-variant-numeric: tabular-nums; }
```

Tailwind: `<td class="text-right tabular-nums">`.

Test with the stress values `99,999,999.99` and `-1,234.50`: decimal points
should sit in one vertical line and the minus sign should not wrap.

## 3. Dark theme text

Before: the dark theme reuses light-theme type settings, and small text
looks smeary and tight.

```css
[data-theme="dark"] body { color: oklch(0.93 0 0); }
.helper { font-size: 13px; font-weight: 300; line-height: 1.35; }
```

After: weight floor, a touch of tracking and more leading on dark only.

```css
.helper { font-size: 13px; font-weight: 400; line-height: 1.4; }
[data-theme="dark"] .helper { letter-spacing: 0.015em; line-height: 1.5; }
```

Why: weight 300 at 13 px fails the thin-weight floor in any theme. On dark,
small light text needs extra space between letters and lines. Contrast for
both themes is then measured with `color-and-contrast`.
