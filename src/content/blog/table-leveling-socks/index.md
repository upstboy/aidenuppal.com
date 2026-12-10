---
title: Leveling my CNC table with 3D printed socks
summary: The table under my CNC machine rocked on my uneven garage floor, so I designed 3D printed socks for its legs with a TPU grip and openings for leveling spacers.
date: 2026-10-31
tags: [3d-printing, mechanical, cnc]
cover: ./cnc.jpg
coverAlt: My CNC machine sitting on a grey Little Giant table in the garage
coverPosition: center 40%
---

My CNC machine sits on a Little Giant MT1 table in my garage, and because the garage floor is uneven, the table would rock. Metal spacers would have fixed the height difference, but they would also create metal-on-metal contact that could slip easily. Instead, I designed 3D printed "socks" that slide onto the L-shaped table legs and make it easy to level the table.

![My CNC machine on the Little Giant table](./cnc.jpg)

<video autoplay loop muted playsinline preload="metadata" poster="/videos/table-leveling-socks-poster.jpg" class="mx-auto w-full max-w-xl rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="CAD animation of the sock and leveling spacer assembling onto the table leg">
  <source src="/videos/table-leveling-socks.mp4" type="video/mp4" />
</video>

## How it works

The sock had two jobs: reduce slipping and make leveling easy. To improve grip, I added a small TPU insert at the base, printed at 100% infill so that it would not compress under the weight of the table. I also left an opening in the side of the sock so that L-shaped inserts can be slid in to level each leg independently.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![Back of the sock on the leg, showing the opening for leveling spacers](./back-view.jpg)

![Front of the sock on the leg, showing the TPU grip insert at the base](./front-view.jpg)

</div>

The socks are printed in PETG-CF, the grip inserts are printed in TPU 95A, and both are designed specifically to fit the Little Giant MT1.

## Testing

Without any socks, the table rocked about 1/8". After adding socks to all four legs and 1/8" spacers to two of them, there was no rocking at all. I have not done continuous load testing yet, but because the spacers and socks were printed at a high infill, I expect them to hold up. If that changes, I will update this post with a new iteration.
