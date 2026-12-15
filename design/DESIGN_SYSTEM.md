# Design System

A reusable visual language extracted from an existing app's UI layer. This
document is **style only** — no features, data, or business logic. Component
names here are neutral placeholders.

The aesthetic's internal name in the source is *"WrapUp."*; use your own name.

---

## How to apply this to a new project

1. **Drop in the tokens.** Copy `tokens.css` into your project and import it
   once at the root (before any component styles). Every color, radius, shadow,
   and the page backgrounds reference these CSS variables, so this one file
   powers both light and dark themes.
2. **Load the font.** Manrope (Google Fonts), weights 400/500/600/700/800.
   - Next.js: `import { Manrope } from 'next/font/google'`.
   - Plain HTML: `<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">`
3. **Wire the theme switch.** Set `data-theme="dark"` or `data-theme="light"`
   on `<html>`. With no attribute, the OS preference decides. Persist the
   choice (the source uses `localStorage['fp-theme']`) and apply it before
   first paint to avoid a flash (see the inline script snippet in §10).
4. **Tailwind (optional).** If you use Tailwind v4, add an `@theme` block
   (snippet in `tailwind.preset.js`). If you use Tailwind v3 / JS config, add
   `tailwind.preset.js` to `presets`. If you don't use Tailwind at all, the
   tokens and the component recipes below are self-sufficient.
5. **Match the feel, not just the tokens.** Keep radii generous, shadows soft
   and long-throw, one strong violet accent, and lots of breathing room. See
   §9 (Vibe) and §11 (Do's & Don'ts).

---

## 1. Color palette

> All values are exact. Light = default (`:root`). Dark = `[data-theme="dark"]`
> or OS-dark. The dark palette is an explicit hand-tuned set, **not** an
> inversion.

### Surfaces & borders

| Role | Light | Dark |
|---|---|---|
| `--bg` (page) | `#F7F5FC` | `#140E22` |
| `--surface` (card) | `#FFFFFF` | `#1D1530` |
| `--surface-2` | `#FBF9FF` | `#241A3B` |
| `--surface-3` (header/sidebar) | `#FCFAFF` | `#221834` |
| `--surface-4` | `#F3EFFA` | `#241A3B` |
| `--surface-5` | `#F1ECF6` | `#241A3B` |
| `--surface-6` | `#F0EAF9` | `#241A3B` |
| `--surface-7` (hover tint / radial) | `#EEE7FC` | `#2A2047` |
| `--surface-8` | `#EDE7FB` | `#2A2047` |
| `--surface-9` (divider) | `#E8E1F2` | `#2A2043` |
| `--surface-hover` | `#F6F1FF` | `#2A2043` |
| `--grid` (chart grid) | `#EFE8FA` | `#2A2043` |
| `--border-soft` | `#EDE6F5` | `#332646` |
| `--border-2` | `#E7DEF6` | `#3A2C50` |
| `--border` (default) | `#E4DAF5` | `#332646` |
| `--border-3` | `#E3DAF3` | `#332646` |
| `--border-strong` (inputs) | `#D9CDEA` | `#3D2F55` |

### Accent (primary) family

| Role | Light | Dark |
|---|---|---|
| `--accent` (primary) | `#623BD4` | `#B9A2FF` |
| `--accent-2` (eyebrow) | `#6138C9` | `#B9A2FF` |
| `--accent-hover` | `#4F2CB6` | `#CBB8FF` |
| `--accent-outline` (focus) | `#5D37CA` | `#B9A2FF` |
| `--accent-deep` | `#43229A` | `#CBB8FF` |
| `--accent-deeper` | `#4C2985` | `#CBB8FF` |
| `--accent-border` (hover border) | `#8D72CF` | `#6B5A9E` |
| `--accent-disabled` | `#51447A` | `#46396E` |
| `--on-accent` (text on accent) | `#FFFFFF` | `#140E22` |

### Ink (primary text)

| Role | Light | Dark |
|---|---|---|
| `--ink` | `#211732` | `#F1ECFA` |
| `--ink-2` | `#2B2236` | `#F1ECFA` |
| `--ink-3` | `#2A2038` | `#F1ECFA` |
| `--ink-4` | `#2F2440` | `#ECE4FA` |
| `--ink-soft` | `#3F3350` | `#DCD2EC` |
| `--ink-muted` | `#4B3D5C` | `#C8BBDD` |

### Muted (secondary text)

| Role | Light | Dark |
|---|---|---|
| `--muted` | `#625770` | `#A99CC0` |
| `--muted-strong` (labels) | `#51435F` | `#B4A6CC` |
| `--muted-2` | `#6B5F7A` | `#A99CC0` |
| `--muted-3` | `#7A6E8A` | `#9A8CB4` |
| `--muted-4` | `#8A7CA0` | `#9385AD` |
| `--muted-5` | `#9A8FAA` | `#897BA4` |
| `--muted-6` (hints) | `#857A94` | `#9183AB` |
| `--muted-7` | `#53465F` | `#B0A2C8` |
| `--muted-8` | `#5D516F` | `#A99CC0` |

### Semantic

| Role | Light | Dark |
|---|---|---|
| `--good-ink` (success text) | `#30612E` | `#8FDCAC` |
| `--good-soft` (success bg) | `#E3F4DF` | `#19301C` |
| `--good-soft-2` | `#E8F6E4` | `#1E3327` |
| `--warn-ink` (warning/error text) | `#9A3412` | `#E7A95E` |
| `--warn-soft` (warning bg) | `#FDF3EE` | `#3A2414` |

> Note: the system has no distinct `info` token — the accent violet doubles as
> info. "Error" is expressed through the warn/critical tokens (see sentiment s1
> and dashboard `--crit`). This is captured in **Gaps**.

### Sentiment / mood scale (1 → 5)

A five-step scale used for ratings. Each step has a `face` (fill), `ink`
(text on it), and `soft` (tinted background).

| Step | face (light) | ink (light) | soft (light) | face (dark) |
|---|---|---|---|---|
| s1 | `#FFA5B4` | `#642535` | `#FFF0F2` | `#E24A5C` |
| s2 | `#FFC192` | `#693617` | `#FFF3EA` | `#E07C30` |
| s3 | `#FFDE80` | `#5F4611` | `#FFF8DF` | `#BC8E1B` |
| s4 | `#C8EBAB` | `#30532A` | `#EFF8E8` | `#2FA850` |
| s5 | `#CDB5FF` | `#4C2985` | `#F2EBFF` | `#8E6CEC` |

> In dark mode the `soft` values are computed as
> `color-mix(in srgb, <face> 30%, transparent)`; dark `ink` is always `#FFFFFF`.

### Dashboard chart palette `[inferred: dashboard-scoped, a parallel token set]`

Scoped to a `.dashboard-redesign` container (slightly punchier than the global
set). Category hues & a lime highlight:

| Role | Light | Dark |
|---|---|---|
| category A | `#623BD4` | `#B9A2FF` |
| category B | `#2F7FD4` | `#79B2F0` |
| category C | `#17A07A` | `#4FC9A5` |
| category D | `#D4792B` | `#E7A95E` |
| highlight (lime) | `#BBE34A` / soft `#EEF8D0` | `#C7E86A` / soft `#2C3A16` |
| good / warn / crit | `#2F8F5B` / `#B5721A` / `#C23B5B` | `#6FD69B` / `#E7B45E` / `#F08099` |
| axis | `#D7CCEC` | `#3D2F55` |

### Brand panel (fixed in both themes)

| Role | Value |
|---|---|
| `--panel` | `#4F2CB6` |
| `--panel-ink` | `#FFFFFF` |
| `--panel-veil` | `rgba(255,255,255,0.18)` |

### Celestial / deep-space sub-theme (fixed in both themes)

| Role | Value |
|---|---|
| `--cel-space` | `#060818` |
| `--cel-space-2` | `#0b0d24` |
| `--cel-star` | `#ffffff` |
| `--cel-nebula-a` (violet) | `#7a3fd8` |
| `--cel-nebula-b` (teal) | `#0e8f8c` |
| `--cel-nebula-c` (ember) | `#b0432f` |
| `--cel-glow` (lilac) | `#c78bff` |
| `--cel-teal` (ring) | `#3fc9c0` |
| `--cel-text` / `--cel-text-dim` | `#ffffff` / `#b6b3c4` |

---

## 2. Typography

- **Family:** `Manrope`, fallback `ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`.
- **Source:** Google Fonts, weights **400, 500, 600, 700, 800**, `display: swap`.
- **Headings lean heavy** (700–800) with tight negative tracking; body is 1.5–1.6 line-height.

Type scale (exact values found in source):

| Token | Size | Weight | Line-height | Letter-spacing | Notes |
|---|---|---|---|---|---|
| Display (panel H2) | 44px | 800 | 1.05 | -0.055em | brand panel headline |
| H1 (card title) | 32px | 800 | 1.1 | -0.055em | |
| H1 (dashboard) | 22px | 800 | — | -0.02em | |
| Stat number | 34px | 800 | 1 | -0.02em | `tabular-nums` |
| H3 (card head) | 14px | 800 | — | -0.01em | |
| Body | 15px | 400 | 1.6 | — | |
| Body (dashboard) | 13–13.5px | 400–600 | 1.5 | — | |
| Button | 15px | 700 (bold) | — | — | |
| Label | 14px (sm) | 700 | — | — | muted-strong |
| Field label (dashboard) | 10px | 800 | — | 0.08em | UPPERCASE |
| Eyebrow | 11–12px | 800 | — | 0.15–0.16em | UPPERCASE, accent |
| Small / hint | 12px / 12.5px | 400–600 | — | — | muted-6 |
| Caption / pill | 10.5–11.5px | 700–800 | — | — | |

> Numbers in tiles, tables, and bars use `font-variant-numeric: tabular-nums`.

---

## 3. Spacing & layout

- **Spacing:** Tailwind's default 4px step scale is used throughout
  (`gap-2`, `gap-3`, `px-6`…). Common rhythm: `gap-3` (12px), card padding
  `16–18px` (dashboard) up to `p-7`/`p-10` (auth card).
- **Container max-width:** app shell `1360px`; dashboard `1180px`; auth card `460px`.
- **Breakpoints:** Tailwind defaults **except `lg` is overridden to `56rem`**
  (not 64rem). Dashboard uses raw media queries at `900px` and `560px`.
- **Grid:** dashboard stat grids are `repeat(4,1fr)` → `repeat(2,1fr)` at 900px
  → `1fr` at 560px; 2- and 3-column grids collapse to 1 column at 900px.
- **Section padding:** app content `pt-10 pb-12`, horizontal `px-4` → `sm:px-8`
  → `lg:px-12`.
- **Header height:** 76px (sticky).
- **Sidebar width:** 64px collapsed (`w-16`) ↔ 224px expanded (`w-56`).

---

## 4. Shape & depth

- **Border radius scale (exact, in px):** `9` (small controls/selects),
  `10` (icon buttons), `12` (nav items, icon buttons, toggle),
  `13` (buttons & inputs), `14` (filter bar), `16` (cards, dashboard),
  `26` (hero/auth card), `999` (pills, segmented control).
- **Border widths:** `1px` solid almost everywhere; tabs use a `2.5px`
  bottom indicator; focus outlines are `2px` offset `2–4px`.
- **Shadows / elevation:**
  - Card: `0 22px 64px -31px var(--card-shadow)` — a soft, far, low-opacity
    violet drop (light) / near-black (dark).
  - Segmented active chip: `0 1px 4px rgba(98,59,212,.3)`.
  - Menu/popover: `var(--menu-shadow)` (`rgba(76,47,110,.45)` light / `rgba(0,0,0,.6)` dark).
  - Tooltip: `0 6px 20px rgba(0,0,0,.25)`.
- **Glass / blur:** headers use `backdrop-blur` over a translucent surface
  (`bg-[var(--surface-3)]/95` or `/85`).

---

## 5. Backgrounds

- **Page radial:** `radial-gradient(ellipse at 50% 46%, var(--surface-7) 0%, var(--bg) 69%)`
  — a soft halo behind app content and the auth form panel.
- **Brand panel veil:** `radial-gradient(ellipse at 18% 8%, var(--panel-veil) 0%, transparent 52%)`
  over the solid `--panel` violet.
- **Suppressed/striped bar:** `repeating-linear-gradient(45deg, var(--surface-2), var(--surface-2) 6px, var(--border) 6px, var(--border) 7px)`.
- **Celestial:** layered starfield + drifting nebula blobs over `--cel-space`
  (deep space, both themes). `[inferred: generated in a canvas/SVG component]`
- No photographic imagery or noise textures in the core UI.

---

## 6. Components (visual spec)

### Primary button
```
min-height: 52px; radius: 13px; padding: 0 24px; font: 15px/700;
gap: 12px (icon); transition: colors;
bg: --accent; color: --on-accent;
hover bg: --accent-hover;
focus-visible: outline 2px --accent-outline, offset 4px;
disabled: bg --accent-disabled, cursor: wait;
```
Full-width variant adds `width: 100%`. Buttons often carry a trailing line icon (18px).

### Secondary button
```
border: 1px --border-strong; bg: --surface-2; color: --muted-strong;
hover: border --accent-border; focus-visible outline 2px --accent;
```

### Input / field
```
margin-top: 8px; min-height: 52px; width: 100%; radius: 13px;
border: 1px --border-strong; bg: --surface-2; padding: 0 16px; font: 15px;
outline: none;
focus-visible: border --accent + ring 2px --accent @ 30% alpha;
```
Label: block, 14px/700, `--muted-strong`. Hint: 12px, `--muted-6`, margin-top 6px.

### Select (dashboard) `[inline, not a component]`
```
font: 13px/600; color: --ink; bg: --surface-2; border: 1px --border;
radius: 9px; padding: 7px 10px; min-width: 120px; cursor: pointer;
focus: outline 2px --accent, offset 1px;
```

### Card
```
radius: 26px; border: 1px --border; bg: --surface;
shadow: 0 22px 64px -31px --card-shadow; overflow: hidden;
```
Dashboard card variant: radius 16px, padding `16px 18px`, no big shadow.

### Header / nav
```
height: 76px; sticky top 0; border-bottom: 1px --surface-9;
bg: --surface-3 @ 85–95% + backdrop-blur; content max-width 1360px;
logo left; actions right (byline, theme toggle, profile menu).
```

### Sidebar (collapsible)
```
width 64px (rail) ↔ 224px (expanded); sticky; full height minus header;
border-right 1px --surface-9; bg --surface-3; px 10px py 16px;
item: min-h 44px; radius 12px; px 12px; 14px/700; gap 12px;
  active: bg --accent, color --on-accent;
  idle: color --muted-strong; hover bg --surface-7, color --accent;
transition width 200ms; sub-md it becomes a left overlay with a black/40 scrim.
```

### Segmented control (pill)
```
wrapper: inline-flex; bg --surface-2; border 1px --border; radius 999px; padding 3px;
button: 12.5px/700; color --muted; padding 6px 13px; radius 999px;
  active ([aria-pressed=true]): bg --accent, color #fff, shadow 0 1px 4px rgba(98,59,212,.3).
```

### Tabs
```
row: border-bottom 1px --border; gap 4px;
tab: 13.5px/700; color --muted; padding 10px 14px; border-bottom 2.5px transparent;
  hover: color --ink;
  current ([aria-current=page]): color --accent, border-bottom-color --accent.
```

### Icon button
```
size 36–40px; grid place-items center; radius 10–12px;
border 1px --border; bg --surface; color --muted;
hover: color --accent + border --accent (or --accent-border).
```

### Badge / chip / pill
```
inline-flex; font 10.5–11.5px/700–800; padding 2–5px 8–10px; radius 999px;
bg --surface or --surface-2; border 1px --border; color --muted.
Reset/danger chip hover: color --crit, border --crit.
```

### Stat tile
```
column; gap 6px; big value 34px/800 tabular-nums; denominator 15px --muted;
icon wrap 40px square, radius 12px; delta 12px/700 (up=good, down=crit, flat=muted);
optional 30px sparkline.
```

### Bar / meter row
```
grid: 140px | 1fr | 58px; track height 22px, radius 7px, bg --surface-2, border 1px --border;
fill animates width over .9s cubic-bezier(.22,1,.36,1), radius 6px 0 0 6px;
suppressed state uses the 45° striped gradient.
```

### Table (scorecard)
```
width 100%; border-collapse; font 13px;
th: 10.5px/800 UPPERCASE, tracking .06em, --muted, border-bottom 1px --border;
td: padding 10px, border-bottom 1px --border, vertical-align middle;
last row: no border; sortable th hover → --accent.
```

### Comment card
```
border 1px --border; radius 12px; padding 12px 14px; bg --surface-2;
meta row 11.5px --muted; body 13.5px --ink.
```

### Tooltip
```
position fixed; bg --ink; color --bg; 12px/600; padding 7px 10px; radius 9px;
shadow 0 6px 20px rgba(0,0,0,.25); max-width 230px; fades over .12s.
```

### Empty state
```
column; centered; padding 34px; color --muted; big glyph 38px.
```

### Alerts (inline)
```
success: role=status, 14px/700, color --good-ink.
error/warn: role=alert, 14px/700, color --warn-ink.
```

> **Not present as reusable components** (see Gaps): modal/dialog, toast,
> loader/skeleton, styled select primitive. Document these from the recipes
> above or add your own.

---

## 7. Iconography

- **Custom inline SVG line-icon set** (not an icon library). ~14 glyphs:
  clock, lock, arrow, back, check, send, spark, chat, plus, chevron, user,
  logout, sun, moon.
- **Spec:** `viewBox 0 0 24 24`, `fill: none`, `stroke: currentColor`,
  `stroke-width: 1.7`, round line caps & joins, `aria-hidden`.
- **Sizes:** `size-4` (16px), `size-5` (20px, default), `18px` inline-with-text.
- **Color:** inherits `currentColor` — tinted via text color (muted idle,
  accent on hover).

Because it's `currentColor` + a single `<path>`, you can add glyphs by dropping
in any 24×24 path string.

---

## 8. Motion

- **Durations:** route-enter `190ms`; width/transitions `180–200ms`; tab
  `150ms`; bar fill `900ms`; tooltip `120ms`; face hover `200ms`.
  Celestial: twinkle `4s`, drift `26s`, ring-spin `3.2s`, bob `6s`,
  pulse `2.6s`, indeterminate `1.6s`.
- **Easings:** `ease-out` (entrances), `cubic-bezier(.22,1,.36,1)` (bar fill,
  a decelerating snap), `cubic-bezier(.2,.9,.3,1.2)` (celestial pop, slight
  overshoot), `linear` (spin).
- **Named keyframes:** `float`, `twinkle`, `arrive`, `pop`, `fp-route-enter`,
  and the `cel-*` family (twinkle, drift, ring-spin, pulse, indeterminate,
  fade-in, bob, burst, pop).
- **Hover micro-interactions:** emoji faces `scale(1.14) rotate(-3deg)`;
  buttons/links shift color only.
- **Accessibility:** everything is disabled under
  `@media (prefers-reduced-motion: reduce)` (static frame).

---

## 9. Overall vibe

Soft, modern, and friendly — a near-white violet-tinted canvas with one
confident violet accent, heavy rounded type, and generous whitespace. Depth
comes from large, far, low-opacity shadows rather than hard edges, giving a
light "floating card" feel. The dark theme is a deliberate deep-plum night
palette (not a flat invert), keeping the same warmth. A distinct "celestial"
deep-space mode adds playful, calm ambient motion (stars, drifting nebulae,
glowing rings). **Density:** comfortable-to-airy; roomy padding, few hard
dividers. **Tone:** approachable, polished, calm — tactile but never loud.

---

## 10. Theme-switch snippet (no-flash)

Apply a saved choice before first paint, then let CSS handle the OS default:

```html
<script>
  try {
    var t = localStorage.getItem('theme');   // source key: 'fp-theme'
    if (t === 'dark' || t === 'light')
      document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
</script>
```
Toggle by writing `data-theme` on `<html>` and persisting to `localStorage`.

---

## 11. Do's and Don'ts

**Do**
- Use `--accent` as the single brand color; reach for the accent ramp
  (`-hover`, `-deep`, `-outline`) rather than inventing new violets.
- Reference tokens via `var(--token)` everywhere; never hard-code hexes in
  components — that's what keeps light/dark in lockstep.
- Keep radii generous and consistent (13px controls, 16–26px cards).
- Keep one soft, far shadow on elevated surfaces; avoid stacking shadows.
- Pair every interactive element with a visible `2px` accent focus outline.
- Use `tabular-nums` for any numbers that update or align in columns.
- Gate all motion behind `prefers-reduced-motion`.
- Keep headings heavy (700–800) with tight negative tracking.

**Don't**
- Don't invert the light palette to make dark — use the provided dark values.
- Don't re-theme the brand panel or celestial surfaces per mode; they're fixed.
- Don't introduce a second accent hue; use the sentiment/category scales for
  categorical color instead.
- Don't use pure black text/shadows in light mode — ink is violet-black
  (`#211732`), shadows are violet-tinted.
- Don't assume `lg` = 64rem; this system sets it to **56rem**.
- Don't add hard 1px dividers everywhere; prefer spacing and the soft
  `--surface-9` hairline.

---

## Gaps

- **No `info` token** — accent violet serves as info; "error" is carried by the
  warn/critical tokens (`--warn-ink`, dashboard `--crit`), not a dedicated
  `--error`. Add one if your app needs a distinct error red.
- **No reusable components for:** modal/dialog, toast/snackbar, styled
  `<select>`, loader/skeleton, popover. Only `Button` and `Card` exist as
  shared components; everything else is composed inline per page. The recipes
  in §6 are reconstructed from those inline usages.
- **`shadcn/ui` is referenced in the project's stack docs but not actually
  present** in the component code — so nothing here is a shadcn/library default.
- **Tailwind config is CSS-first (v4).** There is no JS config in the source;
  `tailwind.preset.js` is an optional convenience for v3/JS-config consumers
  `[inferred mapping]`.
- **Celestial starfield/nebula/orb** are generated in JS/canvas components;
  only their color tokens and animation timings are captured here, not the
  particle geometry.
- **Exact spacing scale** is Tailwind's default 4px step (not redefined in
  source); specific paddings cited are the observed common values, not an
  exhaustive scale.
