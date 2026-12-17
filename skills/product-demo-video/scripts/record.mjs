#!/usr/bin/env node
// Walks through a flow in a real browser and saves one screenshot per step, with the place each step acts on.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { cli } from "./project.mjs";

const { args, flags } = cli("Usage: node record.mjs <flow.json> [--headed]\nWrites shots/ and shots.json next to the flow.");
let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  console.error(`Playwright is missing. Run: (cd "${resolve(import.meta.dirname, "..")}" && npm install && npx playwright install chromium)`);
  process.exit(1);
}

const file = resolve(args[0]);
const dir = dirname(file);
const flow = JSON.parse(readFileSync(file, "utf8"));
if (!/^https?:\/\//.test(flow.url ?? "")) throw new Error("flow.url must be an http(s) address");
const viewport = { width: 1280, height: 800, ...flow.viewport };
mkdirSync(join(dir, "shots"), { recursive: true });

const browser = await chromium.launch({ headless: !flags.has("--headed") });
const page = await browser.newPage({ viewport, deviceScaleFactor: 2 });
const shots = [];

const target = (step) => {
  if (step.selector) return page.locator(step.selector).first();
  if (step.text) return page.getByText(step.text, { exact: false }).first();
  return null;
};

// Covers private data in the page itself, so it never reaches a screenshot.
const hidePrivate = () =>
  page.evaluate((selectors) => {
    for (const s of selectors) for (const el of document.querySelectorAll(s)) el.style.filter = "blur(9px)";
  }, flow.hide ?? []);

async function shoot(step, box) {
  await hidePrivate();
  const name = `shots/${String(shots.length + 1).padStart(2, "0")}.png`;
  await page.screenshot({ path: join(dir, name) });
  shots.push({ image: name, do: step.do, say: step.say ?? "", box: box && { x: box.x, y: box.y, width: box.width, height: box.height } });
}

try {
  await page.goto(flow.url, { waitUntil: "load" });
  await page.waitForTimeout(flow.settle ?? 600);
  for (const [i, step] of flow.steps.entries()) {
    const where = `step ${i + 1} (${step.do})`;
    if (!["show", "click", "type", "goto"].includes(step.do)) throw new Error(`${where}: "do" must be show, click, type or goto`);
    if (step.do === "goto") {
      await page.goto(new URL(step.path, page.url()).href, { waitUntil: "load" });
      await page.waitForTimeout(step.wait ?? flow.settle ?? 600);
      await shoot(step, null);
      continue;
    }
    const el = target(step);
    if (!el && step.do !== "show") throw new Error(`${where}: needs "selector" or "text"`);
    let box = null;
    if (el) {
      await el.waitFor({ state: "visible", timeout: 10000 }).catch(() => {
        throw new Error(`${where}: "${step.selector ?? step.text}" is not visible on ${page.url()}`);
      });
      await el.scrollIntoViewIfNeeded();
      box = await el.boundingBox();
    }
    if (step.do === "type") {
      await el.fill(step.value);
      await shoot(step, box);
    } else {
      await shoot(step, box);
      if (step.do === "click") await el.click();
    }
    await page.waitForTimeout(step.wait ?? flow.settle ?? 600);
  }
  // The result of the last action, unless the flow already ends on a still view.
  if (["click", "type"].includes(flow.steps.at(-1).do)) await shoot({ do: "show", say: flow.result ?? "" }, null);
} finally {
  await browser.close();
}
writeFileSync(join(dir, "shots.json"), JSON.stringify({ viewport, shots }, null, 2) + "\n");
console.log(`${shots.length} screenshots in ${join(dir, "shots")}. Look at them before building the video.`);
