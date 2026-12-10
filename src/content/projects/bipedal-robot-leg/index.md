---
title: Bipedal Robot Leg
summary: The leg for my humanoid robot, from a modified LeRobot SO-101 arm to roughly 14 major iterations of my own design.
date: 2026-06-01
status: in-progress
tags: [robotics, 3d-printing, actuators]
cover: ./cover-collage.jpg
coverAlt: The orange robot leg on its test stand next to the full CAD model of the leg
featured: true
pinned: true
---

## Overview

This leg is part of a bigger project. The full robot I want to build is a humanoid with a tail, inspired by Shin Godzilla's fifth form. I've gone through roughly 14 major iterations of this leg, not counting the SO-101 leg, and I'm currently on version 1.5.

## Where it started

Before this leg, back in summer 2025, I made a leg from a modified LeRobot SO-101 arm, using the 12V Feetech STS3215 servos. I had seen other designs online but went a different direction by reversing the mounting of the 3D printed piece on the 2nd and 5th servos. That gave the knee a mechanical lock, so the leg can stand without bending the other way or needing the servo to hold torque the whole time.

For the foot, I took the handle from the leader arm, imported the STEP file and widened it so it presses against the inside of a shoe and holds itself in. Once the leg was done I ran some movement tests, including a walking motion and kicking a ball.

## Version 1.5

I started the current leg in summer 2026. It uses RobStride actuators, and for V1.5 I made modular shells that wrap around them, with built-in nut pockets and standard mounting points for external covers, hard stops and other parts. It started as a way to attach covers without changing the structure underneath, but it ended up making the leg noticeably stiffer than the previous design.

The shells are octagonal now, which gives them flat faces for better contact with the parts they mount to and makes it easier to screw things in.

![The V1.5 leg partially assembled on the test stand, with the black octagonal shells around the actuators](./v15-partially-assembled.jpg)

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

I wrote the control code in Rust. It runs the motors in MIT control mode and talks to them through RobStride's USB to CAN adapter.

## Testing

I needed a more stable setup to test on, so instead of buying a test rig I used my younger brother's bike stand with a 3D printed balancing piece and a gym weight as a counterweight.

## What went wrong

The first break was the V1 shell breaking. The V2 shells are way stronger.

![The broken shell, with the printed layers torn apart along one side](./broken-shell.jpg)

The second break was a structural connector splitting in two during a hard movement, because it didn't have enough reinforcement to resist bending. The shells stayed intact this time, but it made me rethink how forces go through the leg and how to reinforce parts without adding a lot of weight.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![The connector that split, still bolted to the extrusion, with the broken edge on the bracket next to it](./broken-connector.jpg)

![A closer look at the connector area where the parts came apart](./broken-connector-closeup.jpg)

</div>

## What's next

The next version uses sheet metal to make the leg more rigid while cutting weight.
