---
title: LeRobot Arms
summary: LeRobot SO-101 arms I built to learn imitation learning, training an ACT policy to pick up a Lego brick and drop it into a bowl.
date: 2025-03-01
status: done
tags: [robotics, machine-learning, lerobot, 3d-printing]
cover: ./arm-grabbing-bottle.jpg
coverAlt: An orange SO-101 arm reaching across a table and grabbing a small bottle
coverVideo: /videos/lerobot-arm-pick.mp4
featured: false
---

## Overview

These are LeRobot SO-101 arms, a cheap, open-source entry point into robotics at around $100 per arm. Because the project was new and open source, there were a few hiccups, but the members of the LeRobot Discord were extremely helpful and software issues were usually fixed quickly.

## Build

- **Arms:** LeRobot SO-101, 3D printed
- **Servos:** Feetech STS3215, the upgraded 12V versions (5V versions are also available)
- **Cameras:** 2, one mounted on the claw and one on a fan about a foot from the table for a landscape view

Here is one of the arms picking up a bottle and setting it down on a coaster.

<video autoplay loop muted playsinline preload="metadata" poster="/videos/lerobot-arm-pick-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="An orange SO-101 arm reaching across the table, picking up a small bottle and placing it on a coaster">
  <source src="/videos/lerobot-arm-pick.mp4" type="video/mp4" />
</video>

## Imitation learning

The task I chose was to pick up a yellow Lego brick and place it into a bowl. I knew before starting that color choice mattered, since a lack of contrast can cause problems, so I picked a bright color that stood out against the dark table.

I recorded 50 episodes to start, but the camera kept timing out in the middle of recordings. Lowering the camera quality made it happen less often, and when a crash did happen, I reran the command with the resume flag so that no data was lost.

To record an episode, I moved the leader arm, and the follower arm copied it. After recording, I could replay each episode from the camera's point of view in Rerun.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

<video autoplay loop muted playsinline preload="metadata" poster="/videos/arms-teleop-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The leader arm on the left of the table and the follower arm on the right picking up the yellow brick near the bowl"><source src="/videos/arms-teleop.mp4" type="video/mp4" /></video>

![A recorded episode open in Rerun, showing the camera view of the arm reaching toward the yellow brick next to the bowl](./rerun-episode.jpg)

</div>

I trained an ACT policy on those 50 episodes, and the results were mixed. The arm got close to the brick but kept returning to its resting position and trying again.

<video autoplay loop muted playsinline preload="metadata" poster="/videos/arms-brick-run-poster.jpg" class="mx-auto w-full max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The SO-101 arm reaching toward the yellow brick next to the bowl on the dark table, then pulling back and trying again"><source src="/videos/arms-brick-run.mp4" type="video/mp4" /></video>

I realized my mistake was that I had recorded myself moving the arm back to the resting position in every episode. The shadows on the table were also large, so I added contrast by placing a white sheet over the table and adding more lighting.

After those changes, I recorded 100 new episodes and trained the policy again. This time there was a clear improvement: the arm got within a few inches of the brick, off in only one direction, and moved toward the bowl to drop it.

Recording episodes by hand was time-consuming, and if imitation learning could not fully handle a task this simple, I do not think it would be the best approach for more complex ones.

I later used these arms on my [LeRobot humanoid](/projects/lerobot-humanoid/).
