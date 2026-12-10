# Relay mark

Relay's **handoff mark** is an R built from one 8-unit stroke on a 64-unit
tile with a 4-unit grid. The ivory stem and bowl are the task. The lilac leg
is the model's move, and it starts exactly where the bowl ends: the color change
at that join is the handoff. Ivory (`#fff7eb`) and lilac (`#c7a6e8`) sit on a
deep plum (`#35263f`) tile with a 16-unit radius. The bowl is a 12-unit arc
around a 4-unit counter, and the leg's perpendicular weight matches the stem.
Flat shapes stay legible at 16px in light and dark browser chrome. This
original vector replaced the two-ribbon mark on 2026-12-10.

- Editable master: [`relay-mark.svg`](../src/assets/relay-mark.svg), 64×64.
- Browser fallback: [`relay-favicon.ico`](../src/assets/relay-favicon.ico), 16×16 and 32×32.
- Touch/bookmark icon: [`relay-touch.png`](../src/assets/relay-touch.png), 180×180.
- Root `/favicon.ico`: [`public/favicon.ico`](../public/favicon.ico), 16×16, 32×32 and 48×48, for
  crawlers and clients that request it directly. Google needs a square multiple of 48px.
- Logo PNG: [`public/relay-logo.png`](../public/relay-logo.png), 512×512, the stable logo URL in
  the home page's schema.org data.
- Live and Lab wordmarks use the same SVG at 30px and 28px. The adjacent text names
  the link; the image has empty alt text to avoid repeating “Relay.”
- All five HTML entries declare the same icons. Vite emits same-origin hashed
  URLs instead of inlining them; local servers return the correct image types.

Raster exports are checked in, so a normal build needs no graphics dependency.
After editing the master, run `node scripts/brand-assets.mjs` with `sharp` available,
or pass the absolute path to an existing `sharp/package.json`. The current exports
use sharp 0.35.4. This generator emits both favicons, the touch icon and the logo PNG
without changing the SVG. No external asset download or paid generation is needed.

The presentation embeds the same master, and the README header carries the same
handoff mark. Katagami Sans sets the interface, Camber sets the slides, and Slack retains Lato.
The fictional workspace portraits have [separate provenance](portraits.md).

Browser checks verify decoded header images, matching favicon/logo URLs, MIME
types, ICO dimensions, the touch icon size and the replay entry. The normal mobile
layout checks still apply.

## Northstar workspace

Northstar is the fictional team inside Slack, not the Relay operator brand.
Its [editable compass-star master](../src/assets/northstar-mark.svg) uses an
eight-point plum rose (`#42234d`), a gold north facet (`#bb8439`) and an ivory
tile (`#f7f1e4`). The diamond counter keeps the center open at small sizes.
This original vector replaces the N/Unicode-star badge without a font dependency.

The workspace rail, loading/error screen and small sidebar signature use the
same bundled, content-hashed SVG. The home button keeps its accessible name and
navigation behavior; decorative images have empty alt text. Practice and current-
renderer replay share it. Relay's favicon stays Relay's own handoff mark.
Historical captured model screenshots are not rewritten to show the new identity.
