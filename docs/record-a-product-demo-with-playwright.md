# How to record a product demo with Playwright

Playwright can record a video of any web page with `recordVideo`. It's the quickest way to get footage of a flow, but the result needs editing before it works as a product demo. Screenshots of each step often look better.

## Option 1: record video

```js
import { chromium } from "playwright";

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  recordVideo: { dir: "videos/", size: { width: 1280, height: 800 } },
});
const page = await context.newPage();
await page.goto("http://localhost:3000");
await page.getByText("New invoice").click();
await page.waitForTimeout(1000);
await context.close(); // the video is saved here
await browser.close();
```

Two things to know, both in [Playwright's documentation](https://playwright.dev/docs/videos):

- Without `size`, the video is scaled down to fit 800x800.
- The file is only ready after the context closes.

Playwright Test can also outline each action and show its title, with `video: { show: { actions: {} } }`. That helps when you review a test, but there's no zoom and the titles are technical, so for customers it still needs editing.

## Option 2: take a screenshot of each step

```js
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 2,
});
// after each step
await page.screenshot({ path: "shots/1.png" });
```

With `deviceScaleFactor: 2` each image has twice the pixels, so it stays sharp when you zoom in. Then you add the cursor, zooms and captions in an editor.

## Option 3: let Claude Code do it

The [product demo video skill](../README.md) uses option 2 and does the editing too. You describe the task; it writes the steps, takes the screenshots, and renders an MP4 with HyperFrames.

## Which one to choose

| You need | Use |
| --- | --- |
| Proof of what a test did | `recordVideo` |
| Footage of an animation in your app | `recordVideo`, or a screen recorder |
| A demo for customers | Screenshots, by hand or with the skill |
