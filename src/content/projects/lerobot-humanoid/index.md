---
title: LeRobot Humanoid
summary: My first humanoid prototype, built from LeRobot SO-101 arms, modified SO-101 legs and an off-the-shelf bin as the torso.
date: 2025-06-01
status: done
tags: [robotics, lerobot, humanoid, 3d-printing]
cover: ./cover-collage.jpg
coverAlt: The humanoid prototype with a blue bin as its body standing in sneakers, next to a clip of one of its legs kicking a basketball
coverVideo: /videos/humanoid-cover.mp4 # photo next to the leg kick clip
featured: false
---

## Overview

During the summer of 2025, I built my first humanoid prototype from LeRobot parts. The arms are the same SO-101 arms I used for [imitation learning](/projects/lerobot-arms/), and the legs are based on the SO-101 design with a few modifications. Every limb uses the upgraded 12V Feetech STS3215 servos.

## Legs

Rather than copying the leg designs I had seen online, I reversed the mounting of the 3D printed piece on the 2nd and 5th servos. This gave the knee a mechanical lock, which allows the leg to stand without bending the other way or requiring the servo to hold torque the entire time. For the foot, I imported the STEP file for the leader arm's handle and widened it so that it presses against the inside of a shoe and holds itself in place. The leg is covered in more detail on the [bipedal robot leg](/projects/bipedal-robot-leg/) page, since it is where that project started.

## Body

I could have 3D printed a torso, but aside from a sleeker look there would have been little advantage. Instead, I used an off-the-shelf rectangular bin. Because it is injection molded, it is stronger than a printed part and barely stretches under the pull of the arms. To give it some personality, I measured the body and put a SpongeBob shirt on it.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![The humanoid prototype with a blue bin as its body, SO-101 arms and legs, standing in sneakers](./humanoid-bin-body.jpg)

![The same humanoid prototype wearing a SpongeBob shirt over the bin](./humanoid-spongebob.jpg)

</div>

Here I am with the finished prototype.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![Me kneeling next to the humanoid in its SpongeBob shirt, with the laptop that controls it on the floor](./humanoid-with-me.jpg)

![Me giving a thumbs up next to the humanoid, with one of its arms raised behind my shoulder](./humanoid-thumbs-up.jpg)

</div>

## Control

For record and replay and teleoperation, I used phosphobot's software. I ran into temperature read errors when using both arms at once, even though Feetech's own software could read the temperatures, so I had to split control, with one arm running on a MacBook and the other on my PC. Recording demos for the legs was much simpler.

## What I learned

While experimenting with the legs, I noticed that phosphobot refuses to run unless every motor is connected, even though record and replay should work with whatever servos are present. A real robot should not stop completely because a single motor fails. This made me realize how important it is for a robot to keep working toward its objective, even after it has been damaged.
