---
title: Talking Dog Collar
summary: A Raspberry Pi collar that watches what my dog is doing and speaks for him, using GPT-4o to turn what the camera sees into things a dog would say.
date: 2024-07-01
status: done
tags: [raspberry-pi, ai, python]
cover: ./road-closed.jpg
coverAlt: My golden retriever on a leash, looking at a road closed sign on a walk
coverPosition: center 60%
repo: https://github.com/upstboy/Talking-Dog-Collar
featured: false
---

## Overview

The idea came from a walk with my dad and our dog. We ran into my friend's mom, and when my dog rushed toward her to say hi she got scared, stepped back and fell. A lot of people are afraid of dogs because they don't know what the dog is thinking, so I wanted to build something that would just tell them.

The collar uses a camera to watch what the dog is doing and what's around him, then an AI model writes what he'd probably say, like "I'm so happy to see you!", and a speaker on the collar says it out loud.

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

It's written in Python. Frames from the camera go to GPT-4o, which writes a short line in the dog's voice, and OpenAI's text to speech turns that into audio for the speaker. It also keeps a small memory of things it has already seen so the dog's voice stays consistent.

The hardest part was latency. While one frame is being processed, more frames keep coming in, and if I just ignored them I'd miss what was actually happening. So I made a dynamic frame buffer. It changes size based on the frame rate and how long processing takes, compares the new frames to find the one that changed the most, and only sends a frame if the difference is past a threshold. That way the dog reacts to what just happened instead of something from a few seconds ago.

## What went wrong

At first the AI sounded way too formal. Dogs don't say things like "I am currently experiencing excitement," so I wrote a custom prompt to make it sound more natural and excited.

The other problem was the camera. My dog is a big golden retriever, and his fur kept getting in the way. One camera on the collar also couldn't see much once he went from sitting to walking. I fixed it by putting the Pi and camera on the person walking him and keeping the speaker on the collar, so it still sounds like the dog is the one talking.

## Results

When I tested it in public, people who were nervous at first got a lot more comfortable once they heard things like "I'm just excited to see you!" My friend's mom even laughed when she heard it.

Here are some of the things it said on our walks:

- "Oh this is the best, keep those belly rubs coming!"
- "Looks like we're getting ready for a car ride, my favorite!"
- "The road is closed ahead, but that won't stop us. Let's find a different path!"

There's a [demo video](https://youtu.be/tnA5LipYwO4) and a [short paper](https://github.com/upstboy/Talking-Dog-Collar/blob/main/TalkingDogCollar_Paper.pdf) I wrote about it.
