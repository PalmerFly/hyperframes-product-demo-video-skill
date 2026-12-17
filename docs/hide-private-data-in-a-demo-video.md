# How to hide private data in a product demo video

The safest demo uses a test account with sample data. When something private still shows, such as an email in the sidebar, the [product demo video skill](../README.md) can blur it before taking the screenshot.

Add the CSS selectors to `flow.json`:

```json
{ "hide": [".user-email", "[data-account-id]"] }
```

The blur is applied in the page itself, so the readable text never reaches the saved image.

Then open every file in `shots/` and check:

- names, emails and avatars in menus and lists;
- addresses, invoices and bank details;
- keys and tokens on settings pages;
- notifications that appear by surprise.

The blur covers what your selectors match when the screenshot is taken. If something new appears on another screen, add its selector and record again.
