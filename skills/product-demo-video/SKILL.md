---
name: product-demo-video
description: Makes a product demo video of a web app from a real run through it. Opens the app in a browser, follows the steps the user describes, takes a screenshot at each one, hides private data, and builds a HyperFrames video with a browser frame, a moving cursor, zooms on each click and captions. Use for "make a product demo video", "record a demo of my app", "show this feature in a video", "walkthrough video", "onboarding video" or "demo for my landing page".
---

# Product demo video

One `flow.json` describes the demo: the address, the steps and the caption of each step. `record.mjs` runs it in a real browser; `build.mjs` turns the screenshots into a video. `<skill>` is this folder.

## Setup, once

Needs Node 22+ and `ffmpeg`. Then: `cd <skill> && npm install && npx playwright install chromium`. HyperFrames runs through `npx`.

## Steps

1. **Ask what the demo must show**: the app's address, the one task to show, who it is for, and where it will be published (16:9, 9:16 or 1:1). Use a test account with sample data. If the app needs a login, ask the user how to reach the screen without one, such as a local build or a demo link. Never type a password into `flow.json`.
2. **Look at the real pages** and write `flow.json` (start from `examples/notes-app/flow.json`). Keep 3 to 6 steps. Captions are short, in the user's words, and say only what the screen shows.
3. **Show the steps to the user before recording.** Steps run for real: a click on "Send" sends. Never include a step that buys, deletes, publishes or messages someone unless the user asked for it and the account is a test one.
4. **Record**: `node <skill>/scripts/record.mjs flow.json`. Open every file in `shots/` and look for wrong screens, loading states and private data. Add selectors to `hide` and record again if needed.
5. **Build**: `node <skill>/scripts/build.mjs flow.json --check`. Fix what the check reports.
6. **Render**: add `--render`. The file is `video/demo.mp4`. Look at a few frames before handing it over.

Never publish the video. The user does.

## flow.json

| Field | What it is |
| --- | --- |
| `url` | Where the demo starts |
| `title`, `subtitle`, `end`, `endLink` | Opening and closing cards; leave out to skip them |
| `format` | `16:9` (default), `9:16` or `1:1` |
| `hide` | CSS selectors to blur before each screenshot |
| `steps` | `do`: `click`, `type`, `show` or `goto`. Target with `selector` or `text`. `value` for `type`, `path` for `goto`, `say` for the caption, `wait` in ms for slow screens |
| `result` | Caption of the last screen when the flow ends on a click |
| `settle` | Wait after each step, 600 ms by default |
| `viewport` | Browser size, 1280x800 by default |
| `brand` | `background`, `surface`, `ink`, `muted`, `accent` as `#RRGGBB`, and `font` |

The video is silent. It shows screenshots, not continuous footage, so it can't show an animation or a video playing inside the app.
