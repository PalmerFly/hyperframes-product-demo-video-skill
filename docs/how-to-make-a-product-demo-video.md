# How to make a product demo video

To make a product demo video, choose one task, write it as 3 to 6 steps, record a clean account, and add zooms and short captions so people can follow it without sound. This guide works with any tool. The last section does it with Claude Code.

## 1. Choose one task

Finish this sentence: "After watching, people know how to ___." If you need an "and", make two videos. Show the task your product is bought for, not the settings page.

## 2. Write the steps

One line per step: what you do and what people read.

| Step | On screen | Caption |
| --- | --- | --- |
| 1 | Click "New invoice" | Start with New invoice |
| 2 | Type the client's name | Add your client |
| 3 | Click "Send" | Send it |
| Result | The invoice shows as sent | Your client has it |

End on the result, because that's what people want. Captions say what to do or what happened, in fewer than eight words.

## 3. Prepare the account

- Use sample data that looks real: no "test test" and no empty screens.
- Take out names, emails and keys. See [how to hide private data](hide-private-data-in-a-demo-video.md).
- Close chat widgets, cookie banners and notifications.

## 4. Record and edit

- **Zoom in on each click**, then back out. On a phone, an interface at full size can't be read.
- **Cut the waiting.** Nobody needs to see a page load.
- **Write captions**, since many feeds play without sound.
- **Choose the shape first:** 16:9 for a website or YouTube, 9:16 for Shorts, Reels and TikTok, 1:1 for a feed.

## 5. Watch it without sound

Show it to someone who doesn't know the product and ask what it does. If they can't say, change the steps before the effects.

## Make it with Claude Code

The [product demo video skill](../README.md) is free and does steps 2 to 4 for a web app:

```bash
npx skills add PalmerFly/hyperframes-product-demo-video-skill
```

```
Make a product demo video of http://localhost:3000 that shows how to create an invoice. It's for our landing page, 16:9.
```

Claude proposes the steps and captions, you approve them, and it records the app and renders an MP4. Keep the `flow.json` it writes: when the interface changes, the same file makes the new video.

## Which tool to use

| You have | Use |
| --- | --- |
| A web app that changes often | [This skill](../README.md) |
| A Mac or Windows app, or you want to talk over it | A screen recorder: [see the options](screen-studio-alternatives.md) |
| Prospects who should click through it themselves | [An interactive demo tool](supademo-arcade-storylane-alternatives.md) |
