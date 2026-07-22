import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("media dialog pauses video and supports native modal close", async () => {
  const source = await readFile(new URL("../app/components/MediaDialog.tsx", import.meta.url), "utf8");
  assert.match(source, /showModal\(\)/);
  assert.match(source, /video\.pause\(\)/);
  assert.match(source, /video\.currentTime = 0/);
  assert.match(source, /event\.key === "ArrowRight"/);
  assert.match(source, /event\.key === "ArrowLeft"/);
  assert.match(source, /onCancel/);
});

test("archive filtering and preview focus are controlled by the portfolio page", async () => {
  const [pageSource, archiveSource] = await Promise.all([
    readFile(new URL("../app/components/PortfolioPage.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/WorkArchive.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(pageSource, /activeCategory/);
  assert.match(
    pageSource,
    /const trigger = lastTriggerRef\.current;\s*lastTriggerRef\.current = null;\s*setActiveProject\(null\);\s*trigger\?\.focus\(\);/,
  );
  assert.match(archiveSource, /project\.category === activeCategory/);
  assert.match(archiveSource, /aria-pressed=\{value === activeCategory\}/);
  assert.match(archiveSource, /该分类暂无作品/);
  assert.match(archiveSource, /查看全部/);
});

test("motion controller and CSS provide accessible fallbacks", async () => {
  const [motion, css] = await Promise.all([
    readFile(new URL("../app/components/MotionController.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);
  assert.match(motion, /requestAnimationFrame/);
  assert.match(motion, /IntersectionObserver/);
  assert.match(motion, /matchMedia\("\(prefers-reduced-motion: reduce\)"\)/);
  assert.match(motion, /navigator\.maxTouchPoints/);
  assert.match(motion, /classList\.toggle\("has-custom-cursor", canUseCursor\)/);
  assert.match(motion, /record\.removedNodes/);
  assert.match(motion, /observer\.unobserve/);
  assert.match(motion, /new Set<HTMLElement>\(\)/);
  assert.match(motion, /tiltedElements\.add\(activeTilt\)/);
  assert.match(motion, /tiltedElements\.delete\(element\)/);
  assert.match(motion, /tiltedElements\.forEach/);
  assert.match(motion, /removeProperty\("--tilt-x"\)/);
  assert.match(motion, /removeProperty\("--tilt-y"\)/);
  assert.match(motion, /tiltedElements\.clear\(\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /@media \(max-width: 640px\)/);
  assert.match(css, /\.hero-film/);
  assert.match(css, /\.portfolio-root\.has-custom-cursor,/);
  assert.match(css, /body:has\(\.media-dialog\[open\]\) \.cursor/);
  assert.match(css, /\.media-dialog,\s*\.media-dialog \*\s*{\s*cursor: auto;/);
  assert.doesNotMatch(css, /filter:\s*grayscale/);
});

test("portfolio page mounts one controller and declares reveal targets", async () => {
  const [page, hero, selected, archive, profile, contact] = await Promise.all([
    readFile(new URL("../app/components/PortfolioPage.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/PortfolioHero.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/SelectedWorks.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/WorkArchive.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/ProfileSection.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/ContactSection.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(page, /import \{ MotionController \}/);
  assert.match(page, /<main className="portfolio-root">/);
  assert.equal(page.match(/<MotionController \/>/g)?.length, 1);
  for (const source of [hero, selected, archive, profile, contact]) {
    assert.match(source, /data-reveal/);
  }
});
