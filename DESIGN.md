---
name: Lu Immich
description: Philosophy and design portfolio — a monochrome editorial system with tactile paper objects
colors:
  paper: "#ffffff"
  ink: "#000000"
  folder-black: "#181818"
  hairline: "rgba(0, 0, 0, 0.05)"
  spine-powder: "#C4D0FF"
  spine-peach: "#FFCE99"
  spine-sage: "#AED09B"
  spine-lilac: "#d7b8ff"
  heart-red: "#F30000"
typography:
  display:
    fontFamily: "Jost Variable, Futura, sans-serif"
    fontSize: "clamp(3rem, 6vw, 4.5rem)"
    fontWeight: 500
    lineHeight: 1.2
  headline:
    fontFamily: "Jost Variable, Futura, sans-serif"
    fontSize: "clamp(2rem, 4vw, 2.25rem)"
    fontWeight: 500
    lineHeight: 1.2
  title:
    fontFamily: "Jost Variable, Futura, sans-serif"
    fontSize: "8vw"
    fontWeight: 500
    lineHeight: 1
  body:
    fontFamily: "Jost Variable, Futura, sans-serif"
    fontSize: "clamp(1rem, 2vw, 1.125rem)"
    fontWeight: 300
    lineHeight: 1.4
    fontFeature: "ss01"
  label:
    fontFamily: "Jost Variable, Futura, sans-serif"
    fontSize: "clamp(0.8rem, 1.5vw, 1rem)"
    fontWeight: 400
    letterSpacing: "0.5px"
rounded:
  none: "0"
  pill: "20px"
  circle: "50%"
components:
  nav:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "3svh 10vw 2svh 10vw"
  nav-scrolled:
    backgroundColor: "rgba(255, 255, 255, 0.7)"
  index-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  accordion-header:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "1.5rem 0"
  book-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.5rem 1.5rem"
  close-folder-button:
    backgroundColor: "rgba(255, 255, 255, 0.7)"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "1rem 1.5rem"
  archive-tab:
    backgroundColor: "{colors.folder-black}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    height: "2.8rem"
    width: "35%"
  project-header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "2.5vw"
---

# Design System: Lu Immich

## Overview

**Creative North Star: "The Annotated Reading Room"**

Treat publications as books and the design archive as a folder drawer. Keep the surrounding page quiet so visitors can read and compare work in either language.

Use the YAML above for tokens. CSS paths below are relative to `src/assets/css/`; shared styles live in `style.css`.

**Key Characteristics:**
- Black ink on white paper, light Jost type and fine rules.
- Brackets, small caps and strike-through mark interactions.
- Color and depth distinguish books, folders and photographs.

## Colors

**The One Ink Rule.** Use ink for text and lines on paper. Adjust opacity for metadata (0.7), chart tracks (0.3), dividers (0.2) and hairlines (0.05).

**The Shelf Exception Rule.** Reserve spine colors for publications, folder-black for archive tabs and heart-red for footer contact and menu title hover. Keep project photography in color.

## Typography

**The Light Voice Rule.** Set Jost Variable with `ss01`: 300 for prose, 400 for emphasis, 500 maximum for headings. Use italics for contrast.

**The Inline Title Rule.** Keep philosophy intro headings inline at body size and weight 300.

- `--fs-0` through `--fs-3`: label, body, headline, display. All four scale up at 2000px.
- Utility labels: small caps, 1px tracking. CV labels: uppercase, 0.5px.
- Maximum measures: home description 40ch, book excerpt 45ch, running text 70ch.
- Asterismo alone uses monospace timer digits and DotoRounded in PDFs.

## Layout

Center 12 columns in 80vw with 2vw gaps and 10vw side margins. Reserve 10svh for navigation and 15svh between sections.

**The Visible-Viewport Rule.** Use `svh` for vertical spacing.

At ≤1024px, stack home cards, simplify project headers and reflow the CV. Check the bookshelf and archive exceptions below.

## Elevation & Depth

**The Flat Page Rule.** Separate surfaces with whitespace and 1px ink borders. Reserve perspective for the drawer and tilt the last book −8°.

- Scrolled desktop nav and archive close control: 70% paper, 12px blur, hairline edge.
- Shadows: archive close control `0 10px 30px rgba(0,0,0,.05)`; constellation canvas `5px 5px 0 black`.

## Motion

First session entry: name for 1.45s, cover opens over 900ms. Later entries use a 420ms fade or native transition. Wait for fonts, visible portrait and positioning, with a 4s fallback. Direct book links skip the portrait wait. See `src/_includes/base.njk` and `src/assets/js/animations.js`.

**The Reduced-Motion Rule.** Skip the intro, show content in place, scroll instantly and disable parallax and scroll fades under `prefers-reduced-motion: reduce`.

## Shapes

**The Square Page Rule.** Use square corners except for timer controls (20px) and status dots (50%). Keep archive tabs clipped and the sheet’s top border 3px.

## Components

| Component | Behavior to preserve |
| --- | --- |
| Links | On fine-pointer hover, strike text or scale linked images to 1.03. |
| Navigation | Fixed; stays visible near the top and on focus. Hide on downward scroll, restore on upward scroll. Solid scrolled background at ≤1024px. |
| Menu | Full-screen dialog at all widths. Lock background scrolling, keep bracket markers and the title’s heart reveal. |
| Footer | Contact link and four CC icons. Hide duplicate contact via `.is-duplicate` unless focused. |
| Home | Fit index rows to available height. Reveal previews on hover. Use 9:5 frames for the two project cards. |
| Accordion | Philosophy and CV: rotate `+` by 45° and expand from `0fr` to `1fr`. Without `.interactive`, show content and hide the icon. |
| Bookshelf (`philosophy.css`) | Data sets spine color and height. Keep the leaning end book distinct. Stack rows (12svh closed, 65svh open) at ≤1024px, on coarse pointers ≤1368px, or at aspect ratio ≤4:3. |
| Book button | 1px ink outline, 15% ink hover fill. |
| Drawer (`archive.css`) | Read tab offsets from `archive.json`. Lift tabs together with labels; float close at bottom right. Columns: 1 at ≤600px, 2 through 1024px, 4 by default, 5 from 2500px. |
| Project header | Title 8vw, right-aligned metadata, divided description. At ≤1024px use 15vw title and omit frame and description. |
| CV (`about.css`) | Preserve responsive contact order. Charts use a 3px track and animated ink fill. |

## Do's and Don'ts

### Do:

- **Do** keep `:focus-visible` outlines 2px wide with 3px offset (4px for archive tabs).
- **Do** check PT and EN with keyboard, touch and reduced motion.

### Don't:

- **Don't** add gradients, accent buttons, decorative fonts or icon libraries.
- **Don't** reuse hidden menu title styling for essential text.
- **Don't** apply Asterismo’s dark modal styles to the portfolio.
