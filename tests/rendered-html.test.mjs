import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the AIGC visual designer portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  const videoDimensions = {
    "/works/第二集-web.mp4": [540, 960],
    "/works/第三集-web.mp4": [540, 960],
    "/works/cut-sync-video-web.mp4": [1920, 1080],
    "/works/robot-vacuum-web.mp4": [1920, 1080],
    "/works/toilet-fortune-episode-16-web.mp4": [540, 960],
    "/works/toilet-fortune-episode-17-web.mp4": [540, 960],
    "/works/toilet-fortune-episode-18-web.mp4": [540, 960],
    "/works/toilet-fortune-episode-30-web.mp4": [540, 960],
    "/works/toilet-fortune-episode-35-web.mp4": [540, 960],
  };

  assert.match(html, /<title>刘洋 \| AIGC 视觉设计师作品集<\/title>/);
  assert.match(html, /<meta name="description" content="刘洋的 AIGC 视觉设计师作品集/);
  assert.match(html, /<meta name="color-scheme" content="dark"/);
  assert.match(html, /<meta name="theme-color" content="#080808"/);
  assert.match(html, /href="\/resume\.pdf"/);
  assert.match(html, /href="tel:13632591147"/);
  assert.match(html, /href="mailto:3116730465@qq\.com"/);
  assert.match(html, /AIGC VISUAL DESIGNER/);
  assert.match(html, /SHENZHEN · AVAILABLE/);
  assert.match(html, /刘洋 · 广东深圳/);
  assert.match(html, /爸爸的遗产是臭马桶/);
  assert.match(html, /项目共 50 集/);
  assert.match(html, /负责其中 5 集/);
  assert.match(html, /2026\.7\.10/);
  assert.match(html, /本科毕业/);
  assert.match(html, /毕业证和学位证/);
  assert.match(html, /绩点 3\.73/);
  assert.match(html, /可立即到岗/);
  assert.doesNotMatch(
    html,
    /CHANGSHA · AVAILABLE|本科在读|多岗位执行与服务经验/,
  );
  assert.match(html, /精选作品/);
  assert.match(html, /完整作品库/);
  assert.match(html, /我靠爸爸的臭马桶，发家致富了》第16集/);
  assert.match(html, /我靠爸爸的臭马桶，发家致富了》第35集/);
  assert.match(html, /森林守护者公益 IP 形象设计/);
  assert.match(html, /查看简历/);
  assert.doesNotMatch(html, /切换明暗模式|codex-preview|Your site is taking shape/);

  const videoTags = html.match(/<video\b[^>]*>/g) ?? [];
  assert.ok(videoTags.length > 0);
  for (const tag of videoTags) {
    const src = tag.match(/\bsrc="([^"]+)"/)?.[1];
    assert.ok(src in videoDimensions, `unexpected video source: ${src}`);
    const [width, height] = videoDimensions[src];
    assert.match(tag, new RegExp(`\\bwidth="${width}"`));
    assert.match(tag, new RegExp(`\\bheight="${height}"`));
  }
});
