---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Surface: home (src/app/page.tsx)

Mode: Persuade. Visitors look Sean up by name, confirm it's him, and click through to GitHub, X or LinkedIn.

## Direction contract

THESIS: The name as a specimen inside a precise hairline grid. It refuses the centered name-over-icon-row card every developer homepage ships.

OWN-WORLD: Vercel's identity grammar. Black ground, #ededed ink, #a1a1a1 secondary, #262626 hairlines (#1f1f1f was too faint on #000), + crosshairs at the frame's corners. Geist Sans for the display, Geist Mono only for data: link hosts and timeline years. No color accent, no radius, no shadow. Light scheme mirrors it.

STORY: The visitor reads the name at once over a slowly turning fan of light, sees the three links, and either clicks one or scrolls; scrolling assembles the grid around them. Nothing else to understand.

FIRST VIEWPORT: A framed four-column grid fills the viewport. "Sean Marchetti" fills the top two-thirds at display size, bottom-left aligned. The bottom row holds one deliberately empty cell, then GitHub, X and LinkedIn cells, each with its host in mono and an arrow; the whole cell is the link. On phones the grid becomes one column: name block, then three full-width link rows. Scroll intro (added 2026-12-18 at Sean's request, inspired by Neuform's "Aether" page): the page is 200svh with a sticky 100svh stage. At scroll 0 a full-bleed WebGL fan (96 curved monochrome filaments turning slowly around a bright core, pulsing dot at each tip) sits centred behind the name, links visible, hairlines not yet drawn. Over one screen of scroll the fan travels into the empty bottom-left cell (on phones, the empty top-right of the name block) and shrinks to fit, dimming in transit, while each hairline draws in from the top-left and the corner crosshairs fade up. The name rises word by word from a mask on load. Reduced motion: no scroll room, final grid, still fan. Below the card (added 2026-12-18): a Work section, an `h2` then an ordered timeline in the same four-column grid. The frame's left hairline is the spine, a + crosshair marks each entry where its top hairline meets the spine, and one closes the list. Years sit in mono in column 1; company (600) and title (muted) span columns 2-4; Hess reads "Intern → Team Lead" across 2003 – 2013. Spine light (added 2026-12-18): a narrow WebGL strip on the spine draws a bright head with a fading, softly sparking trail that follows a reading line at 62% of the viewport (pushed to the bottom over the last half-screen of scroll so it always reaches the end). As the head passes an entry's node, the entry lights: its + and years go from muted to ink and a brighter tenure line draws across its top rule, its length proportional to months in the role (Hess's ten years is full width). Without JS or under reduced motion every entry shows lit and there is no light.

FORM: Hairline Grid, #1 on the ordered list (IMPECCABLE'S PICK, chosen by Sean over the assigned Status Page). seed:51831b9a3d2922af. Signature interactions: on the card, the scroll-driven fold of the shader fan into the empty cell with the grid drawing in around it; in Work, the spine light lighting each entry and drawing its tenure line; hovering a link cell fills it and its arrow travels up-right. Motion grammar: one masked word rise on load, then scroll owns all motion except the fan's slow turn, and in Work the spine light is the only reveal (its sparks move with scroll and it rests when scrolling stops); links are visible from the start; reduced motion skips it.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
