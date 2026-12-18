---
name: Sean Marchetti
description: A one-page calling card set as a name specimen inside a hairline grid, with a work timeline below.
colors:
  ground: "#000000"
  ink: "#ededed"
  muted: "#a1a1a1"
  hairline: "#262626"
  crosshair: "#5c5c5c"
  cell-hover: "#111111"
  ground-light: "#ffffff"
  ink-light: "#171717"
  muted-light: "#666666"
  hairline-light: "#e5e5e5"
  crosshair-light: "#a3a3a3"
  cell-hover-light: "#f5f5f5"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 12.5vw, 10rem)"
    fontWeight: 600
    lineHeight: 0.88
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 5rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  title-lg:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.9vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
  label-numeric:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
rounded:
  none: "0px"
spacing:
  frame-block: "clamp(20px, 5.5vw, 80px)"
  frame-inline: "clamp(20px, 8vw, 120px)"
  cell: "clamp(20px, 2.4vw, 32px)"
  stack: "8px"
  gutter: "16px"
  section-top: "clamp(64px, 8vw, 120px)"
  section-bottom: "clamp(64px, 8vw, 120px)"
  heading-gap: "clamp(32px, 4vw, 56px)"
  entry: "clamp(24px, 3vw, 40px)"
components:
  link-cell:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.cell}"
  link-cell-hover:
    backgroundColor: "{colors.cell-hover}"
    textColor: "{colors.ink}"
  link-cell-host:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  name-specimen:
    textColor: "{colors.ink}"
    typography: "{typography.display}"
    padding: "{spacing.cell}"
  section-heading:
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
  timeline-entry:
    textColor: "{colors.ink}"
    padding: "{spacing.entry}"
  timeline-company:
    textColor: "{colors.ink}"
    typography: "{typography.title-lg}"
  timeline-role:
    textColor: "{colors.muted}"
    typography: "{typography.body}"
  timeline-years:
    textColor: "{colors.muted}"
    typography: "{typography.label-numeric}"
  timeline-years-lit:
    textColor: "{colors.ink}"
  timeline-node:
    textColor: "{colors.crosshair}"
    size: "15px"
  timeline-node-lit:
    textColor: "{colors.ink}"
  tenure-line:
    backgroundColor: "{colors.ink}"
    height: "1px"
  crosshair:
    textColor: "{colors.crosshair}"
    size: "15px"
---

# Design System: Sean Marchetti

## Overview

**Creative North Star: "The Hairline Specimen"**

The page is a type specimen pinned inside a drafting frame. One name, set very large and tight in Geist, sits in the upper cell of a grid ruled with one-pixel lines; below it is a row of cells that are themselves the links. The grammar is Vercel's: an achromatic ground, near-white ink, a single gray for secondary text, hairlines that read as structure rather than decoration, and small plus-sign crosshairs where lines meet.

The frame is assembled by scrolling. The first screen opens on the name and links over a slowly turning fan of light filaments, with the grid not yet ruled. One screen of scroll draws the hairlines in from their top-left ends, fades up the corner crosshairs, and carries the fan into the grid's one empty cell, where it rests. Below the frame, a Work timeline continues the same four-column grid. A spine hairline drops from the card frame's bottom-left corner to the end of the timeline, so the card and the timeline read as one frame.

Density is deliberately low. The grid does the composing, so nothing floats: every element belongs to a cell or a timeline row, every region is bounded by a hairline, and the empty cell holds only the fan. Color accents, radius and shadow are absent; hierarchy comes from scale, weight and the gray step between ink and muted. Both color schemes are first-class: the light scheme mirrors the dark one role for role through `prefers-color-scheme`, and the fan reads its color from the current ink.

**Key Characteristics:**

- Achromatic palette; no accent color. The fan is drawn in ink.
- One-pixel hairlines define all structure; crosshairs mark corners and timeline nodes.
- Zero radius, zero shadow.
- Geist for names, headings and labels; Geist Mono for hosts and years.
- Whole cells are the interactive targets; hover fills the cell and moves the arrow up and right.
- Scroll drives the intro: hairlines grow, crosshairs fade up, the fan folds into the empty cell.
- In the timeline, a light travels down the spine with the reader and lights each entry it passes.

## Colors

A strict neutral ladder, mirrored between a black-ground dark scheme and a white-ground light scheme.

### Neutral

- **Void Black** (`ground`): page background in the dark scheme, also the dark `theme-color`. Pure black so the hairlines and the fan carry all structure and light.
- **Specimen White** (`ink`): the name, headings, company names, link labels, the hover-state arrow, the focus ring, the selection fill, the fan and the spine light, and every lit timeline state (lit nodes, lit years, tenure lines).
- **Graphite Gray** (`muted`): link hosts, the resting arrow, job titles, and years before their entry is lit. The only secondary text color.
- **Rule Gray** (`hairline`): every grid and timeline line. Quiet enough to recede behind the type.
- **Crosshair Gray** (`crosshair`): the plus marks at the frame corners, and timeline nodes before their entry is lit. One step brighter than the hairline so they register as registration marks.
- **Cell Shade** (`cell-hover`): the fill of a link cell on hover. A lifted black that reads clearly against the ground.
- **Paper White, Carbon Ink, Slate Gray, Fog Rule, Ash Crosshair, Paper Shade** (the `-light` tokens): the light-scheme counterparts of the six roles above, in the same order. `ground-light` is also the light `theme-color`.

### Named Rules

**The No Accent Rule.** There is no brand hue. Emphasis comes from scale and from the ink/muted step, never from color. Even the shader is monochrome ink.

**The Mirrored Scheme Rule.** Every color role is defined in both schemes as a custom property (`--bg`, `--ink`, `--muted`, `--line`, `--mark`, `--hover`). Components, and the shader, read the property rather than a literal, so they flip with the scheme.

**The Inverted Selection Rule.** Text selection swaps ground and ink, so selection stays inside the two-value palette.

## Typography

**Display Font:** Geist (with system-ui, sans-serif)
**Body Font:** Geist (with system-ui, sans-serif)
**Label/Mono Font:** Geist Mono (with ui-monospace, monospace)

**Character:** A single grotesque stepped down from a specimen-size name to a quiet body size, with tighter tracking the larger it gets. Monospace is reserved for machine-like data: addresses and years.

### Hierarchy

- **Display** (600, `clamp(3.5rem, 12.5vw, 10rem)`, 0.88, -0.04em): the name, one word per line, anchored to the bottom-left of its cell. Used once per page.
- **Headline** (600, `clamp(2.5rem, 6vw, 5rem)`, 0.95, -0.04em): section headings, currently "Work". At most half the display size.
- **Title Large** (600, `clamp(1.5rem, 2.4vw, 2.25rem)`, 1.1, -0.03em): company names in the timeline.
- **Title** (500, `clamp(1.25rem, 1.9vw, 1.75rem)`, 1, -0.02em): the label inside each link cell (GitHub, X, LinkedIn). Set solid so it lines up with the arrow beside it.
- **Body** (400, 1.0625rem, 1.5): job titles, in muted gray.
- **Label** (Mono 400, 0.8125rem, 1.4): link hosts and paths, in muted gray. Path separators carry a word-break opportunity so long hosts wrap at the slash.
- **Label Numeric** (Mono 400, 0.8125rem, 1.6, tabular figures): year ranges in the timeline, muted until the entry is lit and ink after, with tabular figures so the digits align down the column. Ranges use an en dash; the current job reads "– Now".

### Named Rules

**The Mono Means Data Rule.** Geist Mono appears only for addresses (hosts, paths) and years. Names, headings and titles stay in Geist.

**The One Specimen Rule.** The display size is reserved for the name. Section headings stop at half of it.

## Layout

**The card.** The first section is a 200svh scroll track holding a sticky, full-height (`100svh`) stage, so the card stays pinned while one screen of scroll plays the intro. Inside the stage the frame is inset by fluid padding (`frame-block` vertically, `frame-inline` horizontally). On wide screens the grid has four equal columns and two rows sized `2fr` and `minmax(9rem, 1fr)`. The name spans all four columns of the top row and sits bottom-left. The bottom row holds one empty cell, where the fan comes to rest, then the link cells. The link list uses `subgrid`, so its items share the parent's column lines exactly.

Each cell is padded with the fluid `cell` value. Inside a link cell, a two-column grid with rows `auto`, `auto` and `1fr` puts the label and the arrow side by side in the top row and the host 8px (`stack`) under the label. The 16px `gutter` separates the columns, and the trailing `1fr` row takes the leftover height, so the empty space sits at the bottom of the cell.

**The Work section.** Below the track, the Work section uses the same four columns and the same inline inset (`frame-inline`), with `section-top` above and `section-bottom` below. The heading spans the full width with cell-width inline padding and `heading-gap` below it. The timeline is an ordered list on `subgrid`; each entry is a full-width row padded by `entry`, with years in column 1 and the company and its title spanning columns 2–4. In source order the years come after the company and title, so screen readers hear who before when; the grid places them back into column 1. Every entry is the same shape: one company, one title line 8px below it, one year range. A long tenure with several roles collapses into a single title that names the span ("Intern → Team Lead").

**Responsive.** At 720px and below both grids collapse to one column. In the card, the name cell gets `minmax(16rem, 1fr)`, the empty cell is hidden (the fan then rests in the empty top-right of the name block), and each link becomes a full-width row at least 6.5rem tall. In the timeline, years are placed above the company, 8px over it.

**The Empty Cell Rule.** The unfilled cell belongs to the fan. Keep it bounded and free of copy.

## Elevation & Depth

The system is flat. There are no shadows and no layered surfaces; the hover fill is a tonal shift, not a lift. Structure is carried by line: the hairline grid, the timeline spine and the crosshairs. The one luminous element is the shader fan, which sits behind the card's content on a transparent canvas; its glow is light emitted in ink, not elevation.

### Named Rules

**The Line Not Shadow Rule.** Separate regions with a one-pixel hairline in `hairline`, never with a shadow, a card or a background block.

## Shapes

Every corner is square (0px). The only geometry is the orthogonal grid, plus the radial fan. In the card, hairlines are drawn per cell: the grid draws its own top and left edges and each cell its right and bottom edges, so adjacent cells share a single line. Each line is a 1px gradient stroke whose length is driven by scroll, so it grows from its top-left end. In the Work section, the spine is a single 1px line at the section's left inset. It starts at the card frame's bottom-left corner (reaching up through the frame's bottom padding) and ends at the timeline's bottom edge, joining the two into one frame. The list's bottom border closes the timeline, and each entry adds its own top rule. The spine line itself is static; the spine light travels along it. Each entry's top rule is a faint `hairline`; a lit entry lays a 1px tenure line in ink (at 60% opacity) over it from the left edge, its length proportional to the time spent in that job.

The 15px plus-sign crosshair (inline SVG, 1px stroke in `crosshair`) is the one recurring ornament. It marks the frame's four outer corners, each point where a timeline entry's rule meets the spine, and the spine's end.

## Components

### Link Cell

The whole cell is the anchor. Quiet at rest, it answers hover with a fill and a small diagonal move.

- **Shape:** square, bounded by hairlines on all sides.
- **Content:** a top-anchored stack. The label in Title type sits top-left with a 20px up-right arrow (inline SVG, 1.5px stroke) on the right, vertically centered on the label. The host, in Label type, spans the width 8px under the label. The rest of the cell stays empty below.
- **Rest:** ground background, ink label, muted host and arrow.
- **Hover:** background fills with `cell-hover` (160ms ease-out); the arrow turns ink and travels 3px up and right (240ms, `cubic-bezier(0.16, 1, 0.3, 1)`).
- **Focus:** a 2px ink outline inset by 2px so it sits inside the hairlines; the arrow takes its hover state.
- **Relation:** links carry `rel="me"` and live in a list labeled "Profiles".

### Name Specimen

The page's `h1`. Display type in ink, bottom-left aligned inside a full-width cell, one word per line with a real space between them so it reads and copies as one name. Each word sits in its own clipping mask and rises into place on load.

### Shader Fan

A full-bleed WebGL canvas behind the card's content, `aria-hidden`: many thin curved filaments radiating from a bright core, drawn in the current ink, turning slowly, with a softly pulsing dot at each tip. At the top of the page it sits centered behind the name; across the intro scroll it travels into the empty bottom-left cell (on phones, the empty top-right of the name block), shrinking to fit and dimming while in transit. It fades in once the canvas is ready (1.2s), except under reduced motion, where it appears at once. Its shader and tuning are provisional and expected to be reworked; future work should keep its role (a single monochrome light element that settles into the empty cell) rather than its current parameters.

### Work Timeline

An `h2` in Headline type, then an ordered list of employers, newest first. Each entry: a full-width top hairline with a crosshair node where it meets the spine; the company in Title Large and a single job-title line in Body (muted), 8px below it, across columns 2–4; then the year range in Label Numeric, placed into column 1 (row 1 on desktop, above the company on phones). Entries never nest; a progression within one employer is written as one title line with an arrow ("Intern → Team Lead"). The arrow is `aria-hidden` and paired with a visually hidden " to ", so it is read as words. A final crosshair closes the spine. The spine light is the only reveal: entry content is visible from the start and does not animate in.

- **Data:** each job stores start and end as year-months (`YYYY-MM`; an open end means current). The visible range shows years only.
- **Unlit:** node in `crosshair`, years in `muted`, no tenure line. The closing crosshair is also in `crosshair` until the head reaches the end of the timeline.
- **Lit:** node and years (or the closing crosshair) turn `ink` (400ms ease-out), and the tenure line scales in from the left over 1s with the house ease (`cubic-bezier(0.16, 1, 0.3, 1)`). Tenure width is the job's months divided by the longest job's months, so the longest tenure spans the full row. Widths are computed on the server and rendered inline; the current job is measured from its start month to the current month (a one-month stub in server output until the script updates it).
- **Default:** fully lit. The unlit state applies only once the section is armed by script (`data-armed`), which happens only when the spine light can run. Without JavaScript or under reduced motion every entry stays lit, tenure lines included, and there is no light.

### Spine Light

The timeline's signature motion. A narrow transparent WebGL strip centered on the spine, `aria-hidden`, draws a bright head in ink with a trail that fades and softly sparks behind it, from the first entry's node down to the head. The head follows a reading line at 62% of the viewport height, eased so it glides rather than jumps; over the last half-screen of scroll the reading line is pushed to the bottom of the viewport so the head always reaches the last entry. An entry lights as soon as the head reaches its node, and stays lit while the head is past it, so scrolling back up unlights entries again. The light is driven by scroll alone: the sparks travel with scroll position, the head pulses only while it is moving, and once the head settles the light rests with no ambient animation. It renders only while the section is on screen and the tab is visible. Its shader tuning is not part of the system; its role is: one point of ink light that marks the reader's place on the spine and lights what has been read.

### Corner Crosshair

Decorative, `aria-hidden`. Placed absolutely and centered on the point it marks.

### Motion

- **Name rise:** on load each word slides up from below its mask (1.2s, `cubic-bezier(0.16, 1, 0.3, 1)`), starting at 150ms and staggered 90ms per word.
- **Scroll intro:** script writes scroll progress through the track to `--p` (0 to 1). Each hairline's drawn length is a clamped function of `--p`, offset 0.07 per cell index, so lines grow in sequence from the top-left. The corner crosshairs fade up late in the scroll (from about 55% progress). The fan's position, size and brightness interpolate on the same progress with a smoothstep ease.
- **Fan idle:** the fan turns slowly and its tip dots pulse continuously; rendering pauses while the tab is hidden.
- **Spine light:** the head follows the reading line down the spine and lights entries as it passes their nodes; it is the timeline's only reveal and is still when scrolling stops (see Spine Light).
- **Hover:** 160ms fills and the 240ms arrow travel on link cells.
- **Reduced motion:** the scroll room is removed and the stage is no longer sticky, so the card renders as the finished grid with the fan already in its cell and still. The name does not rise, the fan does not fade in, the spine light does not run and every timeline entry shows lit, and hover transitions are instant. Without JavaScript the card also renders finished.

## Do's and Don'ts

### Do:

- **Do** reference the scheme custom properties (`--bg`, `--ink`, `--muted`, `--line`, `--mark`, `--hover`) and define any new role in both schemes.
- **Do** bound every new region with 1px `hairline` rules that join the existing grid lines or the timeline spine.
- **Do** mark line junctions that matter (frame corners, timeline nodes) with the 15px crosshair.
- **Do** make the whole cell the hit target for a link, with the inset 2px ink focus outline.
- **Do** use Geist Mono only for addresses and years, with tabular figures for years.
- **Do** tie intro motion to scroll progress, and give every motion a reduced-motion state that shows the finished layout.
- **Do** make the lit state the default and let script arm the unlit state, so nothing reads as missing without the light.

### Don't:

- **Don't** add an accent color; hierarchy stays achromatic, including the shader.
- **Don't** round corners or add shadows.
- **Don't** put copy in the empty cell; it is the fan's resting place.
- **Don't** set a second element at display size; section headings stop at Headline.
- **Don't** hide the links behind the intro; they are visible from the first frame.
