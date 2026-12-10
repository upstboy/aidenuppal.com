---
title: Open Duck Mini build recap
summary: How the build went and the problems I ran into along the way, from charging to the switches to a failing SD card.
date: 2026-12-10
tags: [robotics, raspberry-pi, open-duck]
project: open-duck-mini
---

Overall, the assembly went well, but I ran into a few problems along the way.

## Charging

At first, the robot was not charging properly, so it would die quickly and power off. It turned out that it can only be charged with a USB-C to USB-A charger, not USB-C to USB-C.

## The switches

The switches did not work initially. The cause was mainly a wiring problem, but I had to do some debugging to confirm it. This helped me realize how important those switches are for the robot to walk properly, which is something I can take inspiration from in my own builds.

## The SD card

At one point my SD card started failing, so I had to replace it. I learned that swapping the SD card is not easy on this robot, so I designed a mod for it: a back head that mounts the Raspberry Pi with external cable management for the larger cables. It keeps the camera cable in place and leaves room to run an HDMI cable as well.

## Next

My next steps are learning basic MuJoCo so that I can train the robot to do a different movement, and adding an RPLIDAR C1 lidar sensor.
