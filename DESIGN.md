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

The site is a quiet room where a philosophical body of work and a design practice are laid out on the same desk. The ground is paper white; everything written or drawn sits in one ink black. There is no interface color, no card shadow, no decorative serif: hierarchy comes from the size and weight of a single typeface, from an opacity ladder of that ink, and from hairlines that behave like printed rules.

What makes the room feel lived-in is the small set of objects allowed to be physical. The design archive is a folder drawer seen in perspective, with dark tabs and a white front you could pull. Publications stand as a shelf of pastel book spines whose widths, heights, and colors come from the works themselves; the last book leans. Photographs sit inside the page like plates, a little larger than their frame and settling only on hover. Color and depth live there, never in the chrome around them.

The system is also annotative. Home entries carry a bracket, labels are set in small caps, and hover strikes a line through the word — a proofreader's mark rather than a button state. Motion is quiet and editorial: content rises into place, images settle, accordions unfold like paper. The page never announces itself with a new palette or a rounded widget. Two contained tool worlds sit outside this shell and do not leak back in: the Simple Scale PWA (black ground, Departure Mono, lowercase) and the Asterismo timer overlay (black modal, monospace numerals, white controls).

**Key Characteristics:**
- One ink (#000000) on one paper (#ffffff); hierarchy through opacity, not hue.
- Jost Variable throughout: body at 300, headings at 500, never heavier.
- Hairline geometry: 1px rules, square corners, 12-column grids on an 80vw field.
- Tactile exceptions: a 3D folder drawer, pastel book spines, one hard offset shadow.
- Line-through on hover as the signature interactive gesture.
- Bilingual PT/EN parity with identical layout; content does the work, chrome stays quiet.

## Colors

A two-value palette — paper and ink — interrupted only by the colors of physical objects: book spines and photographs.

### Primary

- **Ink Black** (#000000): all text, borders, rules, chart fills, icon strokes. The single source of contrast on the site.

### Secondary

- **Folder Black** (#181818): the design archive drawer tabs, functioning as the one near-black surface. It reads as dark card stock against paper.

### Tertiary

- **Spine Powder Blue** (#C4D0FF), **Spine Peach** (#FFCE99), **Spine Sage** (#AED09B), **Spine Lilac** (#d7b8ff): book spines only, pulled from each publication's data. They identify individual works; they are not available to UI chrome.
- **Heart Red** (#F30000): the footer link's hover only — the single hue allowed in chrome.

### Neutral

- **Paper White** (#ffffff): page ground, mobile menu overlay, archive folder front. The scrolled nav and floating close button use it at 70% opacity with a 12px backdrop blur.
- **Hairline** (rgba(0, 0, 0, 0.05)): the nav's bottom rule and the close button's edge — present enough to separate glass from paper, invisible as a line.

### Named Rules

**The One Ink Rule.** Text and rules always share the same ink. Secondary information is expressed by opacity, not by a new gray: metadata at 0.7, image borders at 0.4 on narrow screens, CV row rules at 0.322, chart tracks at 0.3, dividers at 0.2, hairlines at 0.05. Never introduce a second neutral hue.

**The Shelf Exception Rule.** Hue belongs only to objects that are physical in this fiction — book spines and project photography. The single chrome exception is the footer link's heart-red hover. Everything else in chrome is black or white.

## Typography

**Display / Body / Label Fonts:** Jost Variable (weights 100–900, with Futura and sans-serif fallbacks). It is geometric, low-contrast, and slightly narrow; set light, it reads like a printed program rather than a product interface. Stylistic set `ss01` is on globally. Departure Mono belongs only to the Simple Scale app; DotoRounded appears only in generated Asterismo PDFs.

### Hierarchy

- **Display** (500, clamp(3rem, 6vw, 4.5rem), line-height 1.2): the single page h1.
- **Headline** (500, clamp(2rem, 4vw, 2.25rem), line-height 1.2): h2/h3; the accordion's `+` icon reuses this size at weight 300.
- **Title** (500, 8vw, line-height 1): project-page title set across two columns; 15vw below 1024px, where it becomes the largest thing on the page.
- **Body** (300, clamp(1rem, 2vw, 1.125rem), line-height 1.4): running text, capped at 40ch for the home funnel description, 45ch for book excerpts, and 70ch for accordion copy. The philosophy intro tightens to 1.2.
- **Label** (400–500, clamp(0.8rem, 1.5vw, 1rem)): all-small-caps with 1px tracking for page labels and nav utility; uppercase with 0.5px tracking for CV chart labels and 1px for the archive close button.

On screens 2000px and wider every step gains a higher floor and ceiling (display to clamp(4.5rem, 4vw, 6.5rem), body to clamp(1.125rem, 1.2vw, 1.8rem)) so the page does not shrink into the monitor.

### Named Rules

**The Light Voice Rule.** Weight tops out at 500. Emphasis is italics, 400, or opacity — never bold, never a second family.

**The Inline Title Rule.** Inside prose, headings do not break the paragraph: in the philosophy introduction, h1 and h2 render inline at body size and weight 300. A thought keeps its sentence.

## Layout

The page is a 12-column grid on an 80vw centered field with 2vw gutters. Navigation and footer use 10vw side padding; the body reserves 10svh above the fold for the fixed nav, and major sections breathe on a 15svh rhythm. Vertical space is expressed in `svh` so it follows the visible viewport rather than the browser chrome.

Observed breakpoints:
- **1368px:** project description narrows to nine columns; below 1440px wide or 800px tall, the book-spine subtitle is hidden.
- **1024px:** the primary switch to mobile — hero image hidden, home funnel stacked in a single column, nav permanently solid, project title at 15vw, project description removed in favor of team and year.
- **1000px:** about, philosophy, and archive reflow — the CV reorders through `display: contents`, the bookshelf becomes a stacked accordion (closed rows 12svh, open 65svh), the archive drawer shrinks to 75vw and a two-column masonry.
- **600px:** archive masonry falls to one column.
- **2000px:** type scale floors rise; the bookshelf caps its row at 1400px × 700px and opens books at 550px.
- **2500px:** archive masonry reaches five columns.

### Named Rules

**The 80/10 Frame.** Content is 80vw; chrome is 10vw. Nothing is flush to the browser edge except the nav's and drawer's own full-bleed transforms.

**The Visible-Viewport Rule.** Vertical rhythm uses `svh`, not `vh`; the page is measured against what the visitor can actually see.

## Elevation & Depth

Flat by default. Cards, images, and buttons cast nothing; separation comes from 1px borders and white space. Depth is reserved for things that pretend to be physical: the archive drawer sits in `perspective(40vw)` with the back at `rotateX(5deg)`, the front at `rotateX(-10deg)`, and tabs at `rotateX(-15deg)`; the last book leans at `-8deg`; the constellation canvas throws a hard offset shadow.

**Shadow Vocabulary**
- **Canvas offset** (`5px 5px 0 rgba(0, 0, 0, 1)`): Asterismo's constellation canvas only. Hard, unblurred, printed.
- **Floating control** (`0 10px 30px 0 rgba(0, 0, 0, 0.05)`): the archive close button while a folder is open.
- **Glass edge** (`1px solid rgba(0, 0, 0, 0.05)` + `backdrop-filter: blur(12px)`): scrolled nav and close button, both over 70% paper.

Stacking order is nav 100, hypothetical modal 500, menu overlay 999, close button 1000, and the Asterismo modal 9999.

### Named Rules

**The Flat Page Rule.** If an element is part of the page, it is flat and bordered. Only objects cast anything, and only where the object needs to sit above another surface.

## Motion

Motion is quiet and editorial: reveal slide-ups, image parallax, the folding drawer, the sliding menu. Each view gets one authored moment, not scattered effects. Entrances use ease-out, images settle, and scroll-linked motion stays subordinate to reading.

### Named Rules

**The Reduced-Motion Rule.** With `prefers-reduced-motion: reduce`, transitions and animations collapse to 0.01ms, smooth scroll becomes instant, reveals render in place, and parallax and scroll fades stop. Content is never hidden behind an entrance animation.

## Shapes

Square. Corners are 0 on cards, images, buttons, inputs, tabs, and the project frame. The only curves in the system are the timer pill (20px) and status dots (50%).

Borders are ink at 1px; the archive item sheet thickens its top edge to 3px; project description columns are divided by a 1px left border. The archive tab is the one clipped form, a card-stock tab: `polygon(0 100%, 0 30%, 7% 0, 93% 0, 100% 30%, 100% 100%)`.

Object forms carry the rest of the identity: book spines are vertical bars about 5vw wide with a 1px notch at 15% height; the folder front is 80vw × 10svh; the open book becomes a wide 35vw plate; the tilted book closes the shelf.

### Named Rules

**The Square Page Rule.** Corners stay at 0. When something needs to feel softer, give it a hairline or a photograph — not a radius.

## Components

**Global link.** The site's interactive voice. Body type in ink, no underline; on hover-capable devices the word is struck through. Links wrapping images instead scale the image to 1.03 over 0.8s and suppress the strike.

**Top navigation.** Fixed and transparent over the hero, 3svh/10vw padding, name at weight 400, language switch and MENU in small caps. After scroll it becomes 70% paper with a 12px blur and a hairline bottom; scrolling down translates it fully out of view (0.8s ease-out) and scrolling up returns it. Below 1024px the scrolled background is solid paper instead of glass.

**Index rows (home).** A 1fr/3fr grid with row-gap at the display size: bracket marker in the first column, title at weight 400 and metadata at 0.7 in the second. The row is a link; hovering reveals a photo absolutely positioned at the right, up to 40vw × 70svh, scaling from 0.8 to 1 with a 0.1s delay. JavaScript trims rows to the visible viewport, five at most on mobile.

**Funnel cards (home).** Two project plates on a 9:5 image frame, one spanning columns 5–8 and one 9–12; images sit at 1.15 zoom and drift with scroll, rising to 1.18 on hover. The caption is small-caps, right-aligned. On mobile the grid becomes a single column and the large about-photo is removed.

**Accordion.** The workhorse of the philosophy and CV pages: 1px top and bottom rules, a button row at 1.5rem vertical padding, title at weight 400, and a `+` at display size. Opening rotates the `+` to 45deg and expands `grid-template-rows` from `0fr` to `1fr` over 0.4s; the inner paragraph fades up 10px after the box opens. Hover strikes through the title only, never the whole row.

**Book button.** A hairline rectangle: 1px ink border, 0.5rem × 1.5rem padding, square corners. Hover fills it with 15% ink and keeps the text black. It is the only bordered button inside reading content.

**Bookshelf.** Rows 65svh tall, books 5vw wide with data-driven color and height, each with a 1px ink border. The open book takes 35vw over 0.7s; closed spines set the title vertically bottom-to-top, with a 1px notch at 15%. The last item tilts and is non-interactive. Below 1000px each shelf becomes a stack of 12svh rows that open to 65svh.

**Archive drawer.** Four dark tabs (Folder Black) with a white inset face and a 1.1rem year, each offset by a data-provided amount; hover lifts tab, face, year, and rule together by 2rem over 0.5s. Opening a tab reveals a bordered sheet of project images in four columns, each set at full column width. The close button floats bottom-right as a 70% paper pane, uppercase at label size, with a 1px hairline and a soft 0.05 shadow.

**Project header.** An 80vw frame with a 1px ink border and 2.5vw padding. The title occupies the first two columns at 8vw; year, links, client, and state sit in the last four, right-aligned; the description runs across the left ten columns split in two by a 1px rule. On mobile the frame loses its border and padding, and only title, team, year, links, client, and state remain.

**CV chart.** A 3px track at 30% ink with a solid ink fill that animates width over 1s. Labels are uppercase at the label size with 0.5px tracking.

**Menu overlay.** A full-viewport paper overlay opened by MENU at every width, entering by sliding down over 0.6s. Rows are list links at body size with a 0.7 bracket number; the close control is small caps. Body scroll and pointer events are locked while it is active. Its title is paper white on paper until hover reveals it in heart red with the heart cursor.

**Footer.** One row inside 10vw gutters: the "Feito com amor" link is paper white on paper at left, four CC license icons at 1rem on the right. Hovering the link reveals it in heart red with the heart cursor and drops the strike-through. The row and icons are the intended structure.

## Do's and Don'ts

### Do:

- **Do** keep one ink (#000000) and one paper (#ffffff) for all interface chrome; express hierarchy through size, weight, and the opacity ladder.
- **Do** use 1px solid ink borders to separate surfaces, and 3px only for the archive sheet's top edge.
- **Do** keep corners at 0 for cards, images, buttons, and tabs.
- **Do** set body copy in Jost 300 and headings in 500; use 400 for emphasis.
- **Do** use small caps with 1px tracking for labels and utility controls.
- **Do** strike text through on hover and scale linked images to 1.03.
- **Do** let book spines and project photography carry the color; the footer heart is the only chrome exception.
- **Do** keep the footer credit and menu title white-on-white until hover; that reveal is a deliberate easter egg.
- **Do** hold content to the 80vw field with 10vw chrome gutters and 15svh section rhythm.
- **Do** reserve depth for physical objects: the drawer, the leaning book, the offset canvas shadow, the two glass surfaces.

### Don't:

- **Don't** add brand accents, gradients, or a second neutral to buttons, links, or navigation.
- **Don't** put box-shadows on cards, images, or buttons.
- **Don't** round cards or add pill buttons outside the timer controls (20px) and status dots (50%).
- **Don't** use weights above 500, or a display serif, to create emphasis.
- **Don't** break a paragraph with a block-level heading inside prose; use the inline title treatment.
- **Don't** fill buttons with color; the one filled control is the archive close button's white glass.
- **Don't** exceed 70ch measure for running text.
- **Don't** import an icon set; brackets, numbers, `+`, and the license SVGs are the vocabulary.
- **Don't** use white-on-white hiding on anything except the footer credit and menu title.
- **Don't** let the Simple Scale or Asterismo dark tool styling bleed into the portfolio shell.

### Focus

- **Focus ring:** every interactive element shows a 2px ink outline at 3px offset (`:focus-visible`); archive tabs use a 4px offset. Simple Scale's dark slider uses its white accent.
