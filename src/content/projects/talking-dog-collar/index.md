---
title: Talking Dog Collar
summary: A Raspberry Pi collar that watches what my dog is doing and speaks for him, using GPT-4o to turn what the camera sees into things a dog would say.
date: 2024-07-09
status: done
tags: [raspberry-pi, ai, python]
cover: ./cover-collage.jpg
coverAlt: My golden retriever looking at a road closed sign, next to a clip of the collar talking on a walk
coverVideo: /videos/collar-cover.mp4 # photo next to the walk clip
repo: https://github.com/upstboy/Talking-Dog-Collar
featured: false
---

## Overview

The idea for this project came from a walk with my dad and our dog. We ran into my friend's mom, and when my dog rushed toward her to say hello, she got scared, stepped back and fell. Many people are afraid of dogs because they do not understand what the dog is thinking, so I wanted to build something that could tell them.

The collar uses a camera to watch what the dog is doing and what is around him. An AI model then writes what he would probably say, such as "I'm so happy to see you!", and a speaker on the collar says it out loud.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![My dog standing at the back of the car, waiting to get in](./dog-by-car.jpg)

![My dog walking on a gravel path on a leash](./walk.jpg)

</div>

## Hardware

- **Compute:** Raspberry Pi Zero 2 W running Raspberry Pi OS Lite to save RAM
- **Camera:** Raspberry Pi Camera 2
- **Speaker:** A small coin-sized speaker
- **Power:** Battery pack
- **Collar:** A soft, standard dog collar so it wouldn't bother him

## Software

The software is written in Python. Frames from the camera are sent to GPT-4o, which writes a short line in the dog's voice, and OpenAI's text to speech turns that line into audio for the speaker. The collar also keeps a small memory of what it has already seen so that the dog's voice stays consistent.

![Diagram of how the collar works: the Raspberry Pi gets video from the camera, sends frames to GPT-4o for a description and a reply, then sends the reply to OpenAI's text to speech and plays it through the speaker](./system-diagram.jpg)

The hardest problem was latency. While one frame is being processed, more frames keep arriving, and ignoring them would mean missing what was actually happening. To solve this, I built a dynamic frame buffer. It adjusts its size based on the frame rate and processing time, compares the incoming frames to find the one that changed the most, and only processes a frame if the difference passes a threshold. This allows the dog to react to what just happened rather than something from a few seconds earlier.

## What went wrong

At first, the AI sounded far too formal. Dogs do not say things like "I am currently experiencing excitement," so I wrote a custom prompt that produced more natural, enthusiastic lines.

The camera was the other challenge. My dog is a large golden retriever, and his fur kept getting in the way. A single camera on the collar also could not see much once he moved from sitting to walking. I solved this by moving the Pi and camera to the person walking him while keeping the speaker on the collar, which preserved the illusion that the dog was the one talking.

## Results

When I tested the collar in public, people who were nervous at first became much more comfortable once they heard lines like "I'm just excited to see you!" My friend's mom even laughed when she heard it.

In this clip from the demo, the collar talks as my dog waits by the car and then goes on a walk. Unmute it to hear the collar.

<video autoplay loop muted playsinline controls preload="metadata" poster="/videos/collar-walk-poster.jpg" class="mx-auto w-full max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="My dog waiting at the car and then walking on a gravel path while the collar speaks">
  <source src="/videos/collar-walk.mp4" type="video/mp4" />
</video>

These are some of the things it said on our walks:

- "Oh this is the best, keep those belly rubs coming!"
- "Looks like we're getting ready for a car ride, my favorite!"
- "The road is closed ahead, but that won't stop us. Let's find a different path!"

There is a [demo video](https://youtu.be/tnA5LipYwO4) and a [short paper](https://github.com/upstboy/Talking-Dog-Collar/blob/main/TalkingDogCollar_Paper.pdf) I wrote about the project.
