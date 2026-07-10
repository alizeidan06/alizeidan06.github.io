# sifr — Website UI kit

High-fidelity interactive prototype for the current **sifr marketing homepage**. The active page is the simplified v2 homepage loaded from `site-v2.jsx` through Babel Standalone.

Ali rejected the previous version as too complicated, too wordy, and not premium enough. The current direction is intentionally sparse: King Kong-style direct-response confidence, Resend-style black-space restraint, and one relevant integrated 4D scroll object instead of many disconnected card effects.

## Files
- `index.html` — page shell, CSS overrides, script loading, and runtime mount.
- `site-v2.jsx` — active simplified homepage: hero, leak/system/proof/fit/guarantee/CTA, mobile sticky CTA, and integrated scroll-depth pipeline object.
- `site-core.jsx`, `site-mid.jsx`, `site-end.jsx` — previous split-section implementation retained for history/reference only. Do **not** re-load these unless Ali explicitly asks to roll back.

## Current homepage flow
1. **Header** — dark sticky nav, minimal links, one booking CTA.
2. **Hero** — one aggressive headline, one short paragraph, real proof panel, and clear CTA path.
3. **Leaks** — three leak points only.
4. **Zero-Leak Pipeline** — Attract → Respond → Book → Prove.
5. **Proof** — approved numbers and ReadyMotors attribution.
6. **Fit** — who should/should not book.
7. **Guarantee** — 90-day ROI promise.
8. **Final CTA** — short fit-check form that opens the real booking widget.
9. **Footer** — email, client login, mobile sticky CTA.

## Approved public claims only
- `$13.7M` client revenue from `$300K` ad spend across sifr's high-ticket clients over 24 months.
- `$120K` ad spend → `$1,274,000` revenue in one year for Moe El-Serji / ReadyMotors.
- `12.5×` ROAS with `87%` lower lead spend vs the client's prior company.
- `27` long-term clients across `13` niches.
- Approved testimonial clients: Moe El-Serji / ReadyMotors, Charlie / CK Heating & Cooling, Deflare / Deflare Studios, Abbas / Abbas Mortgages, Nick / Rev Motors.

Do **not** add pricing, placeholder metrics, fake logos, fake star ratings, off-list clients, dated scarcity, or unapproved dollar figures.

## Interactions
- Header/nav/buttons smooth-scroll to sections with sticky-header offset.
- Desktop has one fixed 4D scroll object on the outer rail. It changes phase as the visitor moves through the page: `LEAK → SEAL → PROVE → BOOK`. It should feel like the pipeline being sealed, not a random decoration.
- Final CTA submits the short fit-check and opens `https://links.sifr.marketing/widget/booking/mmL0JDCItpZhvupyPVj6` in a popup, with a visible fallback link.
- Mobile sticky CTA is always visible at frame 0 and points to the final CTA.
