---
title: Knee Exoskeleton
summary: A partial-assist knee exoskeleton powered by two RobStride RS03 actuators, designed to be open source, parametric and mostly 3D printed.
date: 2026-08-23
status: in-progress
tags: [robotics, exoskeleton, actuators, 3d-printing]
cover: ./cover-collage.jpg
coverAlt: The first exoskeleton prototype, with green printed cuffs above and below the knee actuator, next to the dashboard replaying a simulated walk with knee torque and knee angle charts
coverVideo: /videos/exo-cover.mp4 # prototype photo next to the dashboard replaying a simulated walk
featured: false
order: 2
---

## Overview

This is a knee exoskeleton that assists both knees, with one RobStride RS03 actuator at each knee. It is a partial-assist device, which means it shares the load with the wearer's own muscles rather than replacing them. I am designing it to be open source, parametric so that parts can be resized to fit a specific person, and mostly 3D printed. I am also building it as my science fair project.

## First prototype

The first prototype is now built. One printed cuff wraps around the thigh and another wraps around the calf, with the RS03 held between them at the knee in a printed mount. The actuator turns the calf cuff directly through a printed link, while hard stops on the mount limit how far that link can rotate. Both cuffs have slots along their edges for the straps.

I have now worn the prototype on my own leg, although I have not done any official testing with it yet.

![Me sitting down with the exoskeleton strapped to my leg, with the thigh cuff above the knee, the actuator at the side of the knee and the calf cuff below it](./worn.jpg)

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![The assembled prototype standing on a bed, with the large thigh cuff at the top, the black RS03 actuator at the knee and the smaller cuff at the bottom](./first-prototype.jpg)

![The printed mount around the RS03 without the link attached, with the metal output face of the actuator showing](./actuator-mount.jpg)

</div>

## Goals

I set two measurable goals for the exoskeleton. The first is to remove at least 30 percent of the effort at the knee on every movement, including walking, stairs, ramps, sitting down, standing up, squats and lunges. The second is for the exoskeleton to understand what the wearer is doing and help at the right moment, with at least 95 percent of its activations counted as successful. An activation only counts if the help arrives on time, pushes in the right direction, is strong enough without being too strong, and is released quickly once the knee no longer needs it.

## Sensors

Each leg only has the sensors that commercial knee exoskeletons use: the encoder and torque estimate built into the RS03, and one IMU strapped to the thigh. There is no foot sensor, so the controller has to estimate which foot is on the ground, and how much weight it carries, from the motion of both legs.

## Simulation

Before any testing on a person, the controller is developed and tested in a simulator. The simulator plays back different movements, scores the controller against both goals and injects faults such as dropped CAN messages, frozen sensors and overheating motors to check that the exoskeleton fails safely. The control code itself never talks to hardware directly, so switching from the simulator to the real motors is a configuration change rather than a rewrite.

This recording is from the dashboard I use to monitor the project. It replays simulated walking, stair climbing and standing up from a chair. The stick figure shows the leg, and the table next to it shows whether each foot is on the ground, the controller's guess, the knee angle, the torque the knee needs, the torque the motor gives and how much the muscle load changes. The charts below show the same torques and knee angle over the whole movement.

<video autoplay loop muted playsinline preload="metadata" poster="/videos/exo-dashboard-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The exoskeleton dashboard replaying simulated walking, stair climbing and standing up, with live readings of knee angle, needed torque and motor torque, and charts of torque over time">
  <source src="/videos/exo-dashboard.mp4" type="video/mp4" />
</video>

## Test bench

To test the actuator by hand, I mounted an RS03 on the same bike stand I use for the robot leg, with a 3D printed mount and a lever arm attached to aluminum extrusion. End stops limit the arm to 119 degrees of travel, and the torque is capped in software well below the motor's peak. The bench test is set up so that the motor pushes in whichever direction I move the lever, which will let me measure how quickly the assistance starts and stops before testing the exoskeleton on a person.

![The RS03 test bench on the bike stand, with the green printed mount and lever arm and a 48V power supply clamped beside it](./rs03-test-bench.jpg)

## What went wrong

The first break was one of the hard stops. The V1 hard stops used a screw threaded into a spacer, but a single screw was very weak and could bend easily. For V2, I used multiple screws for each hard stop and printed the part with 10 walls around them, which made it much stronger and more robust.

The second break was the link between the motor and the calf cuff, which snapped straight across just below the motor. Despite this failure, the V2 hard stops, which are the black parts in the second photo, stayed in place.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![The broken hard stop, with a bare bolt and cracked plastic where the post used to be, the other post still standing and the snapped piece lying behind the mount](./broken-hard-stop.jpg)

![The snapped link, with the calf cuff on the left and the stub still bolted to the motor on the right, next to the black V2 hard stops](./snapped-link.jpg)

</div>

To fix the link, I first made it twice as thick. I then split it into two pieces that are held together with screws, so that it is easy to swap if it ever breaks again, although I do not expect it to. I also added chamfers to help it resist bending.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![CAD of the redesigned link and calf cuff from the outside, with four screws holding the two pieces of the link together](./link-v2-outside.png)

![CAD of the redesigned link and calf cuff from the inside, with the chamfers where the link changes width](./link-v2-inside.png)

</div>

## Safety

The motors switch themselves off if they stop receiving commands, the software limits torque, speed and joint angle, and any fault ramps the assistance down to zero. A hardware emergency stop that physically cuts motor power is required whenever someone wears it. An unpowered RS03 can be back-driven, so the knee goes limp rather than locking, which means the wearer must always be able to stand without assistance.
