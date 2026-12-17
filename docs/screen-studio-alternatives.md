# Screen Studio alternatives, free and open source

The closest free, open-source alternatives to Screen Studio are OpenScreen and Recordly: both record your screen and add zooms, on macOS, Windows and Linux. If you only need demos of a web app, the skill in this repo makes them without recording at all.

Checked on 17 December 2026, from each project's site or repository. We make the skill in this list.

| Tool | Runs on | Zooms | License and price |
| --- | --- | --- | --- |
| [Screen Studio](https://screen.studio) | macOS | Automatic | Paid: $29 a month, or $9 a month billed yearly |
| [OpenScreen](https://github.com/getopenscreen/openscreen) | macOS, Windows, Linux | Automatic and manual | Free, MIT |
| [Recordly](https://github.com/webadderallorg/Recordly) | macOS, Windows, Linux | Automatic and manual | Code under AGPL-3.0; the official app is free for personal use |
| [Cap](https://github.com/CapSoftware/Cap) | macOS, Windows, Linux | In its editor | Mostly AGPL-3.0; can be self-hosted |
| [Product demo video skill](../README.md) | Any computer with Node and ffmpeg; tested on macOS | Automatic, on each click | Free, MIT |

## OpenScreen: the closest free one

It records your screen and lets you add zooms, backgrounds, captions and blur. It's MIT-licensed, so work use is fine too.

The original repository, `siddharthvaddem/openscreen`, is archived and no longer maintained. Its author points to [getopenscreen/openscreen](https://github.com/getopenscreen/openscreen), which is still active.

## Recordly: more effects

It suggests zooms from your cursor, smooths its movement, and has click effects and a webcam. It began as a fork of OpenScreen. For work, read its terms first: the official downloads need a commercial license, although you can build it from the code.

## Cap: for sharing links

It calls itself an open-source alternative to Loom. Choose it when you want to send a recording as a link with comments, or keep everything on your own server.

## This skill: demos you can repeat

It doesn't record your screen. Claude Code opens your web app, follows the steps you approve and takes a screenshot of each one; HyperFrames adds the cursor, zooms and captions.

- **Better than a recorder** when the interface changes often: run the same file again and the video is up to date.
- **Worse than a recorder** when you need continuous movement, your voice, a webcam or a native app.

## Which one should I use?

- **A web app and frequent releases:** [this skill](../README.md).
- **Any app, free, also for work:** OpenScreen.
- **Personal use, with more effects:** Recordly.
- **Sharing by link, or self-hosting:** Cap.
- **A Mac, and you don't mind paying:** Screen Studio, which also has transcript editing and iPhone recording.
