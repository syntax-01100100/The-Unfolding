# PROJECT STATE — THE UNFOLDING

## Milestone 1 (current)

Scope per brief Section 9.4: Sanjhi engine, Entrance, global shell, Collection.

### Done
- Sanjhi procedural paper-cut engine (`src/engines/sanjhiEngine.ts`): 7-layer stack,
  N-fold wedge symmetry + mirror, destination-out cuts, scalloped silhouettes,
  seeded hand-cut jitter, central aperture, edge highlights, fake AO on deep layers.
- Real 3D rendering (`src/three/PaperSculpture.tsx`): R3F planes with
  MeshStandardMaterial + alphaTest, custom MeshDepthMaterial (RGBADepthPacking) so
  shadows are patterned, warm key directional light (2048 shadow map), cool
  hemisphere, rim light, charcoal back wall, PCFSoftShadowMap, per-frame values
  read from `renderState` (refs, not React state).
- Entrance (`src/sections/Entrance.tsx`): GSAP master timeline, layered reveal,
  camera arc, mask-up title reveal, Skip link (after 0.8s), abbreviated 1.2s
  version for returning visitors (sessionStorage), hover eases layers apart,
  enter fans layers + dollies camera through the aperture with a radial
  chalk clip-path reveal. Reduced-motion path uses short fades.
- Global shell (`src/components/Nav.tsx`): transparent→pill nav with
  backdrop blur and section-aware text colour, underline-grow hovers, sound
  toggle (default off), full-screen mobile menu with mask-up staggered links,
  Esc closes, 44px touch targets, vertical progress rail with vermilion marker.
- Collection (`src/sections/Collection.tsx`): chalk editorial headline,
  R3F ring of five differently-shaped plates (scalloped circle, tall arch,
  panel, diamond, strip), each with a distinct procedural live preview;
  drag to rotate with snap-to-nearest; ‹ › buttons; arrow keys; index list
  (typographic rows that rotate the ring on hover, click to select,
  double-click or Enter to enter the world); giant ghost numeral; fragment
  strip from the Sanjhi engine; LOW-quality horizontal strip fallback.
- Archive section with honesty-labelled statuses; About section.

### Not yet (later milestones)
- Worlds 01–05 (the four-beat story interiors), scroll-bend engine,
  Rogan/Toda/Pattachitra/Cheriyal procedural engines, archive detail views,
  sound design, hotspots on real artworks.

### Known limitations (honest)
- The plate click→world transition is a scroll-to placeholder until worlds exist.
- Plate previews are procedural studio interpretations, labelled in copy;
  original artwork slots remain placeholders per asset strategy.
- Entrance fragment particles (brief 7.2, 40–60 instanced cut-outs) are
  simplified to the DOM fragment strip in the Collection; instanced entrance
  fragments are deferred to polish pass.

## Verification
- `npm run build` and `npm run typecheck` must pass before review.
