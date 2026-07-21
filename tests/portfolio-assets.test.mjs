import assert from "node:assert/strict";
import { access, stat } from "node:fs/promises";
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
