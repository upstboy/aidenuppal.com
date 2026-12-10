---
title: Open Duck Mini
summary: A small open-source bipedal walking robot running on a Raspberry Pi Zero 2 W.
date: 2026-09-01
status: in-progress
tags: [robotics, raspberry-pi, 3d-printing]
cover: ./OpenDuckMini.jpg
coverAlt: The Open Duck Mini robot standing on a desk, head tilted
coverPosition: center 30% # which part of the tall photo the landscape crop keeps
repo: https://github.com/apirrone/Open_Duck_Mini
featured: true
---

## Overview

The Open Duck Mini is a miniature BDX Droid. I built one to learn more about the electronics in a robot along with the software that allows it to walk.

## Hardware

- **Compute:** Raspberry Pi Zero 2 W
- **Actuators:** 14 Feetech STS3215 servos
- **Power:** 2 18650 batteries
- **Frame:** 3D printed in PLA, with TPU soles
- **Height:** About 42 cm (around 1.4 ft) with the legs extended

## Software

I connected the Raspberry Pi to tnkr.ai and ran the calibration scripts through the website. After that I ran a pretrained walking policy and got it walking.

## Status

Got the robot walking, next step is to learn some MuJoCo and train it to do a different movement.

## What's next

- Learn basic MuJoCo
- Add an RPLIDAR C1 lidar sensor
