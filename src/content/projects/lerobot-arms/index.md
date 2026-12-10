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

These are LeRobot SO-101 arms, a cheap, open-source entry point into robotics at around $100 per arm. Being new and open source, there were a few hiccups, but the LeRobot members on the Discord were all really helpful and software issues got fixed quickly.

## Build

- **Arms:** LeRobot SO-101, 3D printed
- **Servos:** Feetech STS3215, the upgraded 12V versions (5V versions are also available)
- **Cameras:** 2, one mounted on the claw and one on a fan about a foot from the table for a landscape view

## Imitation learning

The task I chose was to pick up a yellow Lego brick and put it into a bowl. I knew color choice was important, since a lack of contrast can cause problems, so I picked a bright color that stood out against the dark table.

I recorded 50 episodes to start but had problems with the camera timing out in the middle. Lowering the camera quality helped it happen less, and if a crash did happen I would rerun the command with the resume flag to keep going without losing any data.

I trained an ACT policy on those 50 episodes and the results were mixed. The arm got close to the brick but kept going back to its resting position and trying again. My mistake was that I had left myself moving the arm into the resting position in the recordings. The shadows were also pretty big, so I added more contrast by putting a white sheet over the table and adding more lighting.

After that I recorded 100 new episodes and trained again. This time there was a clear improvement. The arm got within a few inches of the brick, only off in one direction, and moved toward the bowl to drop it.

Recording episodes was a time-consuming process, and if imitation learning couldn't fully handle a task this simple, I don't think it would be the best approach for more complex ones.

## Humanoid prototype

After that I used the arms on my first humanoid prototype, with legs based on the same SO-101 design. For the body I used an off-the-shelf rectangular bin instead of printing a torso. Since it's injection molded, it's stronger and barely stretches under the pull of the arms. To give it some personality I put a SpongeBob shirt on it.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![The humanoid prototype with a blue bin as its body, SO-101 arms and legs, standing in sneakers](./humanoid-bin-body.jpg)

![The same humanoid prototype wearing a SpongeBob shirt over the bin](./humanoid-spongebob.jpg)

</div>

For record and replay and teleoperation I used phosphobot's software. I ran into temperature read errors when using both arms at once, even though Feetech's own software could read the temperatures, so I had to split control with one arm on a MacBook and the other on my PC.

Something I noticed was that phosphobot needs every motor to be connected or it won't work at all, even though record and replay should be able to work with whatever servos are there. A real robot shouldn't completely stop because one motor breaks. It made me realize how important it is for a robot to keep working toward its goal even after damage.

