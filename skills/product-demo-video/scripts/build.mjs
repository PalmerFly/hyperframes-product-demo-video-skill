#!/usr/bin/env node
// Turns the recorded screenshots into a HyperFrames video: browser frame, cursor, zoom to each action, captions.
import { cpSync, existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { brandOf, cli, esc, finish, r, sizeOf, writeProject } from "./project.mjs";

const { args, flags } = cli("Usage: node build.mjs <flow.json> [--check] [--render]");
const file = resolve(args[0]);
const dir = dirname(file);
const flow = JSON.parse(readFileSync(file, "utf8"));
if (!existsSync(join(dir, "shots.json"))) throw new Error("shots.json not found: run record.mjs first");
const { viewport, shots } = JSON.parse(readFileSync(join(dir, "shots.json"), "utf8"));
const brand = brandOf(flow.brand);
const format = flow.format ?? "16:9";
const [W, H] = sizeOf(format);
const out = join(dir, "video");
const tall = H > W;

const caption = tall ? 300 : 150;
const bar = 44;
const maxW = W * (tall ? 0.92 : 0.8);
const maxH = H - caption - (tall ? 420 : 110) - bar;
const scale = Math.min(maxW / viewport.width, maxH / viewport.height);
const vw = viewport.width * scale;
const vh = viewport.height * scale;
const left = (W - vw) / 2;
const top = (H - caption - vh - bar) / 2 + (tall ? 0 : 10);

// Time to read a caption: about 15 characters a second, never under 2.6 s.
const hold = (say) => Math.max(2.6, say.length / 15 + 1.2);
const intro = flow.title ? 2.6 : 0;
const outro = flow.end ? 2.8 : 0;
let t = intro;
const body = [];
const js = [];
let cursor = { x: vw * 0.5, y: vh * 0.85 };

const card = (id, start, length, big, small) => {
  body.push(`<section id="${id}" class="clip scene card" data-start="${r(start)}" data-duration="${r(length)}" data-track-index="1">
  <div id="${id}-in" class="card-in"><h1>${esc(big)}</h1>${small ? `<p>${esc(small)}</p>` : ""}</div></section>`);
  js.push(`tl.fromTo("#${id}-in", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, ${r(start + 0.1)});`);
};
if (flow.title) card("title", 0, intro, flow.title, flow.subtitle);

shots.forEach((shot, i) => {
  const id = `s${i + 1}`;
  const d = hold(shot.say);
  const b = shot.box && { x: shot.box.x * scale, y: shot.box.y * scale, w: shot.box.width * scale, h: shot.box.height * scale };
  const zoom = b ? Math.min(1.9, Math.max(1.15, (vw * 0.5) / Math.max(b.w, 1))) : 1;
  const point = b ? { x: b.x + b.w / 2, y: b.y + b.h / 2 } : cursor;
  // Keep the zoomed page covering the frame: never show its edges.
  const px = Math.min(0, Math.max(vw - vw * zoom, vw / 2 - point.x * zoom));
  const py = Math.min(0, Math.max(vh - vh * zoom, vh / 2 - point.y * zoom));
  const showCursor = Boolean(b);
  body.push(`<section id="${id}" class="clip scene" data-start="${r(t)}" data-duration="${r(d)}" data-track-index="1">
  <div class="browser"><div class="bar"><i></i><i></i><i></i><span>${esc(new URL(flow.url).host)}</span></div>
  <div class="view" data-layout-allow-overflow><div id="${id}-page" class="page"><img src="assets/${esc(shot.image.split("/").pop())}" alt="">
  ${showCursor ? `<div id="${id}-ring" class="ring" style="left:${r(point.x - 30)}px;top:${r(point.y - 30)}px"></div><svg id="${id}-cursor" class="cursor" viewBox="0 0 24 24"><path d="M4 2l15 11-6.5 1L16 21l-3 1.4-3.4-7L5 19z"/></svg>` : ""}</div></div></div>
  ${shot.say ? `<div id="${id}-say" class="say"><p>${esc(shot.say)}</p></div>` : ""}</section>`);
  if (shot.say) js.push(`tl.fromTo("#${id}-say", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, ${r(t + 0.1)});`);
  if (b) {
    js.push(`tl.fromTo("#${id}-page", { x: 0, y: 0, scale: 1 }, { x: ${r(px)}, y: ${r(py)}, scale: ${r(zoom)}, duration: 0.9, ease: "power3.inOut" }, ${r(t + 0.35)});`);
    js.push(`tl.fromTo("#${id}-cursor", { x: ${r(cursor.x)}, y: ${r(cursor.y)} }, { x: ${r(point.x)}, y: ${r(point.y)}, duration: 0.9, ease: "power3.inOut" }, ${r(t + 0.35)});`);
    if (shot.do === "click") js.push(`tl.fromTo("#${id}-ring", { scale: 0.2, opacity: 0.9 }, { scale: 1.5, opacity: 0, duration: 0.55, ease: "power2.out", immediateRender: false }, ${r(t + d - 0.7)});`);
    cursor = point;
  }
  t += d;
});
if (flow.end) {
  card("end", t, outro, flow.end, flow.endLink);
  t += outro;
}

const css = `
.card { display: flex; align-items: center; justify-content: center; text-align: center; padding: 0 ${Math.round(W * 0.1)}px; }
.card h1 { font-size: ${tall ? 84 : 92}px; line-height: 1.08; letter-spacing: -0.03em; font-weight: 700; text-wrap: balance; }
.card p { margin-top: 28px; font-size: ${tall ? 42 : 38}px; color: ${brand.muted}; }
.browser { position: absolute; left: ${r(left)}px; top: ${r(top)}px; width: ${r(vw)}px; border-radius: 18px; overflow: hidden; background: ${brand.surface}; box-shadow: 0 24px 70px rgba(0,0,0,.18); }
.bar { height: ${bar}px; display: flex; align-items: center; gap: 9px; padding: 0 18px; font-size: 18px; color: ${brand.muted}; }
.bar i { width: 12px; height: 12px; border-radius: 50%; background: ${brand.muted}; opacity: .35; }
.bar span { margin-left: 12px; }
.view { position: relative; width: ${r(vw)}px; height: ${r(vh)}px; overflow: hidden; }
.page { position: absolute; left: 0; top: 0; width: ${r(vw)}px; height: ${r(vh)}px; transform-origin: 0 0; }
.page img { display: block; width: 100%; height: 100%; }
.cursor { position: absolute; left: -4px; top: -2px; width: 34px; height: 34px; fill: #111; stroke: #fff; stroke-width: 1.4; }
.ring { position: absolute; width: 60px; height: 60px; border-radius: 50%; border: 6px solid #fff; background: ${brand.accent}; opacity: 0; }
.say { position: absolute; left: 0; right: 0; top: ${r(top + bar + vh + (tall ? 70 : 34))}px; display: flex; justify-content: center; padding: 0 ${Math.round(W * 0.08)}px; }
.say p { font-size: ${tall ? 50 : 42}px; line-height: 1.25; font-weight: 700; text-align: center; text-wrap: balance; }`;

writeProject(out, { title: flow.title ?? "Product demo", width: W, height: H, duration: t, brand, css, body: body.join("\n"), script: js.join("\n") });
cpSync(join(dir, "shots"), join(out, "assets"), { recursive: true });
console.log(`${shots.length} steps, ${r(t)} s, ${format}`);
finish(out, flags, "demo");
