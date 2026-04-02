---
name: brand-guidelines
description: Applies Primus Racing's official brand colors, typography, texture, and image treatment rules to any web, print, or motion artifact. Use this skill whenever you are building, styling, or reviewing any Primus Racing visual output.
license: Complete terms in LICENSE.txt
---

# Primus Racing Brand Guidelines

## Overview

Primus Racing's visual identity is built on the tension between precision engineering and raw performance. The system is deliberately restrained in color (a limited corporate palette) but expansive in expression — every element, whether a photograph, a CAD illustration, or a texture, obeys the same compositional rules. The result is a brand that feels both technical and alive.

**Keywords**: branding, corporate identity, visual identity, color palette, typography, duochrome, texture, composition, CAD aesthetic, racing, web design

---

## 1. Color Palette

The palette is **derived directly from the logo** and is strictly limited to three colors plus functional neutrals. Do not introduce any color outside this system.

### Logo Colors — Source of Truth

These are the only brand colors. Every visual output must be built from these.

| Role | Name | Hex | Where it appears in the logo |
|------|------|-----|------------------------------|
| Brand accent | **Primus Orange** | `#F47920` | Dual-slash icon; "RACING" wordmark label |
| Dark base | **Primus Black** | `#0D0D0D` | Background of dark logo variants; full-black monochrome |
| Light base | **Primus White** | `#FFFFFF` | Wordmark on dark backgrounds; white monochrome icon |
| Wordmark grey | **Primus Grey** | `#E0DFDF` | "Primus" wordmark on dark-background logo — a warm off-white, not pure white |

### Functional Neutrals

Derived from the black/white system — no new hues, only tints and shades.

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Dark surface | **Surface Dark** | `#1A1A1A` | Cards, panels, overlays on dark backgrounds |
| Mid grey | **Surface Mid** | `#3A3A3A` | Borders, dividers, disabled states |
| Light grey | **Surface Light** | `#F5F5F5` | Light section backgrounds |

### Application Rules (from Brand.md)

- **Orange is the only accent.** There are no secondary or tertiary accent colors. Every graphic accent — circles, lines, highlights, CTAs — uses Primus Orange.
- **One accent per canvas.** Orange is used deliberately and sparingly; its power comes from contrast against black or white fields.
- **Duochrome treatment**: Photographs must be desaturated and re-tinted using Primus Black in shadows and Primus Orange in highlights.
- **Monochrome contexts**: When color cannot be used (print, embossing, single-color production), use the pure Black or pure White logo variants — never attempt to replicate orange in these contexts.
- **No additional brand colors** may be introduced for any digital or print output. If a composition needs more variation, achieve it through opacity, scale, and composition — not new hues.

---

## 2. Typography

### Type Scale

| Level | Font | Weight | Style | Use |
|-------|------|--------|-------|-----|
| Display / Hero | **Bebas Neue** or **Barlow Condensed Black** | 900 | Uppercase | Hero headings, large overlines |
| H1–H2 | **Inter** | 700–800 | Normal | Section headings |
| H3–H4 | **Inter** | 600 | Normal | Sub-headings, card titles |
| Body | **Inter** | 400 | Normal | Paragraphs, descriptions |
| Caption / Label | **Inter** | 500 | Uppercase + tracked | Overlines (`OUR SOLUTIONS` style), sponsor labels, data labels |
| Monospace / Technical | **JetBrains Mono** or **IBM Plex Mono** | 400 | Normal | CAD data, telemetry readouts, code |

### Typography Rules

- **Overlines** (small caps, tracked, accent color) precede major headings to establish hierarchy — e.g. `OUR SOLUTIONS` above a large H1.
- **Italic** is used specifically for emphasis within display headings to create rhythm (see `built for *real life*` pattern).
- Text on dark backgrounds: **White `#FFFFFF`** or **Mist `#F0F0F0`**.
- Text on light backgrounds: **Primus Black `#0A0A0A`**.
- Minimum body size: **16px**. Display sizes may reach 80–120px in hero contexts.

---

## 3. Image & Texture Treatment

*Derived from Brand.md and reference image analysis.*

### Core Principle

> "Working with photos, illustrations and textures is just as important as the color palette. All these components together create new meaning... the color palette is limited, and new elements must obey the main components."

### Photography Treatment

1. **Duochrome / Color Wash**: All photographic images must be treated with a two-tone color overlay:
   - Shadows mapped to **Primus Black** (`#0A0A0A`) or **Graphite** (`#1A1A1A`)
   - Highlights mapped to the **dominant accent** for that layout (typically Racing Orange or Ice Blue)
   - Implementation: desaturate the image, then apply a gradient map or CSS `mix-blend-mode: color` overlay
2. **No raw full-color photography** alongside the brand system. All photos defer to the palette.
3. **Contrast boost**: After duochrome treatment, lift contrast to enhance depth and separation.

### Illustration & CAD Line-Art Style

Derived from `car_design_and_cad.png`:
- Technical illustrations use **thin monochrome linework** (1–2px strokes) in **Ice Blue `#A8D8EA`** or **White** on dark fields
- CAD/isometric drawings sit on pure white or near-white backgrounds — they are *not* duochrome, they are preserved as precision technical artifacts
- Line-art illustrations use **no fill** — outlines only, conveying transparency and engineering precision
- Floating/rendered 3D product shots (like the physical device in the bottom-right panel) can appear in full color but should be placed against neutral backgrounds (white, light gray, or the brand's light neutral Mist)

### Graphic Shapes as Accents

Derived from `landingpage_hero.png` and Brand.md:
- **Circles** are the primary graphic device: large, semi-transparent filled circles in accent colors float in backgrounds as atmospheric depth elements
- Circle opacity range: **10%–30%** for background depth; **60%–100%** for sharp focal accents
- Circles can overlap text, photos, and other elements — they are a deliberate compositional layer, not avoided
- **Lines** (1–2px) in accent colors can be used as section dividers, underlines, or diagonal motion elements

### Texture & Surface

- **Surfaces are clean and flat** — no paper grain, noise, or organic textures in the core UI
- **Glassmorphism panels**: Cards and overlays may use `background: rgba(255,255,255,0.08)` with `backdrop-filter: blur(12px)` on dark backgrounds for a premium frosted-glass depth effect
- **Gradient overlays**: Subtle radial or linear gradients (e.g. accent color to transparent) are acceptable as atmospheric depth elements behind content
- **No skeuomorphism**: No shadows imitating physical materials. Shadows, if used, are flat and color-matched (e.g. `box-shadow: 0 4px 24px rgba(255,95,0,0.2)` for an orange-accented card)

---

## 4. Layout & Composition

*Derived from reference image analysis.*

### Grid

- **Max content width**: 1280px, centered
- **Column grid**: 12-column, 24px gutter (desktop), collapse to 4-column (mobile)
- **Generous padding**: Sections use 80–120px vertical padding. Never cramped.

### Spatial Logic

- **Asymmetry is preferred** over static centering — content blocks offset to one side create motion and energy
- **Large negative space** is intentional — the brand breathes; don't fill every pixel
- **Layering**: Elements (circles, images, text) overlap deliberately to create depth without 3D effects

### Hero Section Pattern (from `landingpage_hero.png`)

1. Background: atmospheric gradient or duochrome photo
2. Overline in caps (`OUR SOLUTIONS` / category label), accent color, tracked
3. Large bold display heading, left-aligned or centered
4. Short body descriptor under heading
5. CTA button — pill-shaped, accent color fill, white label, small `+` or arrow icon
6. Floating accent circles layered in background at varying opacities
7. Optional: large CAD/illustration element offset to the right or bottom-right

### Sponsors / Partner Strip (from `sponsors_running_through.png`)

- Single-row horizontal marquee strip on a **white or Mist background**
- Logos rendered in their original brand colors — this is the **only context** where external colors appear
- No frames, no borders around individual logos
- Even spacing, centered vertically, consistent height (approx 32–40px logo height)
- Subtle separator (light gray line or faint divider) above/below the strip

---

## 5. Motion & Interaction

- **Entrance animations**: Elements fade in + slide up (`translateY(24px) → 0`, 400ms ease-out)
- **Hover states**: Buttons scale slightly (`transform: scale(1.03)`), border/glow shifts to accent color
- **Accent circles**: Can pulse gently or drift slowly (`@keyframes float`) in hero backgrounds for depth
- **Marquee / ticker**: Sponsor strip loops infinitely with CSS `animation: marquee linear infinite`
- **Transitions**: All interactive transitions use `200–400ms` with `cubic-bezier(0.4, 0, 0.2, 1)`

---

## 6. Component Patterns

### Button

```css
/* Primary CTA */
.btn-primary {
  background: #F47920;         /* Primus Orange */
  color: #FFFFFF;
  border-radius: 999px;        /* pill shape */
  padding: 14px 28px;
  font: 600 15px/1 'Inter', sans-serif;
  letter-spacing: 0.02em;
  transition: transform 200ms ease, box-shadow 200ms ease;
}
.btn-primary:hover {
  transform: scale(1.03);
  box-shadow: 0 6px 24px rgba(244, 121, 32, 0.35); /* Primus Orange glow */
}
```

### Card / Panel

```css
.card {
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 32px;
}
/* On light backgrounds */
.card--light {
  background: #FFFFFF;
  border: 1px solid #E0DFDF;   /* Primus Grey */
  border-radius: 16px;
  padding: 32px;
}
```

### Overline Label

```css
.overline {
  font: 500 11px/1 'Inter', sans-serif;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #F47920;  /* Primus Orange — the only accent */
}
```

### Accent Circle

```css
.accent-circle {
  border-radius: 50%;
  background: #F47920;     /* Primus Orange — there is no other accent */
  opacity: 0.15;           /* 10–30% for background depth, up to 100% for sharp focal accents */
  position: absolute;
  pointer-events: none;
}
```

---

## 7. CSS / Duochrome Implementation

To apply the duochrome image treatment in CSS:

```css
.duochrome-img {
  filter: grayscale(100%) contrast(1.2);
}
.duochrome-wrap {
  position: relative;
  overflow: hidden;
}
.duochrome-wrap::after {
  content: '';
  position: absolute;
  inset: 0;
  /* Shadows → Primus Black, Highlights → Primus Orange */
  background: linear-gradient(135deg, #F47920 0%, #0D0D0D 100%);
  mix-blend-mode: color;
  opacity: 0.85;
}
```

There is only one duochrome combination: **Primus Orange + Primus Black**. Do not swap in other colors.

---

## 8. Do's and Don'ts

| ✅ Do | ❌ Don't |
|-------|---------|
| Use the limited palette; extend meaning through composition | Introduce new brand colors without system rationale |
| Apply duochrome treatment to all photography | Use raw full-color photography unmodified |
| Use circles and lines as the primary graphic accents | Use complex illustrations not rooted in the accent palette |
| Keep CAD/line-art technical and precise | Add fills, gradients, or decorations to technical linework |
| Keep layouts asymmetric and breathing | Fill every section edge-to-edge with content |
| Use a single dominant accent per composition | Mix multiple accent colors in one layout zone |
| Use overlines to establish hierarchy | Use decorative fonts outside the type scale |
