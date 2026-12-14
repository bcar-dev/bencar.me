---
title: 'A weekend of Herdr mods'
description: 'I spent part of my weekend writing more Herdr mods. Pull requests, Linear issues, team reviews, meetings and deployments are now one click away, right next to my agents, without adding noise.'
pubDatetime: 2026-12-14T19:00:00+01:00
tags: ['development', 'workflow', 'tools', 'ai']
heroImage: '/assets/img/2026/a-weekend-of-herdr-mods/cover.jpg'
heroImageAlt: 'Line drawing of the Herdr logo rushing toward an app window, whose top bar badges each open a card: an issue, a pull request, a deploy list, a review and a meeting reminder.'
heroImageFit: 'contain'
---

A few weeks ago I wrote about [the Herdr desktop app](/posts/herdr-my-new-favorite-app) and the Linear mod I started for it. This weekend I spent some time playing with more mods, and Herdr is slowly becoming the place where I spend most of my day.

## Why Herdr

For a while I hesitated between Herdr and Rex, the new multiplexer. Both looked good, but I found out Herdr answers more of my needs.

What I want is to stay in my terminal as much as possible, where my agents run, and still know what is going on around me without opening ten browser tabs. When I want to quickly know something that is outside the context of Herdr, or have a one-click action to resolve it, I can create a mod and fine-tune it to my use.
Ideally, the way I see it, I first want to tailor it to my needs, and I often suggest it to some of my colleagues to see if they would customize it. Then I can add a few options, whether they concern the layout, personal preferences, etc.

## What I added

Here's a short demo with fake data:

<video src="/assets/video/2026/a-weekend-of-herdr-mods/demo.mp4" width="1470" height="840" controls muted playsinline preload="metadata" aria-label="Demo of the Herdr mods: the Linear panel, the pull request panel with one-click actions, the deploys panel and the meeting reminders."></video>

### Linear issues

The Linear mod can now start an issue in one click. Before, I repeated myself every time: the same tools, the same instructions to get going. Now the click does it for me, whether the issue already has a spec or still needs one.

### Pull requests

A badge shows how many of my pull requests need me, and the panel tells me why:

- a conflict
- a branch behind its base
- a failing pipeline
- changes requested
- open threads

To resolve a conflict or a failing pipeline, I can start an agent that resolves it, and when a branch is behind, I can trigger the rebase in one click.

### Reviews for my team

A small badge tells me where my team is waiting on a review. I don't have to go looking for it on Slack anymore. I can also open all the MRs/PRs waiting for me in one click.

### Meetings

I used to miss a few meetings when I was deep in the terminal or reading some docs. Well, not anymore, thanks to the subtle nudge I added for when one is about to start.
I can also quickly see my meetings of the day by hovering over the small icon. Of course, it takes macOS's "Do Not Disturb" mode into account, and I can manually mute it if that bothers me, but it's usually fine.

### Deployments

I can also follow my deployments much better. The panel lists what was deployed in the last hour, on staging and production, with its status. One click shows me the latest Datadog events for a service I deploy, so I can check how it's going without opening Datadog and looking for the right service manually.

## Quiet by design

The thing I care about the most is that none of this is too noisy. The information is there when I look for it, and it stays out of the way when I don't. A terminal that keeps blinking at me all day would defeat the whole point.

## What's next

Of course, all this is nice and all, but it also means that I'm still in the loop. I'm starting to investigate how I can orchestrate all this without me needing to intervene when something goes wrong. Ideally, I want to spend most of my time doing tech discovery and tech design: designing some backend stuff, thinking about how to handle long-term scaling subjects, thinking about our agent harness and spending more time on higher-level stuff. So this is an ongoing project, and I might share more about it in the future, but it will definitely take more time to implement and test.
