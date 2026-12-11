---
title: LeRobot Humanoid
summary: My first humanoid prototype, built from LeRobot SO-101 arms, modified SO-101 legs and an off-the-shelf bin as the torso.
date: 2025-06-01
status: done
tags: [robotics, lerobot, humanoid, 3d-printing]
cover: ./cover-collage.jpg
coverAlt: The humanoid prototype with a blue bin as its body standing in sneakers, next to a clip of its arms moving while it wears a SpongeBob shirt
coverVideo: /videos/humanoid-cover.mp4 # photo next to the arms clip
featured: false
---

## Overview

During the summer of 2025, I built my first humanoid prototype from LeRobot parts. The arms are the same SO-101 arms I used for [imitation learning](/projects/lerobot-arms/), and the legs are based on the SO-101 design with a few modifications. Every limb uses the upgraded 12V Feetech STS3215 servos.

## Legs

Rather than copying the leg designs I had seen online, I reversed the mounting of the 3D printed piece on the 2nd and 5th servos. This gave the knee a mechanical lock, which allows the leg to stand without bending the other way or requiring the servo to hold torque the entire time. For the foot, I imported the STEP file for the leader arm's handle and widened it so that it presses against the inside of a shoe and holds itself in place. Here is the printed foot, and the leg moving on a stand with it attached.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![The SO-101 based leg on a desk with its 3D printed foot, a widened version of the leader arm's handle, printed in green](./printed-foot.jpg)

<video autoplay loop muted playsinline preload="metadata" poster="/videos/so101-leg-green-foot-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The SO-101 based leg hanging from a desk clamp and moving with the green printed foot attached"><source src="/videos/so101-leg-green-foot.mp4" type="video/mp4" /></video>

</div>

Once the leg was complete, I ran movement tests, including a walking motion and kicking a ball.

<div class="grid gap-4 sm:grid-cols-3 sm:items-start">

<video autoplay loop muted playsinline preload="metadata" poster="/videos/so101-leg-walk-motion-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The SO-101 based leg in a sneaker, hanging from a desk and stepping through a walking motion"><source src="/videos/so101-leg-walk-motion.mp4" type="video/mp4" /></video>

<video autoplay loop muted playsinline preload="metadata" poster="/videos/so101-leg-ball-kick-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The SO-101 based leg in a sneaker kicking a basketball across the carpet"><source src="/videos/so101-leg-ball-kick.mp4" type="video/mp4" /></video>

<video autoplay loop muted playsinline preload="metadata" poster="/videos/so101-leg-fast-kick-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The SO-101 based leg swinging its sneaker through a fast kick"><source src="/videos/so101-leg-fast-kick.mp4" type="video/mp4" /></video>

</div>

This leg was the starting point for my [bipedal robot leg](/projects/bipedal-robot-leg/) project.

## Body

I could have 3D printed a torso, but aside from a sleeker look there would have been little advantage. Instead, I used an off-the-shelf rectangular bin. Because it is injection molded, it is stronger than a printed part and barely stretches under the pull of the arms. To give it some personality, I measured the body and put a SpongeBob shirt on it.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![The humanoid prototype with a blue bin as its body, SO-101 arms and legs, standing in sneakers](./humanoid-bin-body.jpg)

![The same humanoid prototype wearing a SpongeBob shirt over the bin](./humanoid-spongebob.jpg)

</div>

These clips show the arms moving with the shirt on, and one arm moving while the body lies on the floor.

<div class="grid gap-4 sm:grid-cols-3 sm:items-start">

<video autoplay loop muted playsinline preload="metadata" poster="/videos/humanoid-arms-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The humanoid in its SpongeBob shirt moving both arms on a desk, with a snack held in one claw"><source src="/videos/humanoid-arms.mp4" type="video/mp4" /></video>

<video autoplay loop muted playsinline preload="metadata" poster="/videos/humanoid-arm-reach-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="One of the humanoid's arms reaching across the desk while it wears the SpongeBob shirt"><source src="/videos/humanoid-arm-reach.mp4" type="video/mp4" /></video>

<video autoplay loop muted playsinline preload="metadata" poster="/videos/humanoid-arm-floor-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The blue bin body lying on the carpet while one of its arms moves its claw"><source src="/videos/humanoid-arm-floor.mp4" type="video/mp4" /></video>

</div>

The body on the floor, with the legs and arms attached.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![The humanoid lying on the carpet with its blue bin body tipped over, its legs in sneakers stretched out to one side](./humanoid-floor-side.jpg)

![The humanoid lying on its back on the carpet, seen from above, with both legs in sneakers and both arms attached to the blue bin](./humanoid-floor-top.jpg)

</div>

Another version used a clear bin as the torso, with an Ohbot head mounted on top.

![The humanoid torso made from a clear bin, with an Ohbot head on top and an orange SO-101 arm on each side](./humanoid-clear-bin.jpg)

Here I am with the finished prototype.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![Me kneeling next to the humanoid in its SpongeBob shirt, with the laptop that controls it on the floor](./humanoid-with-me.jpg)

![Me giving a thumbs up next to the humanoid, with one of its arms raised behind my shoulder](./humanoid-thumbs-up.jpg)

</div>

## Control

For record and replay and teleoperation, I used phosphobot's software. I ran into temperature read errors when using both arms at once, even though Feetech's own software could read the temperatures, so I had to split control, with one arm running on a MacBook and the other on my PC. Recording demos for the legs was much simpler.

## What I learned

While experimenting with the legs, I noticed that phosphobot refuses to run unless every motor is connected, even though record and replay should work with whatever servos are present. A real robot should not stop completely because a single motor fails. This made me realize how important it is for a robot to keep working toward its objective, even after it has been damaged.
