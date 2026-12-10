---
title: Table Leveling Socks
summary: Adjustable 3D-printed socks with a rubber base that slide onto table legs, with openings for leveling spacers.
date: 2026-10-31
status: done
tags: [3d-printing, mechanical, product-design]
cover: ./BackView.jpg
coverAlt: A black 3D-printed sock fitted over the corner of an L-shaped steel table leg, seen from behind
coverPosition: center 60%
featured: false
---

## Overview

The Little Giant table I bought would rock on my uneven garage floor. Metal spacers would have fixed the height difference, but they would also create metal-on-metal contact that could slip easily. Instead, I designed 3D-printable "socks" that slide onto the L-shaped table legs and make it easy to level the table.

## In action

<video autoplay loop muted playsinline preload="metadata" poster="/videos/table-leveling-socks-poster.jpg" class="mx-auto w-full max-w-xl rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="CAD animation of the sock and leveling spacer assembling onto the table leg">
  <source src="/videos/table-leveling-socks.mp4" type="video/mp4" />
</video>

## How it works

The sock had two jobs: reduce slipping and make leveling easy. To improve grip, I added a small TPU insert at the base, printed at 100% infill so that it would not compress under the weight of the table. I also left an opening in the side of the sock so that L-shaped inserts can be slid in to level each leg independently.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![Back of the sock on the leg, showing the opening for leveling spacers](./BackView.jpg)

![Front of the sock on the leg, showing the TPU grip insert at the base](./FrontView.jpg)

</div>

## Design and prototyping

- **Material:** Plastic sock printed in PETG-CF, rubber insert printed in TPU 95A
- **Fit:** Specifically designed to fit on the Little Giant MT1
- **Iterations:** No problems found yet. If something changes, I will update this with a new iteration.

## Testing

Without any socks, the table rocked about 1/8". After adding socks to all four legs and 1/8" spacers to two of them, there was no rocking at all. I have not done continuous load testing yet, but because the spacers and socks were printed at a high infill, I expect them to hold up.
