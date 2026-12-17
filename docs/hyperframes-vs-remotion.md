# HyperFrames vs Remotion for product videos

Both turn code into video. With HyperFrames you write HTML, CSS and JavaScript, and it's Apache 2.0 for everyone. With Remotion you write React components, and for-profit companies of more than 3 people need a paid license.

Checked on 17 December 2026, in both repositories. We use HyperFrames in [this skill](../README.md).

| | HyperFrames | Remotion |
| --- | --- | --- |
| **You write** | HTML, CSS, JavaScript | React |
| **License** | [Apache 2.0](https://github.com/heygen-com/hyperframes/blob/main/LICENSE) | [Its own license](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md) |
| **Price for a company** | Free | Free for up to 3 employees; then from $25 a month per person, or $0.01 per render with a $100 monthly minimum |
| **Renders** | On your computer, in its cloud or on AWS Lambda | On your computer, on a server or on AWS Lambda |
| **Skills for agents** | Yes | Yes |
| **Made by** | HeyGen | Remotion |

## Choose HyperFrames if

- Your team doesn't use React, or an agent writes the video.
- You want an open-source license with no limit on company size.
- You're adapting a web page or a design that is already HTML.

## Choose Remotion if

- Your product is in React and you want to reuse its components in the video.
- You want to show videos inside your app: its Player does that.
- You already have Remotion projects that work.

## Why this skill uses HyperFrames

A demo is a page with screenshots, a cursor and captions, which is simple to write in HTML. Anyone can also use the result at work without checking a license by company size.

You can open the project it leaves in `video/` and edit the HTML.

## Can I move from Remotion to HyperFrames?

HyperFrames has a skill for that, [`/remotion-to-hyperframes`](https://github.com/heygen-com/hyperframes/tree/main/skills/remotion-to-hyperframes). We haven't tested it.
