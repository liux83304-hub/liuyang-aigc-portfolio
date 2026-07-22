import type { Metadata, Viewport } from "next";
import { assetPath } from "./asset-path";
import "./globals.css";

export const metadata: Metadata = {
  title: "刘洋 | AIGC 视觉设计师作品集",
  description: "刘洋的 AIGC 视觉设计师作品集，展示 AI 图像生成、商业视觉、IP 设计、场景设计、AI 视频与剪辑作品。",
  icons: {
    icon: assetPath("/favicon.svg"),
    shortcut: assetPath("/favicon.svg"),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: "#080808",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
