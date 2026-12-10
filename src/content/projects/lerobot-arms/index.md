---
title: LeRobot Arms
summary: LeRobot SO-101 arms I used to learn imitation learning, and later as the arms on my first humanoid prototype.
date: 2025-06-01
status: done
tags: [robotics, machine-learning, lerobot, 3d-printing]
cover: ./arm-grabbing-bottle.jpg
coverAlt: An orange SO-101 arm reaching across a table and grabbing a small bottle
featured: false
---

## Overview

These are LeRobot SO-101 arms, a cheap, open-source entry point into robotics at around $100 per arm. Because the project was new and open source, there were a few hiccups, but the members of the LeRobot Discord were extremely helpful and software issues were usually fixed quickly.

## Build

- **Arms:** LeRobot SO-101, 3D printed
- **Servos:** Feetech STS3215, the upgraded 12V versions (5V versions are also available)
- **Cameras:** 2, one mounted on the claw and one on a fan about a foot from the table for a landscape view

## Imitation learning

The task I chose was to pick up a yellow Lego brick and place it into a bowl. I knew before starting that color choice mattered, since a lack of contrast can cause problems, so I picked a bright color that stood out against the dark table.

I recorded 50 episodes to start, but the camera kept timing out in the middle of recordings. Lowering the camera quality made it happen less often, and when a crash did happen, I reran the command with the resume flag so that no data was lost.

I trained an ACT policy on those 50 episodes, and the results were mixed. The arm got close to the brick but kept returning to its resting position and trying again. I realized my mistake was that I had recorded myself moving the arm back to the resting position in every episode. The shadows on the table were also large, so I added contrast by placing a white sheet over the table and adding more lighting.

After those changes, I recorded 100 new episodes and trained the policy again. This time there was a clear improvement: the arm got within a few inches of the brick, off in only one direction, and moved toward the bowl to drop it.

Recording episodes by hand was time-consuming, and if imitation learning could not fully handle a task this simple, I do not think it would be the best approach for more complex ones.

## Humanoid prototype

After that, I used the arms on my first humanoid prototype, with legs based on the same SO-101 design. Rather than 3D printing a torso, I used an off-the-shelf rectangular bin. Because it is injection molded, it is stronger than a printed part and barely stretches under the pull of the arms. To give it some personality, I put a SpongeBob shirt on it.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![The humanoid prototype with a blue bin as its body, SO-101 arms and legs, standing in sneakers](./humanoid-bin-body.jpg)

![The same humanoid prototype wearing a SpongeBob shirt over the bin](./humanoid-spongebob.jpg)

</div>

For record and replay and teleoperation, I used phosphobot's software. I ran into temperature read errors when using both arms at once, even though Feetech's own software could read the temperatures, so I had to split control, with one arm running on a MacBook and the other on my PC.

While experimenting with the legs, I noticed that phosphobot refuses to run unless every motor is connected, even though record and replay should work with whatever servos are present. A real robot should not stop completely because a single motor fails. This made me realize how important it is for a robot to keep working toward its objective, even after it has been damaged.
