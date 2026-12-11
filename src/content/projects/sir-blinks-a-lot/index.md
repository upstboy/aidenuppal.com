---
title: Sir Blinks-a-Lot
summary: An AI-powered robot head built on the Ohbot platform that talks, plays trivia and shows emotions with smooth, PID-controlled eye and head movements.
date: 2025-01-01
status: done
tags: [robotics, ai, python]
cover: ./trivia.jpg
coverAlt: Sir Blinks-a-Lot, a blue robot head with googly eyes and a yellow hat, next to a laptop showing a trivia question
coverVideo: /videos/sir-blinks-cover.mp4
repo: https://github.com/upstboy/robot_character
featured: false
---

## Overview

Sir Blinks-a-Lot is a robot character I built on the Ohbot platform and programmed with AI so that it could hold a real conversation. He has large googly eyes, a yellow hat and a plaid scarf, and he talks, moves his face and reacts to what people say to him.

<div class="grid gap-4 sm:grid-cols-2 sm:items-start">

![Sir Blinks-a-Lot from the front, with his yellow hat and plaid scarf](./front.jpg)

![A close-up of Sir Blinks-a-Lot's face, eyes and servos](./closeup.jpg)

</div>

## What he can do

- Have a normal conversation
- Play trivia
- Tell jokes, read stories and sing songs
- Answer questions
- Describe what he sees
- Play Simon Says

Everything he says is also displayed in large text on a laptop screen next to him, which makes it easier to follow along, especially during trivia.

## How it works

The software is written in Python. OpenAI handles the conversation, and ElevenLabs gives him his voice.

The Ohbot has 7 motors: head nod, head turn, eye turn, eye tilt, top lip, bottom lip and eyelid blink. I used PID controllers on all of them so that his movements are smooth rather than snapping from one position to the next. His lips move in sync with his speech, and he has gestures for different moods: nodding to agree, shaking his head to disagree, tilting his head and looking up while thinking, and moving his head and eyes around when he is excited.

To make him feel more alive when nobody is talking to him, I added random idle movements. Most of the time these are small, subtle movements, but occasionally he looks around or focuses on something, and he blinks at random.

## Demo

In the [demo video](https://youtu.be/B9AMRwF5B-0), he introduces himself and runs a round of trivia, asking each question, checking the answer and encouraging the player after every response.

This clip is from the trivia round. Unmute it to hear him.

<video autoplay loop muted playsinline controls preload="metadata" poster="/videos/sir-blinks-trivia-poster.jpg" class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" aria-label="Sir Blinks-a-Lot asking trivia questions while the question and answer choices show on the laptop next to him">
  <source src="/videos/sir-blinks-trivia.mp4" type="video/mp4" />
</video>
