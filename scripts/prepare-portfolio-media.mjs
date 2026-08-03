import { spawn } from "node:child_process";
import { access, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ffmpegPath from "ffmpeg-static";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = path.join(root, "个人作品");
const episodeSourceRoot = path.join(root, "作品");
const outputRoot = path.join(root, "public", "works");
const cliCheckOnly = process.argv.includes("--check");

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

export const episodeVideos = [
  ["我靠爸爸的臭马桶，发家致富了-第16集.mp4", "toilet-fortune-episode-16-web.mp4"],
  ["我靠爸爸的臭马桶，发家致富了-第17集.mp4", "toilet-fortune-episode-17-web.mp4"],
  ["我靠爸爸的臭马桶，发家致富了-第18集.mp4", "toilet-fortune-episode-18-web.mp4"],
  ["我靠爸爸的臭马桶，发家致富了-第30集.mp4", "toilet-fortune-episode-30-web.mp4"],
  ["我靠爸爸的臭马桶，发家致富了-第35集.mp4", "toilet-fortune-episode-35-web.mp4"],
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

export async function prepareMedia({ checkOnly = cliCheckOnly } = {}) {
  await mkdir(outputRoot, { recursive: true });
  if (checkOnly) {
    for (const [, output] of [...images, ...videos, ...episodeVideos]) await requireOutput(output);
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

  for (const [input, output] of episodeVideos) {
    await runFfmpeg([
      "-y", "-i", path.join(episodeSourceRoot, input),
      "-vf", "scale=540:-2:force_original_aspect_ratio=decrease,format=yuv420p",
      "-c:v", "libx264", "-preset", "medium", "-crf", "28",
      "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
      path.join(outputRoot, output),
    ]);
  }
}

await prepareMedia();
