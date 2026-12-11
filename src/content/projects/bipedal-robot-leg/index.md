---
title: Bipedal Robot Leg
summary: The leg for my humanoid robot, from a modified LeRobot SO-101 arm to roughly 14 major iterations of my own design.
date: 2026-06-23
status: in-progress
tags: [robotics, 3d-printing, actuators]
cover: ./cover-collage.jpg
coverAlt: The orange robot leg on its test stand next to the full CAD model of the leg
coverVideo: /videos/leg-kick-cad.mp4 # real kick next to the CAD assembly moving through the same kick
featured: true
pinned: true
---

## Overview

This leg is part of a larger project. The full robot I want to build is a humanoid with a tail, inspired by Shin Godzilla's fifth form. I have gone through roughly 14 major iterations of this leg, not counting the SO-101 leg, and I am currently on version 1.5.

## Where it started

Before this leg, in summer 2025, I built a leg from a modified LeRobot SO-101 arm using the 12V Feetech STS3215 servos. I had seen other designs online, but I chose a different direction by reversing the mounting of the 3D-printed piece on the 2nd and 5th servos. This gave the knee a mechanical lock, allowing the leg to stand without bending the other way or requiring the servo to hold torque the entire time.

For the foot, I imported the STEP file for the leader arm's handle and widened it so that it presses against the inside of a shoe and holds itself in place. Once the leg was complete, I ran movement tests, including a walking motion and kicking a ball.

![The SO-101 based leg on a desk with its 3D printed foot, a widened version of the leader arm's handle, printed in green](./so101-printed-foot.jpg)

<div class="grid gap-4 sm:grid-cols-3 sm:items-start">

<video autoplay loop muted playsinline preload="metadata" poster="/videos/so101-leg-walk-motion-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The SO-101 based leg in a sneaker, hanging from a desk and stepping through a walking motion"><source src="/videos/so101-leg-walk-motion.mp4" type="video/mp4" /></video>

<video autoplay loop muted playsinline preload="metadata" poster="/videos/so101-leg-ball-kick-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The SO-101 based leg in a sneaker kicking a basketball across the carpet"><source src="/videos/so101-leg-ball-kick.mp4" type="video/mp4" /></video>

<video autoplay loop muted playsinline preload="metadata" poster="/videos/so101-leg-fast-kick-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The SO-101 based leg swinging its sneaker through a fast kick"><source src="/videos/so101-leg-fast-kick.mp4" type="video/mp4" /></video>

</div>

## Version 1.5

I started the current leg in summer 2026. It uses RobStride actuators, and for V1.5 I designed modular shells that wrap around them, with integrated nut pockets and standardized mounting points for external covers, hard stops and other components. What began as a way to attach covers without modifying the structure underneath ended up making the leg noticeably stiffer than the previous design.

The shells are now octagonal. The flat faces give better contact with the parts they mount to and make it easier to screw components in.

This is the V1.5 half leg during a gravity test.

<video autoplay loop muted playsinline preload="metadata" poster="/videos/leg-gravity-test-poster.jpg" class="mx-auto w-full max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The V1.5 half leg with black actuator shells on the test stand, filmed during a gravity test">
  <source src="/videos/leg-gravity-test.mp4" type="video/mp4" />
</video>

![The V1.5 leg partially assembled on the test stand, with the black octagonal shells around the actuators](./v15-partially-assembled.jpg)

This is the full leg on the test stand, along with a short clip of it swinging from the hip.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![The full orange leg hanging from the test stand, from the hip down to the foot](./full-leg.jpg)

<video autoplay loop muted playsinline preload="metadata" poster="/videos/leg-swing-poster.jpg" class="mt-[1.25em] w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The full leg swinging forward and back on the test stand">
  <source src="/videos/leg-swing.mp4" type="video/mp4" />
</video>

</div>

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![CAD render of the full V1.5 leg](./cad-full-leg.jpg)

![CAD of one of the shells that wraps around an actuator](./shell-cad.jpg)

</div>

- **Height:** About 4 ft
- **Joints:** Same joints as the Unitree H1 leg
- **Actuators:** 6 RobStride motors: 2 RS02s for the foot, 2 RS03s in the leg, and 2 RS04s for the knee and hip rotation
- **Sensors:** Just the encoders built into the actuators
- **Frame:** 3D printed in PETG-CF and PLA+, with aluminum extrusions so the leg height and stiffness can be adjusted

## Control

I wrote the control code in Rust. It runs the motors in MIT control mode and communicates with them through RobStride's USB to CAN adapter.

## Testing

Early on, I needed a more stable setup for testing. Rather than buying a test rig, I repurposed my younger brother's bike stand, designed a 3D-printed balancing piece for it, and used a gym weight as a counterweight.

On the stand, I tested the leg moving through several motions, as well as a fast kick using a single motor.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

<video autoplay loop muted playsinline preload="metadata" poster="/videos/leg-multi-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The full orange leg on the test stand moving at the hip, knee and ankle">
  <source src="/videos/leg-multi.mp4" type="video/mp4" />
</video>

<video autoplay loop muted playsinline preload="metadata" poster="/videos/leg-fast-kick-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The foot kicking a soccer ball, driven by a single motor">
  <source src="/videos/leg-fast-kick.mp4" type="video/mp4" />
</video>

</div>

## What went wrong

The first break was the V1 shell. The V2 shells are much stronger.

![The broken shell, with the printed layers torn apart along one side](./broken-shell.jpg)

The second break happened during a hard movement, when the nut block split in two because its geometry lacked the reinforcement to resist bending. Despite this failure, the shells stayed intact. The break encouraged me to reconsider how forces are distributed through the leg and how individual parts can be reinforced without adding unnecessary weight.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![The nut block that split, still bolted to the extrusion, with the broken edge on the bracket next to it](./broken-connector.jpg)

![A closer look at the nut block where the parts came apart](./broken-connector-closeup.jpg)

</div>

## What's next

The next version incorporates sheet metal to improve the leg's rigidity while reducing its weight.
