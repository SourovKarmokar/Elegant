## Goals

1. Video section ke full-width (full-bleed) banano — container border bad diye edge-to-edge.
2. Existing "Styled by you" carousel ke replace kore screenshot-er moto editorial **Customers Diaries** collage section banano, project-er existing images use kore.

---

## 1) VideoSection — full bleed

File: `src/components/home/VideoSection.tsx`

- `max-w-[1500px] mx-auto px-6 md:px-10` container `<div>` remove. Video card-ke direct `<section>` er nichey raakha hobe so iframe pura screen width nibe.
- Section padding theke `px-` 0; `py-20 md:py-28` thakbe.
- Heading block (eyebrow + title + subtitle) ekta inner `max-w-[1500px] mx-auto px-6 md:px-10` ar moddhe rakha hobe (text readable rakhar jonne).
- Video wrapper: `rounded-2xl` bad, just `aspect-video w-full overflow-hidden` — edge-to-edge.
- Iframe parameters same thakbe (autoplay, mute, loop, playlist=VIDEO_ID, controls=0).
- Bottom gradient overlay bad (full bleed cinematic look).

Responsive: aspect-video automatically mobile/tablet/desktop e fit korbe.

---

## 2) CustomerDiaries — collage layout (replace)

File: `src/components/home/CustomerDiaries.tsx` (full rewrite, same export name so `Index` route unchanged)

Screenshot-er moto structured photo grid + orange title tiles. Desktop e 12-column grid, mobile e 2-column stacked.

### Layout (desktop, 12-col grid, rows auto)

```text
Row 1:  [orange "from Threads" 3col] [img wide 4col] [img wide 5col]
Row 2:  [img wide 7col]                [img 5col]
Row 3:  [img 4col] [img 4col] [img tall 4col]  +  [orange "to Tones" right]
Row 4:  [orange "we bring you RANG Bangladesh" 4col] [img wide 4col] [img wide 4col]
```

Heading block top center (same eyebrow style):
- Big editorial heading right-aligned: **"Customers"** (display, dark) + **"Diaries"** (script-italic, primary gold) underneath — matches screenshot's orange wordmark feel using project's primary/secondary tokens.

### Orange tiles (semantic tokens)

- `bg-primary text-primary-foreground` (project-er gold-yellow #FFCC00 + ink text).
- Padding `p-6 md:p-10`, `rounded-md`.
- Tile 1: small uppercase "from" + display "Threads".
- Tile 2: small "to" + display "Tones".
- Tile 3: "we bring you" + display "RANG Bangladesh".

### Images (reuse from `src/assets`)

Choose mix from: `diary-1..6.jpg`, `cat-panjabi.jpg`, `cat-saree.jpg`, `cat-kids.jpg`, `cat-women.jpg`, `hero-family.jpg`, `hero-salwar.jpg`. 8 slots total.

- All `object-cover`, `rounded-md`, `overflow-hidden`, lazy-loaded.
- Hover: subtle scale 1.04, 700ms.
- Framer-motion: staggered fade/slide on `whileInView`.

### Responsive

- `grid-cols-2 md:grid-cols-12` — on mobile each cell becomes `col-span-2` (stacked, orange tiles full-width between images). Tablet (md) onwards 12-col layout activates.
- Gaps: `gap-3 md:gap-4`.
- Container: `max-w-[1500px] mx-auto px-6 md:px-10`.
- Section bg: `bg-muted py-20 md:py-28`.

### Removed

- Horizontal carousel, prev/next chevrons, scroll tracking refs, `data-diary-card`, shop bag overlay, name strip — all gone.
- `customerDiaries` data import bad (collage uses static image picks).

---

## Files

- `src/components/home/VideoSection.tsx` — edit (full-bleed)
- `src/components/home/CustomerDiaries.tsx` — full rewrite (collage)

## Out of scope

- `src/lib/data.ts` untouched.
- No new dependencies, no other sections, no Navbar / Footer changes.
- No copy-text changes outside the collage section.

Approve korle implement kore debo.