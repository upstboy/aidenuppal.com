---
title: Open Duck Mini build recap
summary: How the build went and the problems I ran into along the way, from charging to the switches to a failing SD card.
date: 2026-12-10
tags: [robotics, raspberry-pi, open-duck]
project: open-duck-mini
---

The assembly went pretty well, but I had a few problems along the way.

## Charging

At first it wasn't charging properly, so it was dying really fast and powering off. It turns out you can only charge it with a USB-C to USB-A charger, not USB-C to USB-C.

## The switches

The switches weren't working initially. It was mainly a wiring problem, but I had to do some debugging to make sure. It helped me realize how important the switches actually are for it to walk properly, and that's something I can take inspiration from for my own builds.

## The SD card

My SD card started failing at one point, so I had to swap it out. I learned that's not easy to do on this robot, so I made a mod for it: a back head that mounts the Raspberry Pi with external cable management for the big cables. It keeps the camera cable in easily, and you can run HDMI too.

## Next

Learning basic MuJoCo so I can train it to do a different movement, and adding an RPLIDAR C1 lidar sensor.
