import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import test from "node:test";

const expected = [
  "25-camera-film-gold.webp",
  "26-camera-meadow.webp",
  "27-camera-sunset.webp",
  "28-camera-studio.webp",
  "29-camera-portrait.webp",
  "30-forest-guardian-ip.webp",
  "31-iphone-screen-protector.webp",
  "cut-sync-video-web.mp4",
  "robot-vacuum-web.mp4",
];

test("all new public portfolio media exists and is non-empty", async () => {
  for (const name of expected) {
    const url = new URL(`../public/works/${name}`, import.meta.url);
    await access(url);
    assert.ok((await stat(url)).size > 0, `${name} must not be empty`);
  }
});

test("portfolio data declares eight featured projects and every new asset", async () => {
  const source = await readFile(new URL("../app/portfolio-data.ts", import.meta.url), "utf8");

  assert.equal((source.match(/featuredOrder:\s*\d+/g) ?? []).length, 8);
  for (const name of expected) {
    assert.match(source, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
  assert.match(source, /category:\s*"ip"/);
  assert.match(source, /series:\s*\[/);
});
