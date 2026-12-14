# Edge Market: design spec (Markets Landing)

Source: Figma file **Edge Market Dev**, frame **Markets Landing**. The shared link points at node `1:1004` (the 1600×442 market-cards block).

The Figma MCP connector couldn't access the file, so these values were read from the anonymous view-only page in a browser:

- **Fonts:** taken from the font files Figma downloaded.
- **Sizes:** measured from 200% and 400% canvas renders, then fitted against real font metrics.
- **Colors:** sampled from those renders.

Treat sizes as ±0.5px. Colors are within a few RGB steps; glows blend into the background, so the glow hues are approximate. Nothing here came from Figma's Inspect panel.

## Frame

| | |
|---|---|
| Frame size | **1728 × ~954** (Figma's MacBook Pro 16″ width) |
| Content block `1:1004` | 1600 wide, centred (64px side margins) |
| Other frames on the page (not measured) | Market page · Connect to Edge Market · Market page + Chart · Validation Landing |

## Fonts

| Family | Evidence | Used for |
|---|---|---|
| **Inter** | Built into Figma, so no download appears. Confirmed at 400% by flat-topped `t`, square-ish i-dots and x-height/cap ratio 0.74 (Inter 0.75). | Page title, subtitle, nav, filter bar, category labels |
| **Mulish** | Downloaded by Figma (`Mulish_wght`). Confirmed at 400% by round i-dots, angled `t` and x/cap 0.717 (Mulish 0.71). | Everything inside market cards |
| Montserrat Italic | Downloaded by Figma (`Montserrat-Italic_wght`), but no text on Markets Landing uses it | Probably another screen on the page |

Both Inter and Mulish are on Google Fonts (`next/font/google`).

## Type scale

| Element | Family | Size (px) | Weight | Notes |
|---|---|---|---|---|
| Page title "Markets" | Inter | **59** (58.8 measured; 60 is likely the intended value) | Bold 700, *italic* | cap height 42.9 |
| Subtitle "Explore prediction markets…" | Inter | **22** | Regular 400 | cap 16.0, x-height 11.8 |
| Nav links (Validation, Social Signals…) | Inter | **20** | Medium 500 ✔ | cap 14.7 |
| Nav active pill "Markets" | Inter | **20** | Medium–SemiBold | |
| "SIGNAL" | Inter | **20** | Bold, tight tracking (≈ −1px) | yellow |
| "3910" / "Connect" | Inter | **20** | Medium | |
| Category tile labels (Crypto, Sports…) | Inter | **26** | ExtraBold 800 | white, drop shadow |
| Filter: "Categories" | Inter | **20** | Medium 500 ✔ | |
| Filter: "Create Market" | Inter | **20** | Bold 700 ✔ | |
| Filter: "Active Markets" / "39,800" | Inter | **20** | Regular / Bold | |
| Filter: "Ending Soon" | Inter | **20** | Medium | |
| Filter: search placeholder | Inter | ~20 | Regular | not measured precisely |
| Card question "Egypt vs Malawi who will win?" | Mulish | **21** | Medium 500 ✔ | cap 14.7 |
| Card option buttons (Egypt / Draw / Malawi) | Mulish | **21** | Bold 700 ✔ | |
| Card meta "5 Participants · Market Ends:" | Mulish | **19** (18.5–19) | Medium 500 ✔ | |
| Card meta "13 Nov" | Mulish | **19** | Bold 700 | orange accent |
| "Predict Now" button | Mulish | **25–26** | ExtraBold 800 ✔ | dark text on yellow |

✔ = weight confirmed by side-by-side render comparison at 200%. Unmarked weights are visual estimates.

## Colors

### Surfaces
| Token | Hex | Where |
|---|---|---|
| `bg-page` | `#04121B` | page background |
| `bg-nav` | `#06131C` | top nav bar |
| `bg-surface` | `#0D1B28` | filter bar panel |
| `bg-card` | `#0B1723` | market card body |
| `bg-control` | `#132539` | blue-outlined pills (Categories etc.) |

### Text
| Token | Hex | Where |
|---|---|---|
| `text-primary` | `#FFFFFF` | title, labels |
| `text-body` | `#F2FAFF` | card question, subtitle |
| `text-muted` | `#EEFAFF` | card meta line |
| `divider` | `#B3BBC4` | the `|` separator in card meta |
| `text-on-accent` | `#0D0800` | "Predict Now" |

### Accents (neon outlines: light stroke core plus a coloured glow)
| Token | Stroke core | Glow hue | Fill tint | Where |
|---|---|---|---|---|
| Orange | `#FFB869` | ≈ `#F08A1E` | `#271A13` / `#45250E` | active nav pill, Connect, Create Market, option 1 (home team) |
| Blue | `#8BC3FC` | ≈ `#2563EB` | `#11263E` | cards, Categories/Active Markets/Ending Soon pills, option "Draw", arrows |
| Purple | `#EBCAFF` (option) / `#9E43FF` (tile) | ≈ `#7C3AED` | `#29183D` | option 2 (away team), Entertainment tile |
| Neutral outline | `#909EAB` | none | none | nav link group pill, theme toggle |

### Highlight colors
| Token | Hex | Where |
|---|---|---|
| `yellow` | `#FEE334` | SIGNAL text and dot, chevrons, + icon, nav bars icon |
| `orange-text` | `#F8AE29` | "13 Nov" |
| `sun` | `#FF9203` | active theme-toggle knob |
| `cta-gradient` | `#FECC45` → `#FEAB05` → `#FCC423` (top → mid → bottom) | "Predict Now" button |

## Key component sizes (design px, measured)

| Component | Size |
|---|---|
| Nav bar | 84 tall |
| Logo | 42 × 42 |
| Nav pills (Markets, Connect) | 45 tall, fully rounded; Markets pill 147 wide, SIGNAL 207 × 42, Connect 154 |
| Category tile | 270 × 122 |
| Category arrow button | 46 circle |
| Filter pills | 45–47 tall; Categories 196, Create Market 257, Active Markets 260, Ending Soon 188 wide |
| Market card | 468 × 404, 16 inner padding |
| Option button | 136 × 50, 14 gap |
| "Predict Now" button | 406 × 49, fully rounded |

## Assets (`public/images/`)

All files were downloaded from the file's own image store on blobs.figma.com and checked against the Figma render.

| File | Size (px) | Source | Checked |
|---|---|---|---|
| `logo.png` | 88 × 74 | cropped from asset sheet `38d17bd2…` | ✅ matches |
| `hero-earth.jpg` | 1792 × 768 | original `47a5ec3a…` | ✅ template match 20.4 vs 49.3 control; Figma shows it scaled to ~2060 wide, top-right, so only the upper limb is visible |
| `categories/crypto.png` | 896 × 384 | original `87482f96…` (3584 × 1536), downscaled | ✅ matches. **No baked border**: the orange stroke and glow are a Figma effect |
| `categories/sports.png` | 245 × 109 | asset sheet crop | ✅ matches (border and glow baked in) |
| `categories/politics.png` | 239 × 109 | asset sheet crop | ✅ matches (border and glow baked in) |
| `categories/ai-tech.png` | 238 × 109 | asset sheet crop | ✅ matches (border and glow baked in) |
| `categories/entertainment.png` | 256 × 109 | asset sheet crop | ✅ matches (border and glow baked in) |
| `markets/egypt-malawi.png` | 462 × 186 | asset sheet crop | ⚠️ see below |
| `markets/scotland-north-macedonia.png` | 462 × 186 | asset sheet crop | ⚠️ see below |
| `markets/serbia-germany.png` | 462 × 186 | asset sheet crop | ⚠️ see below |

Caveats:

- **Banner badges.** In Figma, "ACTIVE" and "Live on BNB CHAIN" are live layers drawn over the banner. The PNGs carry older baked-in copies of those badges, with a different BNB icon. Draw the live badges in the same top-left and top-right spots to cover them. The match title, league and date ("AFCON · NOVEMBER 13") are baked into the image in Figma too.
- **Resolution.** The asset sheet is 1600 wide, so the tile, banner and logo crops are about 0.93× their 1728-frame display size. They will look soft on 2× screens. Ask the designer for 2× exports of those layers if that matters.
- **Unused downloads.** Not copied into the project, but available on request:
  - Team-photo images `f3860ba3…`, `49ca9c90…`, `853af44a…` (1792 × 768), used by the Market page frames
  - Soccer-ball image `3e5d5462…`
  - A second, almost identical asset sheet `3f55ebba…`
