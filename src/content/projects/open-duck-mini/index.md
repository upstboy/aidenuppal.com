---
title: Open Duck Mini
summary: A small open-source bipedal walking robot running on a Raspberry Pi Zero 2 W.
date: 2026-09-01
status: in-progress
tags: [robotics, raspberry-pi, 3d-printing]
cover: ./cover-collage.jpg
coverAlt: The Open Duck Mini robot standing on a desk, next to a clip of it walking across a wood floor
coverVideo: /videos/duck-cover.mp4 # photo next to the walking clip
repo: https://github.com/apirrone/Open_Duck_Mini
featured: true
order: 3
---

## Overview

The Open Duck Mini is a miniature BDX Droid. I built one to learn more about the electronics inside a walking robot, along with the software that actually allows it to walk.

## Hardware

- **Compute:** Raspberry Pi Zero 2 W
- **Actuators:** 14 Feetech STS3215 servos
- **Power:** 2 18650 batteries
- **Frame:** 3D printed in PLA, with TPU soles
- **Height:** About 42 cm (around 1.4 ft) with the legs extended

## Software

To get it walking, I connected the Raspberry Pi to tnkr.ai and ran the calibration scripts through the website. Once the servos were calibrated, I ran a pretrained walking policy and the robot was able to walk.

Here it is walking across the floor with the pretrained policy.

<video autoplay loop muted playsinline preload="metadata" poster="/videos/duck-walk-poster.jpg" class="mx-auto w-full max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The Open Duck Mini walking away across a wood floor and turning"><source src="/videos/duck-walk.mp4" type="video/mp4" /></video>

## Status

The robot is walking. My next step is to learn MuJoCo so that I can train it to do a different movement rather than relying only on the pretrained policy.

## What's next

- Learn basic MuJoCo
- Add an RPLIDAR C1 lidar sensor
