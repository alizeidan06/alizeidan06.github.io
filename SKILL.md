---
name: sifr-design
description: Use this skill to generate well-branded interfaces and assets for sifr, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick map
- `readme.md` — full brand guide: who sifr is, the direct-response voice (write like Sabri Suby), and complete visual foundations.
- `styles.css` — single entry point; `@import` it to get every token + font.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `effects.css`, `fonts.css`.
- `assets/` — the four-point sparkle logo mark (ink / paper / gray SVG).
- `components/` — React primitives: `actions/Button`, `identity/Eyebrow` + `Badge`, `surfaces/Card` + `Stat`, `forms/Input`. Each has a `.prompt.md` with usage.
- `guidelines/` — foundation specimen cards (colors, type, spacing, brand voice).
- `ui_kits/website/` — full marketing-homepage recreation; open `index.html`.

## Non-negotiables
- **Color**: ink `#0B0B0C` on warm paper `#FAFAF7`. Signal lime `#C8F542` is the ONLY accent — use it surgically (one CTA, one stat, the sparkle). Never gradients, never lime wallpaper.
- **Type**: Anton (ALL-CAPS condensed) for hero headlines & big stats; Archivo for everything functional; Space Mono (uppercase, tracked) for eyebrows/labels/data. Body never below 16px.
- **Voice**: blunt direct response. You = client, we = sifr. Lead with the result, name the wasted-spend enemy, back every claim with a number. No emoji, no corporate filler.
- **Surfaces**: flat, hard-edged. Small radii, strong 1.5–2px ink borders. The signature elevation is the hard offset block (`5px 5px 0 ink`), not soft glows.
- **Iconography**: the sparkle mark is the only proprietary glyph (and the only thing allowed in lime). Use Lucide (CDN) for UI icons; monochrome, inherit currentColor.
