Act as a Principal UI/UX Architect and Editorial Design Engineer. Build a responsive full-website UI system compatible across Mobile (360px+), Tablet (768px+), and Desktop (1280px–1440px+) with a natural daylight feel and human-crafted precision. Do not lock a specific brand hex palette—expose semantic light/surface/accent variables so I can plug in my own accent color later.

1. COLORLESS LIGHT & SURFACE PHYSICS (VARIABLE-DRIVEN)
- Use semantic variables only: --bg-canvas (warm daylight off-white), --bg-surface (elevated card surface), --bg-band (subtle alternating section band), --ink-primary (high-contrast dark ink), --ink-secondary (muted ink), --ink-tertiary (metadata ink), --hairline (1px structural divider), and --accent (user-supplied slot).
- Simulate top-down daylight: subtle top-edge highlight, soft directional shadow (never harsh pure black), and gentle luminance steps between layers.
- Strictly forbid default neon/purple gradients, floating mesh blobs, heavy glass blur, and generic 3-column bento repetition.

2. MATHEMATICAL ALIGNMENT & SPACING
- Snap all margins, padding, gaps, and component dimensions to an 8px grid (4px only for micro-adjustments).
- Enforce the Law of Proximity: internal element spacing < card/group gap < major section spacing.
- Lock concentric border radii using Outer = Inner + Padding across nested cards, media frames, and buttons.
- Apply optical alignment (visual centering for directional icons/chevrons, cap-height alignment for inline icons, tabular-nums for figures/timers).

3. TYPOGRAPHY & MEASURE
- Use fluid clamp() scale from mobile to desktop without abrupt jumps.
- Keep editorial serif display + clean humanist sans body pairing (swappable via CSS variables).
- Restrict readable body measure to ~55–68ch with comfortable line-height and clean focus-visible outlines.

4. FULL-WEBSITE CADENCE & HUMAN TOUCH
- Anchor primary reading flow to a consistent left editorial axis rather than centering multi-line blocks.
- Vary section rhythm across the page (open typographic hero, asymmetric split bands, hairline list rows, offset showcase frames).
- Keep motion restrained and GPU-only (transform and opacity with reduced-motion support).
- Prevent horizontal overflow at 360px, lock media aspect ratios to eliminate layout shift, and keep touch targets at least 44x44px on mobile/tablet.

Deliver clean CSS custom properties, layout primitives, and responsive rules first—without hardcoding a brand color or inventing fake metrics.