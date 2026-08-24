---
name: Shihan Lei — Soft Lab Notebook
description: A youthful personal archive where real product, code, and research evidence live on soft editorial surfaces.
colors:
  milk-paper: "#fbf8f4"
  milk-paper-deep: "#f1ece7"
  ink-plum: "#383241"
  muted-plum: "#6f6876"
  orbit-lavender: "#a997d9"
  lavender-wash: "#ded6f3"
  powder-pink: "#f3cad5"
  clear-blue: "#afcdeb"
  soft-sage: "#b9cbb9"
  warm-white: "#fffefd"
  notebook-line: "rgba(56, 50, 65, 0.16)"
typography:
  display:
    fontFamily: "var(--font-manrope), sans-serif"
    fontSize: "clamp(4rem, 8.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "var(--font-manrope), sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4.8rem)"
    fontWeight: 750
    lineHeight: 1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "var(--font-manrope), sans-serif"
    fontSize: "1.7rem"
    fontWeight: 750
  body:
    fontFamily: "var(--font-noto), sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "var(--font-manrope), sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  focus: "6px"
  tag: "9px"
  control: "14px"
  surface: "16px"
  phone: "34px"
  orbit: "50%"
spacing:
  compact: "8px"
  control-x: "22px"
  shell-mobile: "15px"
  section-mobile: "80px"
  section-desktop: "120px"
components:
  button-primary:
    backgroundColor: "{colors.ink-plum}"
    textColor: "{colors.warm-white}"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 22px"
  button-dark:
    backgroundColor: "#161518"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 22px"
  card-pastel:
    backgroundColor: "{colors.lavender-wash}"
    textColor: "{colors.ink-plum}"
    rounded: "{rounded.surface}"
    padding: "38px"
  tag-soft:
    backgroundColor: "rgba(255, 255, 255, 0.55)"
    textColor: "{colors.ink-plum}"
    rounded: "{rounded.tag}"
    padding: "6px 10px"
---

# Design System: Shihan Lei — Soft Lab Notebook

## Overview

**Creative North Star: “Soft Lab Notebook / 柔和实验手记”**

This is a growing AI builder’s notebook, not a conventional résumé grid. Milk-paper grounds, ink-plum type, pastel research surfaces, hand-drawn orbit geometry, and an original coding portrait make the archive feel personal and exploratory while the large editorial hierarchy keeps it credible. The interface should feel youthful, gentle, creative, and professionally composed: Korean-inspired freshness without drifting into stationery kitsch, corporate dashboard language, or a traditional academic site.

Pages tell a consistent evidence-first story: meet Shihan, inspect real product and research work, follow growth over time, and make contact. English display phrases create editorial rhythm; Chinese body copy carries precision and context. Illustration and handwritten accents are supporting annotations, never substitutes for evidence.

**Key Characteristics:**

- Milk-paper canvas with softly saturated lavender, pink, blue, and sage fields.
- Oversized Manrope headlines paired with highly readable Noto Sans SC prose.
- Editorial full-width sections, strong evidence blocks, thin notebook rules, and generous negative space.
- Orbit lines, dots, small rotations, and handwritten notes used as a recurring visual signature.
- Real product imagery and verified metrics receive the strongest contrast and visual weight.

## Colors

The palette behaves like colored pencil and sticky notes on warm paper: gentle in area, decisive in hierarchy.

### Primary

- **Ink Plum:** the default text, dark call-to-action, active structure, and high-contrast “Now” strip. It replaces generic black and gives the system its quiet warmth.
- **Orbit Lavender:** the identifying accent for orbit dots, focus rings, interactive cues, ranking emphasis, and small annotations. Use it as a signal, not a page-filling brand flood.

### Secondary

- **Lavender Wash:** reflective or personal content, selection highlight, numbered process markers, and contact surfaces.
- **Clear Blue:** research records and project-index surfaces where structured, technical content needs a cool field.
- **Soft Sage:** future-facing notes, QR/contact panels, and secondary orbit markers.
- **Powder Pink:** compact highlights and the warm accent inside dark bands.

### Neutral

- **Milk Paper:** the principal page canvas.
- **Milk Paper Deep:** alternate editorial bands such as the journey timeline.
- **Warm White:** button text and translucent-light surface family.
- **Muted Plum:** explanatory prose, metadata, and secondary labels.
- **Notebook Line:** low-contrast dividers that organize without boxing content into cards.

**The Pastel Field Rule.** Assign a pastel field to a semantic content family, then keep the foreground mostly ink-plum; do not stack several accent colors inside one small component.

**The Evidence Contrast Rule.** Dark surfaces are reserved for shipped work, product imagery, or high-confidence emphasis. They should remain exceptional against the light notebook world.

## Typography

Manrope is the editorial and interface voice; Noto Sans SC is the reading voice. This division supports bilingual content without making Chinese copy feel like a secondary translation.

- **Display:** very large, dense, and tightly tracked. Use for the name and subpage introductions only.
- **Headline:** section-scale statements with compact line-height and balanced wrapping.
- **Title:** project, case-study, and prose-block headings.
- **Body:** Noto Sans SC at an open reading rhythm for Chinese-first narrative and evidence.
- **Label:** compact Manrope for identity metadata, status, dates, navigation, and uppercase English markers.

**The Two-Voice Rule.** Manrope frames and labels the archive; Noto Sans SC explains it. Do not set long Chinese paragraphs in the display voice.

**The Editorial Scale Rule.** Hierarchy comes from decisive size jumps and negative space, not from many intermediate weights or decorative font changes.

## Layout

The main content shell is capped at 1180px with 24px desktop gutters. The header is slightly wider at 1240px and uses a centered navigation grid. Standard homepage sections receive 120px vertical breathing room; paired feature stories use asymmetrical two-column grids so copy and evidence do not compete equally.

At 900px, major feature grids stack, navigation becomes a compact details menu, and four-column systems reduce to two. At 620px, gutters tighten to 15px, standard sections reduce to 80px, multi-column content becomes single-column, and calls to action stack for touch access. Full-width colored bands may escape the content shell but must realign their inner content to the 1180px grid.

**The Evidence Journey Rule.** Preserve the sequence of introduction → shipped product → research in progress → making process → timeline → measured evidence → contact. New sections should join this narrative rather than becoming isolated résumé tiles.

**The Unequal Pair Rule.** Favor purposeful ratios such as .8/1.2 or 1.15/.85 over default equal columns when one side carries primary visual evidence.

## Elevation & Depth

The system is primarily tonal and layered, not shadow-heavy. Most grouping comes from paper-color changes, thin notebook rules, overlap, clipping, and spatial depth. The shared ambient surface shadow is broad and low-opacity; stronger shadows belong to raised product devices and primary calls to action.

Orbit marks sit behind the portrait, while the illustration and handwritten note sit above it. This shallow collage order is the signature depth model.

**The Ambient Lift Rule.** Shadows should suggest paper, illustration, or device elevation without turning pastel sections into floating dashboard cards.

## Shapes

Surfaces use a restrained rounded vocabulary: 16px for primary cards and feature fields, 14px for controls and image crops, 9px for compact labels, and 34px plus a substantial border for phone mockups. Focus outlines receive a modest 6px radius. Perfect circles are reserved for orbit geometry, dots, and numbered steps.

Thin elliptical outlines, slightly rotated devices, and small handwritten notes loosen the otherwise strict grid. Rotation is expressive punctuation, not a default treatment for content containers.

**The Soft Geometry Rule.** Use rounded rectangles for usable surfaces and ellipses for the connecting Product–Code–AI–Research metaphor. Do not introduce unrelated blobs or generic glassmorphism.

## Components

- **Header:** a three-part desktop grid with orbit-mark brand, centered navigation, and underlined contact link. Under 900px it becomes a two-part header with a native details-based menu.
- **Primary button:** ink-plum field, warm-white type, 48px minimum height, 14px corners, and a subtle upward hover lift. Focus remains a visible lavender outline.
- **Dark button:** the same control shape on dark product-story surfaces, using near-black and white.
- **Text link:** semibold text with a quiet bottom rule and optional directional arrow; use for secondary navigation rather than outlining another button.
- **Pastel card:** a semantic pastel field with 16px corners and generous padding. It groups a coherent story, not every small fact.
- **Feature story:** asymmetric text/evidence grid; the StarTrace variant uses a near-black gallery and overlapping rotated phone frames.
- **Pipeline and timeline rows:** border-led, low-chrome structures for progress and chronology. Status appears as a compact label at the row edge.
- **Orbit motif:** thin elliptical lines, sparse colored nodes, and compact labels behind or beside illustration. It should connect themes without obstructing copy.

Motion is quiet and functional: controls transition over 200ms, buttons lift by 2px on hover, and orbit nodes pulse on a slow 3-second cycle. Reduced-motion preferences collapse animation and smooth scrolling.

## Do's and Don'ts

### Do

- Do make verified work, screenshots, progress states, and honest measurements the visual anchors.
- Do use large editorial statements beside restrained explanatory copy.
- Do reuse the orbit language to connect product, code, AI, and research.
- Do keep pastel surfaces spacious, legible, and semantically consistent.
- Do preserve visible keyboard focus, readable contrast, meaningful image alternatives, and reduced-motion behavior.
- Do let mobile layouts stack naturally instead of shrinking desktop compositions.

### Don't

- Don’t convert the archive into a conventional résumé grid, corporate dashboard, or academic-paper template.
- Don’t invent research diagrams, metrics, screenshots, or claims to fill visual space.
- Don’t over-card the page; thin rules and negative space are first-class grouping tools.
- Don’t flood the page with lavender or mix every pastel inside one component.
- Don’t use heavy gradients, glass panels, neon glows, or generic blob decoration outside the shipped dark product gallery.
- Don’t let handwritten accents, rotations, or orbit marks compete with primary content.
