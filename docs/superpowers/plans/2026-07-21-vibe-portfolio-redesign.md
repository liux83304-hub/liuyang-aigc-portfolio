# AIGC 视觉设计师动态作品集 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将现有单页作品集升级为面向招聘方的深色“动态编辑部”式 AIGC 视觉设计师作品集，并纳入全部新增图片与视频。

**Architecture:** 使用静态 TypeScript 作品数据驱动页面；`PortfolioPage` 组合专注展示的区块组件并维护筛选与预览状态。原生 `requestAnimationFrame`、`IntersectionObserver` 和 CSS 变量负责动效，原生 `<dialog>` 负责可访问的全屏预览；素材预处理通过仅开发期使用的 Sharp 与 ffmpeg-static 完成。

**Tech Stack:** React 19、Next.js 16、vinext/Vite、TypeScript 5、CSS、Node.js 测试运行器、Sharp 0.35.3、ffmpeg-static 5.3.0。

**Baseline:** 当前 `.\node_modules\.bin\vinext.cmd build` 通过；`node --test tests/rendered-html.test.mjs` 的 2 个测试因仍断言已删除的 starter loading skeleton 而失败，本计划在 Task 3 将其替换为真实作品集断言。

## Global Constraints

- 主要受众为招聘方，首屏职业定位必须是“AIGC 视觉设计师”。
- 固定深色主题；不保留明暗主题切换。
- 不新增 GSAP、Three.js 或任何网站运行时依赖。
- 个人照片移至简介区并保留原始彩色。
- 先展示确认的 8 个精选项目，再展示包含全部新旧素材的完整作品库。
- 不覆盖 `个人作品/` 中的源文件，不删除旧作品，不虚构个人经历或商业成果。
- 使用 `NEXT_PUBLIC_BASE_PATH` 生成公开资源路径，保持 GitHub Pages 子路径兼容。
- 桌面启用强表现型动效；触摸设备与 `prefers-reduced-motion` 必须降级。
- 所有实现只触及作品集页面、素材脚本、公开作品资源、测试、元数据和对应样式。

---

## File Structure

- Modify: `package.json` — 增加素材准备命令和仅开发期转码依赖。
- Modify: `pnpm-lock.yaml` — 锁定 Sharp 与 ffmpeg-static。
- Create: `scripts/prepare-portfolio-media.mjs` — 复制源稿到公开资源时执行图片 WebP 和视频 H.264 转码，并支持 `--check`。
- Create: `app/portfolio-data.ts` — 作品类型、分类、精选顺序、系列关系和全部作品数据的唯一来源。
- Create: `app/asset-path.ts` — 统一处理 `NEXT_PUBLIC_BASE_PATH`。
- Modify: `app/page.tsx` — 只渲染 `PortfolioPage`。
- Create: `app/components/PortfolioPage.tsx` — 管理筛选、当前预览项目和触发元素。
- Create: `app/components/PortfolioNav.tsx` — 悬浮导航和简历入口。
- Create: `app/components/PortfolioHero.tsx` — 首屏大字排版和胶片轨道。
- Create: `app/components/SelectedWorks.tsx` — 8 个错落编排精选项目。
- Create: `app/components/ProfileSection.tsx` — 彩色证件照、经历和技能。
- Create: `app/components/WorkArchive.tsx` — 分类筛选与完整作品网格。
- Create: `app/components/MediaDialog.tsx` — 图片、系列与视频全屏预览。
- Create: `app/components/MotionController.tsx` — 单一 rAF 调度、滚动/指针 CSS 变量和 reveal 状态。
- Modify: `app/globals.css` — 固定深色设计系统、响应式布局、动效和 reduced-motion。
- Modify: `app/layout.tsx` — 更新元数据与固定深色色彩声明。
- Replace: `tests/rendered-html.test.mjs` — 移除陈旧 starter 骨架断言，验证实际作品集 SSR。
- Create: `tests/portfolio-assets.test.mjs` — 验证所有作品路径、精选数量、系列资源和源稿保护。
- Create: `tests/source-contracts.test.mjs` — 验证预览关闭、视频暂停、reduced-motion 和动效降级契约。

### Task 1: 建立可重复的新增素材处理管线

**Files:**
- Modify: `package.json`
- Modify: `pnpm-lock.yaml`
- Create: `scripts/prepare-portfolio-media.mjs`
- Create: `tests/portfolio-assets.test.mjs`
- Create: `public/works/25-camera-film-gold.webp`
- Create: `public/works/26-camera-meadow.webp`
- Create: `public/works/27-camera-sunset.webp`
- Create: `public/works/28-camera-studio.webp`
- Create: `public/works/29-camera-portrait.webp`
- Create: `public/works/30-forest-guardian-ip.webp`
- Create: `public/works/31-iphone-screen-protector.webp`
- Create: `public/works/cut-sync-video-web.mp4`
- Create: `public/works/robot-vacuum-web.mp4`

**Interfaces:**
- Consumes: `个人作品/` 中 7 张 PNG 与 2 个 MP4 源稿。
- Produces: `prepareMedia({ checkOnly?: boolean }): Promise<void>`；输出上述 9 个公开资源，供 `portfolio-data.ts` 使用。

- [ ] **Step 1: 写入会失败的资源测试**

在 `tests/portfolio-assets.test.mjs` 中写入：

```js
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
```

- [ ] **Step 2: 运行测试并确认缺少新资源**

Run: `node --test tests/portfolio-assets.test.mjs`

Expected: FAIL，首个错误包含 `ENOENT` 和 `25-camera-film-gold.webp`。

- [ ] **Step 3: 安装精确的开发期素材依赖**

Run: `pnpm add -D sharp@0.35.3 ffmpeg-static@5.3.0`

Expected: `package.json` 的 `devDependencies` 出现两个精确版本，`pnpm-lock.yaml` 更新；不向 `dependencies` 增加任何条目。

在 `package.json` 的 `scripts` 中增加：

```json
"media:prepare": "node scripts/prepare-portfolio-media.mjs",
"media:check": "node scripts/prepare-portfolio-media.mjs --check"
```

- [ ] **Step 4: 实现确定性的转码脚本**

创建 `scripts/prepare-portfolio-media.mjs`：

```js
import { spawn } from "node:child_process";
import { access, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ffmpegPath from "ffmpeg-static";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = path.join(root, "个人作品");
const outputRoot = path.join(root, "public", "works");
const checkOnly = process.argv.includes("--check");

export const images = [
  ["场景.png", "25-camera-film-gold.webp"],
  ["场景 (2).png", "26-camera-meadow.webp"],
  ["场景 (3).png", "27-camera-sunset.webp"],
  ["场景 (4).png", "28-camera-studio.webp"],
  ["场景 (6).png", "29-camera-portrait.webp"],
  ["森林守护者公益IP形象设计.png", "30-forest-guardian-ip.webp"],
  ["苹果手机钢化膜产品卖点图.png", "31-iphone-screen-protector.webp"],
];

export const videos = [
  ["卡点视频.mp4", "cut-sync-video-web.mp4"],
  ["扫地机器人.mp4", "robot-vacuum-web.mp4"],
];

async function requireOutput(fileName) {
  const output = path.join(outputRoot, fileName);
  await access(output);
  if ((await stat(output)).size === 0) throw new Error(`${fileName} is empty`);
}

function runFfmpeg(args) {
  if (!ffmpegPath) throw new Error("ffmpeg-static did not provide a binary");
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpegPath, args, { stdio: "inherit" });
    child.on("error", reject);
    child.on("exit", (code) => code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}`)));
  });
}

export async function prepareMedia() {
  await mkdir(outputRoot, { recursive: true });
  if (checkOnly) {
    for (const [, output] of [...images, ...videos]) await requireOutput(output);
    return;
  }

  for (const [input, output] of images) {
    await sharp(path.join(sourceRoot, input))
      .rotate()
      .webp({ quality: 82, effort: 5 })
      .toFile(path.join(outputRoot, output));
  }

  for (const [input, output] of videos) {
    await runFfmpeg([
      "-y", "-i", path.join(sourceRoot, input),
      "-vf", "scale=1920:-2:force_original_aspect_ratio=decrease",
      "-c:v", "libx264", "-preset", "medium", "-crf", "28",
      "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
      path.join(outputRoot, output),
    ]);
  }
}

await prepareMedia();
```

- [ ] **Step 5: 生成并验证公开素材**

Run: `node scripts/prepare-portfolio-media.mjs`

Expected: 7 个 WebP 和 2 个 MP4 出现在 `public/works/`，源目录文件时间与校验大小保持不变。

Run: `node scripts/prepare-portfolio-media.mjs --check`

Expected: exit 0，无错误输出。

Run: `node --test tests/portfolio-assets.test.mjs`

Expected: PASS。

- [ ] **Step 6: 提交素材管线**

```bash
git add package.json pnpm-lock.yaml scripts/prepare-portfolio-media.mjs tests/portfolio-assets.test.mjs public/works
git commit -m "feat: prepare new portfolio media"
```

### Task 2: 建立单一作品数据源与基础路径验证

**Files:**
- Create: `app/asset-path.ts`
- Create: `app/portfolio-data.ts`
- Modify: `tests/portfolio-assets.test.mjs`

**Interfaces:**
- Consumes: `public/works/` 中 24 张旧图、2 个旧视频和 Task 1 的 9 个新媒体文件。
- Produces: `PortfolioProject`、`PortfolioCategory`、`portfolioProjects`、`featuredProjects`、`archiveCategories`、`assetPath(path: string): string`。

- [ ] **Step 1: 扩展资源测试以要求 8 个精选项目与所有媒体路径**

在 `tests/portfolio-assets.test.mjs` 增加源码契约测试：

```js
import { readFile } from "node:fs/promises";

test("portfolio data declares eight featured projects and every new asset", async () => {
  const source = await readFile(new URL("../app/portfolio-data.ts", import.meta.url), "utf8");
  assert.equal((source.match(/featuredOrder:\s*\d+/g) ?? []).length, 8);
  for (const name of expected) assert.match(source, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(source, /category:\s*"ip"/);
  assert.match(source, /series:\s*\[/);
});
```

- [ ] **Step 2: 运行测试并确认数据文件缺失**

Run: `node --test tests/portfolio-assets.test.mjs`

Expected: FAIL with `ENOENT` for `app/portfolio-data.ts`。

- [ ] **Step 3: 创建统一资源路径函数**

创建 `app/asset-path.ts`：

```ts
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetPath(path: string) {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}
```

- [ ] **Step 4: 创建类型安全的作品数据**

创建 `app/portfolio-data.ts`，先定义完整接口：

```ts
export type PortfolioCategory = "video" | "scene" | "product" | "commerce" | "ip";
export type PortfolioMedia = { src: string; width?: number; height?: number; alt: string };
export type PortfolioProject = {
  id: string;
  title: string;
  category: PortfolioCategory;
  tag: string;
  kind: "image" | "video" | "series";
  media: PortfolioMedia[];
  featuredOrder?: number;
};
```

把 `app/page.tsx` 中的 24 张旧图逐项迁移到 `portfolioProjects`，文件名、宽高和标题保持不变，并按以下规则映射分类：浴室图为 `scene`；618/双11/京东活动图为 `commerce`；产品拆解、美妆和单品图为 `product`；Marshall 为 `product`。

加入 2 个旧视频：`第二集-web.mp4` 的 `featuredOrder` 为 1，`第三集-web.mp4` 不精选。加入以下新增项目对象：

```ts
{
  id: "camera-scene-series",
  title: "相机视觉场景系列",
  category: "scene",
  tag: "场景设计",
  kind: "series",
  featuredOrder: 4,
  media: [
    { src: "/works/25-camera-film-gold.webp", width: 2048, height: 1152, alt: "金色胶片环绕相机场景" },
    { src: "/works/26-camera-meadow.webp", width: 2048, height: 1152, alt: "花田中的相机场景" },
    { src: "/works/27-camera-sunset.webp", width: 2048, height: 1152, alt: "森林夕阳中的相机场景" },
    { src: "/works/28-camera-studio.webp", width: 2048, height: 1152, alt: "深蓝摄影棚相机场景" },
    { src: "/works/29-camera-portrait.webp", width: 2048, height: 1152, alt: "户外人物手持相机场景" },
  ],
},
{
  id: "forest-guardian-ip",
  title: "森林守护者公益 IP 形象设计",
  category: "ip",
  tag: "IP 设计",
  kind: "image",
  featuredOrder: 5,
  media: [{ src: "/works/30-forest-guardian-ip.webp", width: 1024, height: 1536, alt: "森林守护者公益 IP 角色" }],
},
{
  id: "iphone-screen-protector",
  title: "苹果手机钢化膜产品卖点图",
  category: "product",
  tag: "产品视觉",
  kind: "image",
  media: [{ src: "/works/31-iphone-screen-protector.webp", width: 1086, height: 1448, alt: "苹果手机钢化膜卖点展示" }],
},
{
  id: "cut-sync-video",
  title: "卡点视频",
  category: "video",
  tag: "动态剪辑",
  kind: "video",
  featuredOrder: 2,
  media: [{ src: "/works/cut-sync-video-web.mp4", alt: "卡点视频作品" }],
},
{
  id: "robot-vacuum-video",
  title: "扫地机器人视频",
  category: "video",
  tag: "产品视频",
  kind: "video",
  featuredOrder: 3,
  media: [{ src: "/works/robot-vacuum-web.mp4", alt: "扫地机器人产品视频" }],
},
```

为旧项目设置剩余精选顺序：Marshall 为 6、麦克风结构图为 7、奢宠修护面霜为 8。导出：

```ts
export const featuredProjects = portfolioProjects
  .filter((project) => project.featuredOrder !== undefined)
  .sort((a, b) => a.featuredOrder! - b.featuredOrder!);

export const archiveCategories = [
  ["all", "全部"], ["video", "视频"], ["scene", "场景设计"],
  ["product", "产品视觉"], ["commerce", "电商海报"], ["ip", "IP 设计"],
] as const;
```

- [ ] **Step 5: 运行资源与数据测试**

Run: `node --test tests/portfolio-assets.test.mjs`

Expected: PASS，8 个 `featuredOrder` 均存在，9 个新增媒体文件名均在数据源中出现。

- [ ] **Step 6: 提交数据模型**

```bash
git add app/asset-path.ts app/portfolio-data.ts tests/portfolio-assets.test.mjs
git commit -m "feat: model complete portfolio archive"
```

### Task 3: 实现静态页面结构与招聘导向文案

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/layout.tsx`
- Create: `app/components/PortfolioPage.tsx`
- Create: `app/components/PortfolioNav.tsx`
- Create: `app/components/PortfolioHero.tsx`
- Create: `app/components/SelectedWorks.tsx`
- Create: `app/components/ProfileSection.tsx`
- Create: `app/components/WorkArchive.tsx`
- Modify: `tests/rendered-html.test.mjs`

**Interfaces:**
- Consumes: Task 2 的 `portfolioProjects`、`featuredProjects`、`archiveCategories` 和 `assetPath`。
- Produces: SSR 可见的完整页面区块，以及 `onOpen(project, trigger)` 作品打开接口。

- [ ] **Step 1: 用实际作品集断言替换陈旧 starter 测试**

保留现有 `render()` helper，删除 `_sites-preview`、`react-loading-skeleton` 和 `codex-preview` 断言，改写为：

```js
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
```

- [ ] **Step 2: 构建并确认新页面断言失败**

Run: `.\node_modules\.bin\vinext.cmd build`

Expected: build PASS。

Run: `node --test tests/rendered-html.test.mjs`

Expected: FAIL，标题或 `AIGC VISUAL DESIGNER` 断言不匹配。

- [ ] **Step 3: 提前更新页面标题并将 page.tsx 缩减为组合入口**

在 `app/layout.tsx` 将 `metadata.title` 改为 `"刘洋 | AIGC 视觉设计师作品集"`；description 与深色 viewport 保留到 Task 6 更新。

```tsx
import { PortfolioPage } from "./components/PortfolioPage";

export default function Home() {
  return <PortfolioPage />;
}
```

- [ ] **Step 4: 实现导航与首屏**

`PortfolioNav` 渲染 `LY`、`#selected`、`#archive`、`#profile`、`#contact` 和 `assetPath("/resume.pdf")`。`PortfolioHero` 渲染：

```tsx
<section className="hero" id="top">
  <div className="hero-meta"><span>AIGC VISUAL DESIGNER</span><span>CHANGSHA · AVAILABLE</span></div>
  <h1 aria-label="刘洋，AIGC 视觉设计师"><span>刘洋</span><span>VISUAL</span><span>DESIGNER</span></h1>
  <p className="hero-summary">用生成式视觉、商业设计与动态叙事，把创意转化为完整、可观看的内容。</p>
  <a className="primary-action" href="#selected">查看作品</a>
  <div className="hero-film" aria-label="精选作品预览">{/* 前四个 featuredProjects */}</div>
</section>
```

- [ ] **Step 5: 实现精选、能力带、简介与联系区静态结构**

`SelectedWorks` 使用 `featuredProjects.map`，每个项目按钮包含 `data-tilt`、真实媒体比例、标题、tag 和 `onOpen(project, event.currentTarget)`。能力带文本固定为“AI 图像生成 · 商业视觉 · IP 设计 · 场景设计 · AI 视频 · 剪辑与分镜”。

`ProfileSection` 使用 `assetPath("/profile.jpg")`，不得添加 `filter: grayscale`。保留现有教育、培训和 GPA 内容，岗位文字改为“AIGC 视觉设计师”。

`WorkArchive` 先渲染全部项目，分类按钮包含 `aria-pressed`，项目按钮调用相同 `onOpen`。

`PortfolioPage` 暂时用 `useState<PortfolioProject | null>(null)` 记录预览项目，并在预览非空时渲染文本占位 `<div data-dialog-placeholder>`，下一任务替换为真实对话框。

`PortfolioPage.tsx` 文件首行必须是 `"use client";`；其余纯展示组件不单独声明 client boundary。

- [ ] **Step 6: 构建并运行 SSR 测试**

Run: `.\node_modules\.bin\vinext.cmd build`

Expected: PASS。

Run: `node --test tests/rendered-html.test.mjs`

Expected: PASS。

- [ ] **Step 7: 提交静态页面**

```bash
git add app/page.tsx app/layout.tsx app/components tests/rendered-html.test.mjs
git commit -m "feat: build editorial portfolio structure"
```

### Task 4: 实现筛选与可访问全屏预览

**Files:**
- Modify: `app/components/PortfolioPage.tsx`
- Modify: `app/components/WorkArchive.tsx`
- Create: `app/components/MediaDialog.tsx`
- Create: `tests/source-contracts.test.mjs`

**Interfaces:**
- Consumes: `PortfolioProject` 和打开作品时的 `HTMLElement` 触发器。
- Produces: `MediaDialog({ project, onClose })`；真实分类筛选；图片、系列、视频预览行为。

- [ ] **Step 1: 写预览行为源码契约测试**

创建 `tests/source-contracts.test.mjs`：

```js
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
```

- [ ] **Step 2: 运行测试并确认组件缺失**

Run: `node --test tests/source-contracts.test.mjs`

Expected: FAIL with `ENOENT` for `MediaDialog.tsx`。

- [ ] **Step 3: 实现原生 dialog 与媒体错误状态**

`MediaDialog` 使用 `useRef<HTMLDialogElement>`、`useState(0)` 和 `useState(false)`。项目变化时把索引和错误状态归零并调用 `showModal()`。渲染规则：

```tsx
{project.kind === "video" ? (
  <video ref={videoRef} src={assetPath(media.src)} controls preload="metadata" onError={() => setFailed(true)} />
) : (
  <img src={assetPath(media.src)} alt={media.alt} onError={() => setFailed(true)} />
)}
```

关闭函数必须执行：

```ts
const close = () => {
  const video = videoRef.current;
  if (video) { video.pause(); video.currentTime = 0; }
  dialogRef.current?.close();
  onClose();
};
```

对话框添加 `onCancel={(event) => { event.preventDefault(); close(); }}`；仅当 `event.target === event.currentTarget` 时允许遮罩点击关闭。系列项目显示上一张、下一张和 `${index + 1} / ${project.media.length}`，文档级 `keydown` 只在系列项目打开时响应左右方向键。

- [ ] **Step 4: 实现筛选与焦点恢复**

`PortfolioPage` 保存 `activeCategory`、`activeProject` 和 `lastTriggerRef`。`openProject(project, trigger)` 先保存触发器，再设置项目。关闭后调用 `lastTriggerRef.current?.focus()`。

`WorkArchive` 根据：

```ts
const visibleProjects = activeCategory === "all"
  ? portfolioProjects
  : portfolioProjects.filter((project) => project.category === activeCategory);
```

更新网格；空结果渲染“该分类暂无作品”和“查看全部”按钮。

- [ ] **Step 5: 运行契约、构建和 SSR 测试**

Run: `node --test tests/source-contracts.test.mjs tests/portfolio-assets.test.mjs`

Expected: PASS。

Run: `.\node_modules\.bin\vinext.cmd build`

Expected: PASS。

Run: `node --test tests/rendered-html.test.mjs`

Expected: PASS。

- [ ] **Step 6: 提交交互功能**

```bash
git add app/components/PortfolioPage.tsx app/components/WorkArchive.tsx app/components/MediaDialog.tsx tests/source-contracts.test.mjs
git commit -m "feat: add portfolio filters and media preview"
```

### Task 5: 实现原生强表现型动效与响应式设计系统

**Files:**
- Create: `app/components/MotionController.tsx`
- Modify: `app/components/PortfolioPage.tsx`
- Modify: `app/globals.css`
- Modify: `tests/source-contracts.test.mjs`

**Interfaces:**
- Consumes: 页面上的 `[data-reveal]`、`[data-tilt]` 和 `.portfolio-root`。
- Produces: `--scroll-progress`、`--pointer-x`、`--pointer-y`、`--tilt-x`、`--tilt-y` CSS 变量；`.is-visible` 状态；自定义光标。

- [ ] **Step 1: 添加动效与降级契约测试**

```js
test("motion controller and CSS provide accessible fallbacks", async () => {
  const [motion, css] = await Promise.all([
    readFile(new URL("../app/components/MotionController.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);
  assert.match(motion, /requestAnimationFrame/);
  assert.match(motion, /IntersectionObserver/);
  assert.match(motion, /matchMedia\("\(prefers-reduced-motion: reduce\)"\)/);
  assert.match(motion, /navigator\.maxTouchPoints/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /@media \(max-width: 640px\)/);
  assert.match(css, /\.hero-film/);
  assert.doesNotMatch(css, /filter:\s*grayscale/);
});
```

- [ ] **Step 2: 运行测试并确认 MotionController 缺失**

Run: `node --test tests/source-contracts.test.mjs`

Expected: FAIL with `ENOENT` for `MotionController.tsx`。

- [ ] **Step 3: 实现单一动画调度器**

`MotionController` 在 effect 中检测 reduced motion 和触摸设备。若 reduced motion 为真，给所有 `[data-reveal]` 添加 `.is-visible` 并返回。否则：

- 创建一个共享 `frame` id 和 `schedule()`，任何 pointer/scroll 事件只在没有待处理帧时调用一次 `requestAnimationFrame`。
- 帧内更新根元素的 `--scroll-progress`、`--pointer-x` 和 `--pointer-y`。
- 使用事件委托找到最近的 `[data-tilt]`，只对当前卡片更新 `--tilt-x` 与 `--tilt-y`；离开时归零。
- 使用 `IntersectionObserver({ threshold: 0.12, rootMargin: "0px 0px -10% 0px" })` 添加 `.is-visible`。
- cleanup 中移除监听、disconnect observer 并 cancelAnimationFrame。

组件返回 `<div className="cursor" aria-hidden="true" />`；触摸设备不渲染该元素。

- [ ] **Step 4: 用确认的动态编辑部设计替换 globals.css**

固定 token：

```css
:root {
  --bg: #080808;
  --surface: #111113;
  --paper: #f0eee8;
  --text: #f6f5f0;
  --muted: #9b9ba0;
  --line: rgba(255,255,255,.16);
  --accent: #caff35;
  --scroll-progress: 0;
  --pointer-x: .5;
  --pointer-y: .5;
}
```

实现以下确定样式：导航高度 64px 且 sticky；hero 最小高度为 `calc(100svh - 64px)`；主标题使用 `clamp(4.5rem, 13vw, 12rem)`；胶片轨道桌面旋转 `-4deg` 并通过 `translate3d(calc(var(--scroll-progress) * -12vw),0,0)` 横移；精选区使用 12 列 grid 和错落跨列；个人简介区使用 `--paper` 背景且照片不加滤镜；dialog 使用 fixed backdrop 和 `max-width: min(92vw, 1440px)`。

响应式规则：920px 以下收敛为 6 列；640px 以下单列、标题稳定换行、导航仅保留品牌/作品/简历、胶片轨道变为可横向阅读媒体带、关闭 `.cursor` 和卡片倾斜。

reduced-motion 规则：

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  [data-reveal] { opacity: 1; transform: none; }
  .hero-film, [data-tilt] { transform: none !important; }
  .cursor { display: none; }
}
```

- [ ] **Step 5: 运行 lint、契约测试和构建**

Run: `.\node_modules\.bin\eslint.cmd . --ignore-pattern dist --ignore-pattern .next`

Expected: exit 0。

Run: `node --test tests/source-contracts.test.mjs tests/portfolio-assets.test.mjs`

Expected: PASS。

Run: `.\node_modules\.bin\vinext.cmd build`

Expected: PASS。

- [ ] **Step 6: 提交动效与样式**

```bash
git add app/components/MotionController.tsx app/components/PortfolioPage.tsx app/globals.css tests/source-contracts.test.mjs
git commit -m "feat: add native editorial motion system"
```

### Task 6: 更新元数据、完成全量验证与视觉验收

**Files:**
- Modify: `app/layout.tsx`
- Modify: `tests/rendered-html.test.mjs`

**Interfaces:**
- Consumes: 完整页面、全部媒体、固定深色设计系统。
- Produces: 招聘导向 SEO 元数据、通过的自动测试和桌面/平板/手机视觉验收记录。

- [ ] **Step 1: 写入元数据断言**

在 `tests/rendered-html.test.mjs` 增加：

```js
assert.match(html, /<meta name="description" content="刘洋的 AIGC 视觉设计师作品集/);
assert.match(html, /<meta name="color-scheme" content="dark"/);
assert.match(html, /href="\/resume\.pdf"/);
assert.match(html, /href="tel:13632591147"/);
assert.match(html, /href="mailto:3116730465@qq\.com"/);
```

- [ ] **Step 2: 更新 layout 元数据**

```ts
export const metadata: Metadata = {
  title: "刘洋 | AIGC 视觉设计师作品集",
  description: "刘洋的 AIGC 视觉设计师作品集，展示 AI 图像生成、商业视觉、IP 设计、场景设计、AI 视频与剪辑作品。",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: "#080808",
};
```

- [ ] **Step 3: 运行完整自动验证**

Run: `node scripts/prepare-portfolio-media.mjs --check`

Expected: exit 0。

Run: `.\node_modules\.bin\eslint.cmd . --ignore-pattern dist --ignore-pattern .next`

Expected: exit 0。

Run: `.\node_modules\.bin\vinext.cmd build`

Expected: PASS。

Run: `node --test tests/rendered-html.test.mjs tests/portfolio-assets.test.mjs tests/source-contracts.test.mjs`

Expected: all tests PASS。基线中两个 starter skeleton 测试失败的问题必须已被实际作品集断言替换。

- [ ] **Step 4: 启动本地站点并验证核心交互**

Run: `.\node_modules\.bin\vinext.cmd dev`

Expected: 输出本地预览 URL 且首页返回 200。

使用浏览器依次验证：分类按钮真实更新项目；图片打开并关闭；相机系列左右切换；视频播放后关闭会停止声音和进度；`Escape` 关闭；关闭后焦点返回原作品按钮；电话、邮箱和简历链接正确。

- [ ] **Step 5: 完成三视口视觉对照**

在 1440px、1024px 和 390px 宽度分别截图，并与 `.superpowers/brainstorm/194-1784602726/content/editorial-expanded-color.html` 对照以下至少五点：首屏文案与比例、深色/酸性绿配色、胶片轨道、精选作品错落布局、彩色个人照片、完整作品库、移动端换行与无横向溢出。

启用系统 reduced-motion 后再次检查：内容直接可见、胶片不持续移动、自定义光标隐藏、筛选和预览仍可用。

- [ ] **Step 6: 修复视觉验收发现的问题并重复完整验证**

只修复上述对照中可复现的问题。每次修改后重复 Step 3，并重新截取受影响视口；当没有可修复的可见偏差、缺图、视频失效或交互阻断时结束。

- [ ] **Step 7: 提交最终元数据与验收修复**

```bash
git add app/layout.tsx tests/rendered-html.test.mjs app/globals.css app/components
git commit -m "test: verify animated AIGC portfolio"
```
