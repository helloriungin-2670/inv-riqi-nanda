# Wedding Hills · art & motion

Reference: local `03-fresco`, supplied by the user. Retain Antic Didone, Reenie Beanie and Adobe script fonts, impasto paint, centered hierarchy, spacing, shaped painted frames and section sequence.

Palette: warm ivory paper, dusty pink / mauve typography and frames, fresh green botanicals, powder blue sky. Painted olive frame pieces are tinted at render time to preserve their texture and geometry.

Eight new illustrations were generated with the built-in ImageGen tool on 9 November 2026. Optimized WebP copies live in `public/assets/`; none depend on the generation cache. Original reference assets and runtime come from the supplied Fresco project. Fonts use the original webfont services. Full generation prompts are in `ASSET-PROMPTS.json`.

| Asset | Role | Reference / origin |
| --- | --- | --- |
| lembang-hero.webp | Ivory text field, sky, tea hills, hydrangeas | ImageGen edit of fresco-hero-original.jpg |
| lembang-envelope.webp | Pink linen bow, folded paper, Lembang panorama | ImageGen edit of envelope-poster-dG0TpNIf.jpg |
| hydrangea-spray.webp | Independent transparent foreground branch | ImageGen original |
| boda-indonesia.webp | Eight guests in batik, kebaya and hijab | ImageGen edit of boda-floral-arco.png |
| lembang-garden.webp | Pine and hydrangea fountain vignette | ImageGen edit of fuente-jardin-mediterraneo.png |
| lembang-arch.webp | Flower-covered pillars and Lembang vista | ImageGen edit of arco-mediterraneo.png |
| lembang-villa.webp | Sundanese garden resort vignette | ImageGen edit of villa-mediterranea.png |
| pengantin-sunda.webp | Indonesian wedding couple | ImageGen edit of baile-nupcial.png |

## Motion manifest

| Object | Depth / anchor | Entrance | Idle | Scroll / mobile |
| --- | --- | --- | --- | --- |
| Envelope top | Overlay, top hinge | Visible on load | Still | Folds up after activation |
| Envelope left / right | Overlay, outer vertical hinges | Visible on load | Still | Separate rotation and outward movement before fade |
| Landscape | Hero background | Revealed behind paper | Still | Responsive cover framing |
| Upper hydrangea | Foreground, upper left stem | With landscape | Independent 10s sway | Smaller edge anchoring |
| Lower hydrangea | Foreground, lower left | With landscape | Reverse phase, -4s delay | Avoids center copy |
| Two cloud layers | Background, upper right | With landscape | Independent 30s / 39s drift | Reduced mobile sizes |
| Hero typography | Stable central paper | 1.8s opacity / 16px reveal | Still | Responsive type and placement |
| Hero petals | Foreground | Staggered negative delays | Independent 17–25s falls | Small particles, stable hit targets |
| Countdown | Original frame | Original viewport reveal | Live second ticks | Original layout |
| Story cloud | Behind story | Original opacity reveal | Original 24s trajectory | Original responsive composition |
| Text / ornaments | Original layers | Original section reveals | Original petals / leaf breathing | Original breakpoints |
| Indonesian guests | Dress code center | Original section reveal | Gentle 9s sway | Original full-width mobile illustration |
| Gift frame / details | Original section | Original animated WebP / expand transition | Original | Original interaction |
| Music | Fixed button | Starts on opening action | Original track | Accessible toggle |

Reduced motion disables decorative CSS animation and paper transforms; hero text appears without movement. Essential content does not depend on a video ending. Opening is keyboard operable, offers a direct open action, makes background content inert until finished, and moves focus to the invitation.
