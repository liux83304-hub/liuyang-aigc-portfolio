"use client";

import { useEffect, useMemo, useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const assetPath = (path: string) => `${basePath}${path}`;

type Work = {
  title: string;
  file: string;
  width: number;
  height: number;
  category: "wide" | "landscape" | "portrait";
  tag: string;
};

const works: Work[] = [
  { title: "麦克风结构图", file: "01-麦克风结构图.webp", width: 1086, height: 1448, category: "portrait", tag: "产品拆解" },
  { title: "高端真皮女包", file: "02-高端真皮女包.webp", width: 1086, height: 1448, category: "portrait", tag: "产品视觉" },
  { title: "双11数码促销", file: "03-双11数码促销.webp", width: 1672, height: 941, category: "landscape", tag: "电商海报" },
  { title: "笔记本电脑拆解图", file: "04-笔记本电脑拆解图.webp", width: 1024, height: 1536, category: "portrait", tag: "产品拆解" },
  { title: "手机拆解图", file: "05-手机拆解图.webp", width: 1024, height: 1536, category: "portrait", tag: "产品拆解" },
  { title: "618数码家电大促", file: "06-618数码家电大促.webp", width: 1672, height: 941, category: "landscape", tag: "电商海报" },
  { title: "玻尿酸补水精华", file: "07-玻尿酸补水精华.webp", width: 1086, height: 1448, category: "portrait", tag: "美妆视觉" },
  { title: "奢宠修护面霜", file: "08-奢宠修护面霜.webp", width: 1086, height: 1448, category: "portrait", tag: "美妆视觉" },
  { title: "明亮浴室浴缸", file: "09-明亮浴室浴缸.webp", width: 1915, height: 821, category: "wide", tag: "空间场景" },
  { title: "暗调豪华浴室", file: "10-暗调豪华浴室.webp", width: 1915, height: 821, category: "wide", tag: "空间场景" },
  { title: "智能马桶浴室", file: "11-智能马桶浴室.webp", width: 1915, height: 821, category: "wide", tag: "空间场景" },
  { title: "城市景观浴室", file: "12-城市景观浴室.webp", width: 1915, height: 821, category: "wide", tag: "空间场景" },
  { title: "负离子吹风机", file: "13-负离子吹风机.webp", width: 1086, height: 1448, category: "portrait", tag: "产品视觉" },
  { title: "防风金属打火机", file: "14-防风金属打火机.webp", width: 1086, height: 1448, category: "portrait", tag: "产品视觉" },
  { title: "轻弹运动鞋", file: "15-轻弹运动鞋.webp", width: 1086, height: 1448, category: "portrait", tag: "产品视觉" },
  { title: "多肽紧致修护霜", file: "16-多肽紧致修护霜.webp", width: 1024, height: 1536, category: "portrait", tag: "美妆视觉" },
  { title: "神经酰胺屏障修护", file: "17-神经酰胺屏障修护.webp", width: 1024, height: 1536, category: "portrait", tag: "美妆视觉" },
  { title: "京东夏日清凉购", file: "18-京东夏日清凉购.webp", width: 1672, height: 941, category: "landscape", tag: "电商海报" },
  { title: "Marshall音箱海报", file: "19-Marshall音箱海报.webp", width: 1672, height: 941, category: "landscape", tag: "产品海报" },
  { title: "618年中数码大促", file: "20-618年中数码大促.webp", width: 1672, height: 941, category: "landscape", tag: "电商海报" },
  { title: "618办公数码节", file: "21-618办公数码节.webp", width: 1672, height: 941, category: "landscape", tag: "电商海报" },
  { title: "618电竞数码狂欢", file: "22-618电竞数码狂欢.webp", width: 1672, height: 941, category: "landscape", tag: "电商海报" },
  { title: "双11美妆盛典", file: "23-双11美妆盛典.webp", width: 1672, height: 941, category: "landscape", tag: "电商海报" },
  { title: "双11卫浴焕新节", file: "24-双11卫浴焕新节.webp", width: 1672, height: 941, category: "landscape", tag: "电商海报" },
];

const videos = [
  { title: "AI 漫剧视频作品 02", file: "第二集-web.mp4" },
  { title: "AI 漫剧视频作品 03", file: "第三集-web.mp4" },
];

const skills = ["AI 漫剧制作", "提示词设计", "短视频剪辑", "分镜思维", "电商海报", "产品视觉", "画面审美", "内容生产流程"];

export default function Home() {
  const [theme, setTheme] = useState<"system" | "light" | "dark">("system");
  const grouped = useMemo(
    () => ({
      wide: works.filter((work) => work.category === "wide"),
      landscape: works.filter((work) => work.category === "landscape"),
      portrait: works.filter((work) => work.category === "portrait"),
    }),
    [],
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const switchTheme = () => {
    setTheme((current) => (current === "system" ? "dark" : current === "dark" ? "light" : "system"));
  };

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#top" aria-label="返回首页">LY</a>
        <div className="nav-links" aria-label="页面导航">
          <a href="#work">作品</a>
          <a href="#profile">经历</a>
          <a href="#contact">联系</a>
          <button type="button" onClick={switchTheme} aria-label="切换明暗模式">
            {theme === "system" ? "系统" : theme === "dark" ? "深色" : "浅色"}
          </button>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy reveal">
          <p className="eyebrow">AIGC Designer Portfolio</p>
          <h1>刘洋</h1>
          <p className="hero-title">AI 漫剧制作 / 短视频剪辑 / AIGC 内容创作助理</p>
          <p className="hero-text">
            以稳定的内容生产流程、克制的画面判断和持续学习能力，参与 AI 漫剧、短视频与商业视觉内容制作。
          </p>
          <div className="hero-actions">
            <a href="#work">查看作品</a>
            <a href={assetPath("/resume.pdf")} target="_blank" rel="noreferrer">下载简历</a>
          </div>
        </div>
        <figure className="portrait-card reveal">
          <img src={assetPath("/profile.jpg")} alt="刘洋寸照" />
          <figcaption>
            <span>湖南 · 本科</span>
            <strong>工程管理 / GPA 3.73</strong>
          </figcaption>
        </figure>
      </section>

      <section className="intro-grid reveal" aria-label="个人概览">
        <div>
          <span className="meta-label">Focus</span>
          <p>AI 漫剧、短视频、AIGC 商业内容</p>
        </div>
        <div>
          <span className="meta-label">Training</span>
          <p>巧匠 AI 漫剧创作营，覆盖图片生成、视频生成、剪辑与剧本分镜</p>
        </div>
        <div>
          <span className="meta-label">Available</span>
          <p>求职 / 实习 / 内容创作助理岗位</p>
        </div>
      </section>

      <section className="section reveal" id="profile">
        <div className="section-head">
          <p className="eyebrow">Profile</p>
          <h2>清晰执行，稳定产出。</h2>
          <p>从 AIGC 生成、提示词、角色与场景控制，到剪映剪辑和分镜表达，能够按流程推进内容制作。</p>
        </div>
        <div className="profile-layout">
          <div className="skill-panel">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
          <div className="timeline">
            <article>
              <span>2026.6 - 至今</span>
              <h3>巧匠 AI 漫剧创作营学员</h3>
              <p>系统学习 AI 漫剧制作流程，训练提示词、风格控制、角色库、场景道具、运镜景别、剪辑与剧本改编。</p>
            </article>
            <article>
              <span>2022.9 - 2026.6</span>
              <h3>湖南财政经济学院 · 工程管理</h3>
              <p>本科在读，绩点 3.73；获得校级三好学生、一等奖学金及 BIM 设计创新大赛三等奖。</p>
            </article>
            <article>
              <span>2022 - 2025</span>
              <h3>多岗位执行与服务经验</h3>
              <p>具备资料整理、现场沟通、SOP 执行与稳定交付经验，能适应内容生产中的协作节奏。</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="section-head reveal">
          <p className="eyebrow">Selected Works</p>
          <h2>按画幅完整展示作品。</h2>
          <p>保留每张作品的原始比例，不裁切画面；横幅、横版海报、竖版视觉分别排列，便于招聘方快速判断视觉能力。</p>
        </div>

        <WorkGroup title="超宽空间场景" description="1915 × 821，适合展示空间氛围、产品场景与横向叙事。" works={grouped.wide} className="wide-grid" />
        <WorkGroup title="横版电商与产品海报" description="1672 × 941，适合活动主视觉、促销海报和商品传播。" works={grouped.landscape} className="landscape-grid" />
        <WorkGroup title="竖版产品与美妆视觉" description="2:3 / 3:4 画幅，适合产品拆解、详情页视觉和社媒投放。" works={grouped.portrait} className="portrait-grid" />

        <div className="work-group reveal">
          <div className="group-head">
            <h3>AI 漫剧视频</h3>
            <p>视频作品保留原文件播放，展示 AIGC 内容转化与剪辑方向。</p>
          </div>
          <div className="video-grid">
            {videos.map((video) => (
              <article className="video-card" key={video.file}>
                <video src={assetPath(`/works/${video.file}`)} controls preload="metadata" />
                <div>
                  <span>Video</span>
                  <h4>{video.title}</h4>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact reveal" id="contact">
        <p className="eyebrow">Contact</p>
        <h2>期待加入成熟的内容与设计团队。</h2>
        <div className="contact-links">
          <a href="tel:13632591147">13632591147</a>
          <a href="mailto:3116730465@qq.com">3116730465@qq.com</a>
          <a href={assetPath("/resume.pdf")} target="_blank" rel="noreferrer">PDF 简历</a>
        </div>
      </section>
    </main>
  );
}

function WorkGroup({ title, description, works, className }: { title: string; description: string; works: Work[]; className: string }) {
  return (
    <div className="work-group reveal">
      <div className="group-head">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className={`work-grid ${className}`}>
        {works.map((work) => (
          <article className="work-card" key={work.file} style={{ "--ratio": `${work.width} / ${work.height}` } as React.CSSProperties}>
            <img src={assetPath(`/works/${work.file}`)} alt={work.title} width={work.width} height={work.height} loading="lazy" />
            <div>
              <span>{work.tag}</span>
              <h4>{work.title}</h4>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
