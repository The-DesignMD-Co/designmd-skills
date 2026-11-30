# Color and contrast examples

Synthetic examples in plain CSS. Ratios were computed
from the hex values shown.

## 1. Muted text on a tinted card

Before: one muted token everywhere.

```css
:root { --text-muted: #6b7280; --surface-tint: #f3f4f6; }
.card.tinted { background: var(--surface-tint); }
.card .meta  { color: var(--text-muted); }
```

Measured: `#6b7280` on white is 4.83:1 (pass); on `#f3f4f6` it is 4.39:1
(fail, under 4.5). Evidence: observed on the pricing cards.

After: quiet the text with size first, and give tinted surfaces their own
muted step.

```css
:root { --text-muted: #6b7280; --text-muted-on-tint: #4b5563; }
.card .meta        { color: var(--text-muted); font-size: 13px; }
.card.tinted .meta { color: var(--text-muted-on-tint); }  /* 6.87:1 */
```

## 2. Focus ring that disappears on the primary button

Before: the ring uses the button's own blue.

```css
.btn-primary { background: #2563eb; color: #fff; }
.btn-primary:focus-visible { outline: 2px solid #2563eb; outline-offset: 0; }
```

Measured: ring against button fill 1.0:1. The ring is invisible.

After: a gap in the page color separates the ring from the fill.

```css
.btn-primary:focus-visible {
  outline: 2px solid #1d4ed8;   /* 6.7:1 against the white page */
  outline-offset: 2px;          /* white gap: 5.17:1 against the fill */
}
```

Check both themes: on a dark page the gap takes the dark canvas color, so
the ring color usually needs its own dark-theme token.

## 3. White headline on a photo

Before: white text straight on a sky photo. The average behind the text is
mid-blue, but the brightest patch under the headline is about `#e8eef5`.

```css
.hero h1 { color: #fff; }
```

Measured at the worst point: 1.17:1.

After: a gradient scrim under the text block only.

```css
.hero { position: relative; }
.hero::after {
  content: "";
  position: absolute; inset-inline: 0; inset-block-end: 0; height: 60%;
  background: linear-gradient(to top, rgb(15 23 42 / 0.6), transparent);
}
.hero h1 { position: relative; z-index: 1; color: #fff; }
```

Measured at the same patch under the 60% part of the scrim: about 5.2:1.
Re-measure at 390 and 1440 px, because the crop moves the bright patch, and
make sure the headline never extends above the scrim's solid part.
