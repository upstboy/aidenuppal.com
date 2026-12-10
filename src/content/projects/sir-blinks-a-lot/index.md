---
title: Sir Blinks-a-Lot
summary: An AI-powered robot head built on the Ohbot platform that talks, plays trivia and shows emotions with smooth, PID-controlled eye and head movements.
date: 2025-01-01
status: done
tags: [robotics, ai, python]
cover: ./trivia.jpg
coverAlt: Sir Blinks-a-Lot, a blue robot head with googly eyes and a yellow hat, next to a laptop showing a trivia question
repo: https://github.com/upstboy/robot_character
featured: false
---

## Overview

Sir Blinks-a-Lot is a robot character I built on the Ohbot platform and gave AI so it could actually hold a conversation. He has big googly eyes, a yellow hat and a plaid scarf, and he talks, moves his face and reacts to what you say.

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

Whatever he says also shows up on a laptop screen next to him in big text, which made it easier to follow along, especially for trivia.

## How it works

It's written in Python. OpenAI handles the conversation and ElevenLabs gives him his voice.

The Ohbot has 7 motors: head nod, head turn, eye turn, eye tilt, top lip, bottom lip and eyelid blink. I used PID controllers on all of them so the movements are smooth instead of snapping from one position to the next. His lips move in sync with what he's saying, and he has gestures for different moods, like nodding to agree, shaking his head to disagree, tilting his head and looking up when he's thinking, and moving his head and eyes around when he's excited.

To make him feel more alive when nobody is talking to him, he does random idle movements. Most of the time it's small, subtle movements, sometimes he looks around, and every once in a while he focuses on something. He also blinks randomly.

## Demo

In the [demo video](https://youtu.be/B9AMRwF5B-0) he introduces himself and runs a round of trivia, asking the questions, checking the answers and hyping up the player after each one.
