# Open-source product demo video skill for Claude Code, made with HyperFrames

An open-source Claude Code skill that makes product demo videos from your real web app. It opens the app in a browser, follows the steps you describe, and turns them into an MP4 with zooms on each click, a moving cursor and captions, rendered on your computer with HyperFrames. Free and MIT-licensed.

It's a free alternative to Screen Studio, Arcade or Supademo when you want a video of a web app that you can make again after each release. [See how they compare](#alternatives).

![Product demo video made with the skill: the cursor clicks New note, writes a note and saves it, with a zoom and a caption for each step](docs/demo.gif)

This is the [example app](skills/product-demo-video/examples/notes-app) in this repo, recorded and edited by the skill.

## Quickstart

1. Install the skill:

   ```bash
   npx skills add PalmerFly/hyperframes-product-demo-video-skill
   ```

   Or from npm, in your project's folder:

   ```bash
   npx hyperframes-product-demo-video
   ```

   Or inside Claude Code:

   ```
   /plugin marketplace add PalmerFly/hyperframes-product-demo-video-skill
   /plugin install product-demo-video@hyperframes-product-demo-video-skill
   ```

2. Have Node 22+ and `ffmpeg` installed. Claude sets up the browser the first time.
3. Ask Claude Code:

   ```
   Make a product demo video of http://localhost:3000 that shows how to create an invoice
   ```

Claude proposes the steps and captions, you approve them, and it records and renders the video.

## What you can make with it

- **Landing page demo:** the main task of your product in about 20 seconds.
- **Feature announcement:** one new feature, in 16:9 for YouTube or 1:1 for a feed.
- **Onboarding or help center video:** one task, step by step, with captions.
- **Vertical demo for Shorts, Reels or TikTok:** the same recording in 9:16.

When the interface changes, run the same `flow.json` again to get an updated video.

## How it works

1. **Plan.** The demo is one `flow.json`: the address, the steps and a caption for each.
2. **Record.** Playwright runs the steps in a real browser and saves a sharp screenshot of each one. The parts you list in `hide` are blurred before the screenshot is taken.
3. **Edit.** The skill builds a HyperFrames project with the browser frame, cursor, zooms, captions and title cards in your colors.
4. **Render.** HyperFrames checks the layout and renders the MP4 on your computer.

```json
{
  "url": "http://localhost:3000/",
  "title": "Create an invoice in three steps",
  "steps": [
    { "do": "click", "text": "New invoice", "say": "Start with New invoice" },
    { "do": "type", "selector": "#client", "value": "Example Ltd", "say": "Add your client" },
    { "do": "click", "text": "Send", "say": "Send it" }
  ]
}
```

All the options are in [SKILL.md](skills/product-demo-video/SKILL.md).

## Alternatives

| Tool | What it makes | How you work | Runs on | Price |
| --- | --- | --- | --- | --- |
| **This skill** | Demo video of a web app, from screenshots | Claude Code follows your steps | Any computer with Node and ffmpeg; tested on macOS | Free, MIT |
| [Screen Studio](https://screen.studio) | Screen recording with automatic zoom | You record your screen | macOS | From $9 a month, billed yearly |
| [OpenScreen](https://github.com/getopenscreen/openscreen) | Screen recording with zooms | You record your screen | macOS, Windows, Linux | Free, MIT |
| [Recordly](https://github.com/webadderallorg/Recordly) | Screen recording with automatic zoom | You record your screen | macOS, Windows, Linux | Free for personal use, AGPL-3.0 code |
| [Supademo](https://supademo.com) | Interactive demos and videos | You capture your product and edit online | Web and desktop apps | Free plan; paid from $38 a month, billed yearly |
| [Arcade](https://www.arcade.software) | AI videos and interactive demos | You capture your product and edit online | Web | AI video: free plan, then from $23 a month billed yearly. Demos are sold separately |
| [Remotion](https://github.com/remotion-dev/remotion) | Any video, written in React | You or your agent write code | Any computer with Node | Free for individuals and companies of up to 3 people |

Prices and licenses checked on 17 December 2026.

**Choose another tool if** you need continuous footage, your voice or webcam, a native app, or a demo people can click through. This skill only opens web pages, and its videos are silent.

More detail: [Screen Studio alternatives](docs/screen-studio-alternatives.md), [Supademo, Arcade and Storylane alternatives](docs/supademo-arcade-storylane-alternatives.md) and [HyperFrames vs Remotion](docs/hyperframes-vs-remotion.md).

## Guides

- [How to make a product demo video](docs/how-to-make-a-product-demo-video.md)
- [Screen Studio alternatives, free and open source](docs/screen-studio-alternatives.md)
- [Supademo, Arcade and Storylane alternatives for product demos](docs/supademo-arcade-storylane-alternatives.md)
- [HyperFrames vs Remotion for product videos](docs/hyperframes-vs-remotion.md)
- [How to record a product demo with Playwright](docs/record-a-product-demo-with-playwright.md)
- [How to hide private data in a demo video](docs/hide-private-data-in-a-demo-video.md)

## FAQ

### How do I make a product demo video with Claude Code?

Install this skill, give Claude the address of your app and say which task to show. Claude writes the steps, records them in a browser and renders the video.

### Is it free?

Yes. The skill is MIT-licensed, and HyperFrames, Playwright and ffmpeg are open source. You only need your Claude Code plan.

### Is it an open-source alternative to Screen Studio?

For web apps, yes: you get zooms, a smooth cursor and captions without paying. It works differently, though. Screen Studio records your screen while you use it; this skill takes screenshots of steps you write once and can repeat.

### Does my app's data leave my computer?

The recording and the render happen on your computer. Claude does read your pages and screenshots to plan and check the video, so use a test account with sample data.

### Can it record an app behind a login?

Not by itself: it never asks for passwords. Use a local build, a demo link or a page that opens without signing in.

### Does it add a voiceover or music?

No. The videos are silent, with captions. You can add sound in the HyperFrames project it leaves in `video/`.

### Does it work with Cursor, Codex or other agents?

It follows the Agent Skills format, and its scripts run from any terminal. It has only been tested with Claude Code.

## License

MIT. HyperFrames is Apache 2.0, by HeyGen. This project isn't affiliated with HeyGen or Anthropic.
