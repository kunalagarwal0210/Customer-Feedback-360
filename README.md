# Customer Feedback 360

A base for new projects, built around a reusable **design system** — a complete
visual language (color, type, spacing, shape, motion, components) captured as
drop-in tokens.

Start here before writing any UI, so every new app shares one consistent look.

---

## What's in here

```
design/
├── DESIGN_SYSTEM.md    Full human-readable spec + "How to apply" guide
├── tokens.css          CSS custom properties (light + dark) — the source of truth
├── tailwind.preset.js  Optional Tailwind mapping of the same tokens
└── preview.html        Self-contained preview of the whole system (open in a browser)
```

## Quick start

1. **See it.** Open `design/preview.html` in any browser and toggle light/dark
   (button, top-right) to view the palette, type scale, and every component.
2. **Read it.** `design/DESIGN_SYSTEM.md` has the full spec and a
   *"How to apply this to a new project"* section at the top.
3. **Use it.** Copy `design/tokens.css` into your app and import it once at the
   root, then style everything with `var(--token)`:

   ```css
   /* app entry stylesheet */
   @import "./design/tokens.css";

   .my-card {
     background: var(--surface);
     border: 1px solid var(--border);
     border-radius: 26px;
     box-shadow: var(--shadow-card);
   }
   ```

4. **Load the font.** Manrope (weights 400/500/600/700/800):

   ```html
   <link rel="stylesheet"
     href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap">
   ```

5. **Theme switching.** Set `data-theme="dark"` or `data-theme="light"` on
   `<html>`. With no attribute, the OS preference decides. Persist the choice in
   `localStorage` and apply it before first paint (snippet in `DESIGN_SYSTEM.md`).

### Using Tailwind?

- **Tailwind v4 (CSS-first):** import `tokens.css` and add an `@theme` block —
  see the snippet at the bottom of `tailwind.preset.js`.
- **Tailwind v3 / JS config:** add the preset:

  ```js
  // tailwind.config.js
  module.exports = { presets: [require('./design/tailwind.preset.js')] };
  ```

> Note: this system overrides the `lg` breakpoint to **56rem** (not Tailwind's
> default 64rem). Layouts assume this.

---

## License

Private/internal starter. Add a license before sharing externally.
