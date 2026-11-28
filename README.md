# CSS Glassmorphism Generator 🔮

Live Demo: [css-glassmorphism-generator.vercel.app](https://css-glassmorphism-generator.vercel.app/)

A modern, highly visual CSS and Tailwind CSS glassmorphic style engine built using **Angular v19+** and **Tailwind CSS v4**.

## Features

- **Real-Time Visual Playground:** Instantly preview adjustments on multiple dynamic background designs (Neon glow, Warm Sunset, Checkered Grid, and Abstract Art).
- **Zoneless Signal State:** Engineered on modern Angular Signals for high-performance reactive changes.
- **Double-Click to Edit:** Fine-tune properties on desktop by double-clicking numeric percentages to type raw values.
- **Instant Clipboard Export:** Toggle and copy production-ready CSS rules or inline Tailwind configurations.
- **Fully Responsive:** Optimized layouts across standard desktop displays, tablet structures, and compact mobile screen sizes.

## Tech Stack

- **Framework:** Angular (Zoneless, Standalone Architecture)
- **Styling:** Tailwind CSS v4 + PostCSS
- **Deployment:** Vercel / Netlify Optimized

## Folder Architecture

```text
├── .postcssrc.json          # Tailwind v4 PostCSS Config
├── vercel.json              # Vercel Deployment Redirects
├── src/
│   ├── main.ts              # App bootstrap
│   ├── styles.css           # Global CSS + Tailwind imports
│   └── app/
│       ├── app.config.ts    # Application Providers
│       ├── app.component.ts # Shell Layout
│       ├── core/            # Services & Domain Models
│       └── features/        # Interactive Studio components
```

## Local Development Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mmy-lana/css-glassmorphism-generator.git
   cd css-glassmorphism-generator
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the local development server:**
   ```bash
   npm start
   ```
   Open `http://localhost:4200` to view the generator.

4. **Build for production:**
   ```bash
   npm run build
   ```

## Testing

The project ships a Vitest unit suite (Vitest 4 + jsdom via the Angular `@angular/build:unit-test` builder). Run it once with:

```bash
npm test -- --watch=false
```

**Suite status:** 3 spec files, 7 tests — all passing (green).

| Spec | Coverage |
|---|---|
| `src/app/app.spec.ts` | App shell creation; routed page renders the studio heading through the router outlet |
| `src/app/core/services/generator.service.spec.ts` | Tailwind export formatter (BUG-001): no whitespace in arbitrary values; compact `rgba()` classes a paste can compile |
| `src/app/features/generator/components/control-panel/control-panel.component.spec.ts` | Numeric edit clamping (UI-002): 100 px clamps to 80, negative clamps to 0, in-bounds values unchanged |

## Accessibility — Demo Text Contrast

The demo-card text was measured (WCAG 2.1 contrast, rendered-pixel sweep) over all four preview canvases at default glass settings (25 % white). Body/label text runs at ≥ 4.5:1 on Warm Sunset, Vibrant Neon, and Minimal Grid (median 6.0–8.0:1; ≥ 90 % of glyph pixels pass). Documented exceptions:

- **Worst-case glow dips (Warm Sunset, Vibrant Neon):** the body paragraph's pixels that sit directly over the saturated decorative glow blobs reach 3.8–4.3:1 (medians still 6.7–6.9:1). Removing the dip would require dimming the demo art or darkening the glass, which would misrepresent the user-configurable style being demonstrated.
- **Vaporwave canvas (all text, ~1.5–2.0:1):** the bright abstract art (median luminance ≈ 0.47) under 25 % white glass leaves no achievable ≥ 4.5:1 for light text at these glass defaults — this is inherent to glassmorphism over vivid backdrops. Users can raise `bgOpacity` or choose a dark glass color in the studio for text-heavy designs over bright art.
