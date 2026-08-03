import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import test from "node:test";

const expectedNewAssets = [
  "25-camera-film-gold.webp",
  "26-camera-meadow.webp",
  "27-camera-sunset.webp",
  "28-camera-studio.webp",
  "29-camera-portrait.webp",
  "30-forest-guardian-ip.webp",
  "31-iphone-screen-protector.webp",
  "cut-sync-video-web.mp4",
  "robot-vacuum-web.mp4",
  "toilet-fortune-episode-16-web.mp4",
  "toilet-fortune-episode-17-web.mp4",
  "toilet-fortune-episode-18-web.mp4",
  "toilet-fortune-episode-30-web.mp4",
  "toilet-fortune-episode-35-web.mp4",
];

test("all portfolio media paths are unique and point to non-empty public assets", async () => {
  const source = await readFile(new URL("../app/portfolio-data.ts", import.meta.url), "utf8");
  const mediaPaths = [...source.matchAll(/src:\s*"(?<path>\/works\/[^\"]+)"/g)].map(({ groups }) => groups.path);
  const uniqueMediaPaths = [...new Set(mediaPaths)];

  assert.equal(mediaPaths.length, 40);
  assert.equal(uniqueMediaPaths.length, 40);

  for (const path of uniqueMediaPaths) {
    const url = new URL(`../public${path}`, import.meta.url);
    await access(url);
    assert.ok((await stat(url)).size > 0, `${path} must not be empty`);
  }
});

test("portfolio data declares eight featured projects and every new asset", async () => {
  const source = await readFile(new URL("../app/portfolio-data.ts", import.meta.url), "utf8");

  assert.equal((source.match(/featuredOrder:\s*\d+/g) ?? []).length, 8);
  for (const name of expectedNewAssets) {
    assert.match(source, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
  assert.match(source, /category:\s*"ip"/);
  assert.match(source, /series:\s*\[/);
});
