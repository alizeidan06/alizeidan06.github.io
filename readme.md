# sifr — Design System

> **sifr** /ˈsɪf-r/ — from the Arabic *ṣifr*, "zero" — the origin of both *cipher* and *zero*.
> A performance-marketing agency that takes ad accounts from zero to scale.

---

## 1. What sifr is

sifr is a direct-response marketing agency. The core promise, in the founders' own words:

> **We build Meta ad systems that convert harder and cost less — then we run the whole machine for you.**

What sifr actually sells:
- **High-converting Meta (Facebook/Instagram) ads** — the specialty. Creative + offer + funnel built for conversion rate, not vanity reach.
- **Lower cost per acquisition than the competition** — sifr's edge is efficiency: cheaper clicks, cheaper leads, cheaper customers, because the team is genuinely good at the media-buying craft.
- **More revenue, less spend** — they cut wasted ad/ops expense *while* growing top-line. The pitch is margin, not just growth.
- **Done-for-you systems + automation** — sifr manages the client's entire acquisition system end to end and automates whatever it can through SaaS and AI (CRM, follow-up, reporting, lead routing, ad ops).

Positioning in one line: **the agency that makes your ads cheaper and your revenue bigger — and then runs the system so you don't have to.**

Target reader: founders, e-commerce operators, and local/service businesses spending on Meta who are frustrated by burning budget for thin returns.

### Sources given
- **Logo**: 12 SVG variants supplied (`uploads/1A–4B`, `14`, `16`, `2A (2)`, `GHL 2`). All are the **same four-point sparkle mark** in different shades (ink, gray, paper). No wordmark was supplied. Canonical copies live in `assets/`.
- **Brand voice reference**: copy is to be written in the style of **Sabri Suby** (King Kong agency / *Sell Like Crazy*) — aggressive, specific, direct-response.
- **No codebase, Figma, or existing site** was provided. Type, color, and the full visual language below were **established for the brand** in this system, not extracted from a prior source. See CAVEATS in chat.

---

## 2. Content Fundamentals — how sifr writes

The voice is **Sabri Suby direct-response**: a confident operator talking straight to a skeptical, money-focused founder. It sells the *result*, names the *enemy* (wasted spend), and backs every claim with a *number*.

**Tone**
- Blunt, punchy, certain. Short declarative sentences. No hedging ("we think", "maybe", "could help").
- Confrontational with the *problem*, never with the *reader*. The enemy is their current agency / wasted budget, not them.
- Specific over clever. Numbers, timeframes, and mechanisms beat adjectives. "Cut CPA 38% in 21 days" > "dramatically improve performance".

**Person & address**
- **You** = the client. Lead with "you / your". sifr is **"we"**, used sparingly and only to assert capability.
- Speak to one person. Never "businesses" — "you".

**Casing & punctuation**
- Headlines: sentence case or ALL-CAPS for the loud display type. Avoid Title Case.
- Em-dashes and full stops for rhythm. Fragments are allowed for punch. "Less spend. More revenue. No excuses."
- Numerals always as digits (3x, 38%, $40k, 21 days) — never spelled out. Digits stop the eye.

**Structure (the DR pattern)**
1. **Big promise / pattern-interrupt headline** — the result they want, quantified.
2. **Agitate the leak** — name the wasted spend / the lazy agency.
3. **Mechanism** — *why* sifr is cheaper & converts better (the "unique mechanism").
4. **Proof** — numbers, before/after, client outcomes.
5. **Single, urgent CTA** — one action, low friction, slight scarcity.

**Vocabulary**
- Use: *convert, CPA, ROAS, scale, system, leak, margin, pipeline, offer, compound, dial in, dialed, lever.*
- Avoid: *synergy, solutions, leverage (as verb-noun fluff), holistic, journey, empower, cutting-edge, world-class.* Corporate filler kills DR.

**Emoji**: none. The brand is not playful in that register. Energy comes from type, contrast, and the signal lime — never emoji.

**Examples (write like this):**
- Eyebrow: `META ADS · DONE-FOR-YOU`
- Hero: **"Your ads are leaking money. We plug the leak — and double what's left."**
- Sub: "sifr builds Meta ad systems that convert harder and cost less, then runs the whole machine for you. Less spend. More revenue. No retainer babysitting."
- Stat callout: **"−38% CPA"** / "average drop in cost-per-acquisition in the first 30 days."
- CTA button: `Get my free growth plan` · `Book the teardown`
- Don'ts: ~~"We provide holistic marketing solutions to empower your brand's journey."~~

---

## 3. Visual Foundations

The look is **high-contrast, structural, and confident** — premium direct-response. Black ink on warm paper, one electric lime that means *go / growth / money*, loud condensed display type, hard edges. It should feel like a performance operator: no fluff, all signal.

**Color** (`tokens/colors.css`)
- **Ink** `#0B0B0C` and **paper** `#FAFAF7` (warm off-white) are the brand. ~95% of any surface is ink or paper.
- **Signal lime** `#C8F542` is the *only* accent. It is used surgically — one CTA, one underline, one stat, the sparkle. Never as a wallpaper or gradient. On lime fills, text is `--signal-ink` (`#1A2400`), never pure black.
- Warm-neutral ink scale for text/lines. Semantic support colors (positive/negative/warning) exist for UI kits only.
- Imagery vibe: high-contrast, slightly desaturated, **cool-to-neutral** with deep blacks. Think performance dashboards and studio-lit product, not warm lifestyle. B&W or duotone (ink + lime) treatments are on-brand.

**Type** (`tokens/typography.css`)
- **Anton** — display. ALL-CAPS, ultra-condensed, tight leading (`--lh-tight` 0.92). Hero headlines and giant stat numbers. This is the "loud" lever — use it big or not at all.
- **Archivo** — everything functional: H1–H4, UI, body. Geometric grotesque, weights 400–900. Headings lean 700–900.
- **Space Mono** — eyebrows, labels, data tags, metrics, code. ALWAYS uppercase + wide tracking (`--ls-eyebrow` 0.18em) for eyebrows.
- Body never below 16px; eyebrows 12px mono. Big jumps in scale create the DR rhythm — there is no timid middle.

**Spacing & layout** (`tokens/spacing.css`)
- 8px base. Generous section padding (`--section-y`), confident whitespace around loud headlines.
- Max container 1200px; narrow reading column 760px. Strong left-alignment; centered only for hero/CTA moments.

**Backgrounds**
- Flat ink or flat paper. No gradients as decoration. Optional **fine grid / hairline rules** and the occasional oversized sparkle watermark are the only "texture". Dark sections (`--surface-ink`) are used for proof/CTA bands to create rhythm — 1–2 ink bands per page, max.

**Borders, radii, shadows** (`tokens/effects.css`)
- Tight radii: `--radius-2` (8px) controls, `--radius-3` (14px) cards. The mark is sharp; UI echoes it.
- **Strong ink borders** (1.5–2px) do the structural work, not soft shadows.
- Signature elevation is the **hard offset block** `--shadow-block` (`5px 5px 0 ink`, no blur) on primary CTAs and callout cards — it reads as confident/printed, not webby. Soft shadows (`--shadow-card`) are reserved for floating UI (menus, toasts).
- Cards: paper fill, hairline or strong ink border, square-ish corners, optional offset block. Not soft, not glassy.

**Motion**
- Purposeful and quick. `--dur` 200ms, `--ease-out` for entrances. Buttons translate into their offset block on hover; nothing bounces gratuitously. Numbers may count up on first view. Respect `prefers-reduced-motion`.

**Hover / press states**
- Hover: accent brightens (`--accent-hover`), ink buttons lift 1–2px toward their offset block, links get a lime underline.
- Press: control shifts *into* the block (translate to 0 offset, shadow shrinks) — a physical "click". Accent darkens to `--accent-press`.

**Transparency & blur**: minimal. A subtle ink scrim behind sticky headers over imagery; otherwise surfaces are opaque. No frosted-glass aesthetic.

---

## 4. Iconography

- **No brand icon font was supplied.** sifr's only proprietary glyph is the **four-point sparkle mark** (`assets/logo-mark-*.svg`) — used as logo, bullet, and oversized watermark.
- For UI/system icons, sifr uses **[Lucide](https://lucide.dev)** — thin, consistent `1.75–2px` stroke, square line caps. Linked from CDN (`https://unpkg.com/lucide@latest`). Lucide's clean geometric stroke matches Archivo and the hard-edged system.
  - **Substitution flag**: Lucide is a chosen default, not extracted from a sifr source. Easy to swap if the brand later standardizes on another set.
- Icon usage rules: monochrome (inherit `currentColor`), ink or paper; the **sparkle mark is the only thing that may appear in signal lime**. No multicolor or filled "sticker" icons. No emoji anywhere.
- Bullets and list markers use the sparkle mark, not unicode dots.

---

## 5. Index / Manifest

**Root**
- `styles.css` — global entry (@import list). Consumers link this.
- `readme.md` — this guide.
- `SKILL.md` — Agent-Skill manifest.

**Tokens** (`tokens/`) — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`.

**Assets** (`assets/`) — `logo-mark-ink.svg`, `logo-mark-paper.svg`, `logo-mark-gray.svg` (the four-point sparkle).

**Foundation cards** (`guidelines/`) — Colors, Type, Spacing, Brand specimen cards for the Design System tab.

**Components** (`components/core/`) — Button, Badge, Tag, Eyebrow, Stat, Card, Input. React primitives + `.d.ts` + `.prompt.md` + card.

**UI kits** (`ui_kits/`) — `website/` : sifr marketing site recreation (hero, services, proof, CTA).

> Namespace for cards/kits: `window.SifrDesignSystem_ae19d6`.
> Note: webfonts load via Google Fonts `@import` in `tokens/fonts.css` (no local binaries), so the compiler reports 0 `@font-face` in-closure — fonts still load for consumers.
