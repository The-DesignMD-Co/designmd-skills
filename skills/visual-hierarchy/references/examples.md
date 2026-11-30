# Visual hierarchy examples

Synthetic examples. Plain CSS and HTML unless noted.

## 1. Twin primaries in a plan card

Before: both buttons are filled, so neither leads.

```html
<div class="plan">
  <h3>Team plan</h3>
  <p class="price">$24 <span>per seat / month</span></p>
  <button class="btn btn-solid">Start free trial</button>
  <button class="btn btn-solid">Talk to sales</button>
</div>
```

After: one filled action, one quiet alternative.

```html
<div class="plan">
  <h3>Team plan</h3>
  <p class="price">$24 <span>per seat / month</span></p>
  <button class="btn btn-solid">Start free trial</button>
  <a class="btn-text" href="/sales">Talk to sales</a>
</div>
```

```css
.btn-text { background: none; padding-inline: 0; text-decoration: underline;
            text-underline-offset: 0.2em; color: var(--text-default); }
```

Why: the trial is the action the page is built for. Sales remains reachable
but no longer competes. Finding row: *P2, observed, Twin primaries, 2 solid
buttons in one card.*

## 2. Label louder than its value

Before: the caption wins on size, weight and case.

```css
.metric-label { text-transform: uppercase; font-weight: 700; font-size: 14px;
                color: var(--text-strong); }
.metric-value { color: var(--text-muted); font-weight: 400; font-size: 14px; }
```

Emphasis budget: label 3 channels (weight, contrast, case acting as size),
value 0. The lead is backwards.

After: the value leads by size, weight and contrast; the label steps back.

```css
.metric-label { color: var(--text-muted); font-size: 13px; }
.metric-value { font-size: 28px; font-weight: 600; line-height: 36px;
                color: var(--text-strong);
                font-variant-numeric: tabular-nums; }
```

The muted label still needs 4.5:1 against its surface; check it with
`color-and-contrast` rather than trusting the token name.

## 3. Heading levels chosen by size

Before: the author wanted a small heading, so picked `h4` under an `h2`.

```html
<h2>Billing</h2>
<h4>Payment method</h4>
<h4>Invoices</h4>
```

After: structure picks the level; a class picks the look.

```html
<h2>Billing</h2>
<h3 class="title-sm">Payment method</h3>
<h3 class="title-sm">Invoices</h3>
```

Tailwind equivalent for the class: `<h3 class="text-base font-semibold">`.

Why: the outline now reads Billing, then its two parts, with no missing level.
