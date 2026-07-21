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
  assert.match(html, /<title>刘洋 \| AIGC 视觉设计师作品集<\/title>/);
  assert.match(html, /AIGC VISUAL DESIGNER/);
  assert.match(html, /精选作品/);
  assert.match(html, /完整作品库/);
  assert.match(html, /森林守护者公益 IP 形象设计/);
  assert.match(html, /查看简历/);
  assert.doesNotMatch(html, /切换明暗模式|codex-preview|Your site is taking shape/);
});
