# Render-verify procedure

Shared by every Design Skills package; copies must stay identical. Source code
says what was intended. The rendered page says what ships. Check the render
whenever a browser, a screenshot tool or a running dev server is available.

## Minimum pass

1. **Widths:** 320, 390, 768, 1024 and 1440 CSS px. Also drag slowly from 320
   to 1920 and note every width where something jumps, clips or overlaps.
   Breakage between named breakpoints counts.
2. **Themes:** every theme the product ships, usually light and dark. Check
   each one on its own; never assume dark is light inverted.
3. **Zoom:** 200% at 1280 px, then 400% (equal to a 320 px viewport). Content
   must reflow with no two-way scrolling except for maps, data tables, code
   and diagrams.
4. **Text spacing:** apply the snippet below. Nothing may clip or overlap.
5. **Content stress:** run the shared stress set (`content-stress.md`).
6. **States:** walk the shared state matrix (`state-matrix.md`) for every
   interactive element in scope.
7. **Glance test:** screenshot, blur and greyscale it (snippet below), then
   name the first three shapes your eye lands on.

## Snippets

Paste into the browser console. They read and restyle the page only for the
current tab; reload to undo.

Text-spacing override (the WCAG 1.4.12 values):

```js
document.head.insertAdjacentHTML("beforeend", `<style>
  * { line-height: 1.5 !important; letter-spacing: 0.12em !important;
      word-spacing: 0.16em !important; }
  p { margin-block-end: 2em !important; }
</style>`);
```

Glance test (toggle by running it again):

```js
document.documentElement.style.filter =
  document.documentElement.style.filter ? "" : "blur(8px) grayscale(1)";
```

Read a computed value instead of trusting the stylesheet:

```js
const pick = (sel) => {
  const s = getComputedStyle(document.querySelector(sel));
  return { font: `${s.fontSize}/${s.lineHeight} ${s.fontWeight}`,
           color: s.color, background: s.backgroundColor,
           padding: s.padding, gap: s.gap, radius: s.borderRadius };
};
pick("main h1");
```

Count distinct values used on the page (merge near-duplicates by hand):

```js
function countValues(property) {
  const counts = {};
  document.querySelectorAll("body *").forEach((node) => {
    const value = getComputedStyle(node)[property];
    counts[value] = (counts[value] || 0) + 1;
  });
  return Object.entries(counts).sort(([, x], [, y]) => y - x);
}
countValues("fontSize");  // also: "gap", "borderRadius", "boxShadow", "color"
```

## Without a browser

Say so at the top of the report. Mark findings from code reading as
**inferred** and list every check above that did not run as **untested**. Do
not describe how a page looks if you have not seen it.

## Report what you checked

End every review with one line per check: widths covered, themes, zoom
levels, stress cases and states, plus anything skipped and why.
