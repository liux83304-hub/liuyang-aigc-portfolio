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
