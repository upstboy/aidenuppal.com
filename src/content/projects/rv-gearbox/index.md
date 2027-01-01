---
title: 40:1 RV Gearbox
summary: A 3D printed rotary vector gearbox that uses a planetary stage to drive a cycloidal stage, giving a 40:1 reduction in a compact package.
date: 2026-05-01
status: done
tags: [3d-printing, gearbox, mechanical, actuators]
cover: ./gearbox-top.jpg
coverAlt: The black 3D printed RV gearbox from above, its long output arm slowly sweeping across the floor
coverVideo: /videos/rv-gearbox-cover.mp4
featured: false
order: 3
---

## Overview

A rotary vector (RV) gearbox is a type of speed reducer that combines two stages of reduction in one compact housing. In the first stage, a central sun gear on the motor shaft drives several planet gears, like a planetary gearbox. Each planet gear turns an eccentric crankshaft, and in the second stage, those crankshafts move one or more cycloidal discs in a small circle. As each disc wobbles, its lobes roll around a ring of pins, and the disc slowly rotates in the opposite direction, which turns the output. Because the load is shared across many lobes and pins at once, RV gearboxes can reach high reduction ratios while staying stiff, having very little backlash and handling shock loads well. This is why they are commonly used in the joints of industrial robot arms.

In mine, the planetary stage and cycloidal stage together give a 40:1 reduction ratio in a small form factor. Everything is 3D printed except for the bearings and a set of small metal balls.

## Version 1

The first version worked, but it made a clicking sound as it rotated. Unmute the video to hear it.

<video autoplay loop muted playsinline controls preload="metadata" poster="/videos/rv-gearbox-v1-poster.jpg" class="mx-auto w-full max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The first version of the gearbox turning on the floor, with its output moving up and down as it clicks">
  <source src="/videos/rv-gearbox-v1.mp4" type="video/mp4" />
</video>

## Fixed version

I fixed the clicking in the final version by adding small metal balls, and it now rotates much more cleanly.

<video autoplay loop muted playsinline controls preload="metadata" poster="/videos/rv-gearbox-poster.jpg" class="mx-auto w-full max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="The fixed gearbox from above, its output arm sweeping smoothly across the floor">
  <source src="/videos/rv-gearbox.mp4" type="video/mp4" />
</video>

Both versions are also on my YouTube channel: the [first version](https://youtube.com/shorts/zBNAvsbA4L0) and the [fixed version](https://youtube.com/shorts/4dVmOQibcVo).
