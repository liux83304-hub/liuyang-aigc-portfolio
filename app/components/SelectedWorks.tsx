import type { CSSProperties } from "react";
import { assetPath } from "../asset-path";
import { featuredProjects, type PortfolioProject } from "../portfolio-data";

type SelectedWorksProps = {
  onOpen: (project: PortfolioProject, trigger: HTMLButtonElement) => void;
};

export function SelectedWorks({ onOpen }: SelectedWorksProps) {
  return (
    <section className="selected-works" id="selected">
      <header className="section-heading" data-reveal>
        <p>SELECTED WORKS</p>
        <h2>精选作品</h2>
        <p>八个项目，快速了解图像生成、场景、IP 与动态内容能力。</p>
      </header>
      <div className="selected-grid">
        {featuredProjects.map((project) => {
          const media = project.media[0];
          const mediaStyle = {
            aspectRatio:
              media.width && media.height
                ? `${media.width} / ${media.height}`
                : "16 / 9",
          } satisfies CSSProperties;

          return (
            <button
              className="selected-project"
              type="button"
              data-reveal
              data-tilt
              key={project.id}
              onClick={(event) => onOpen(project, event.currentTarget)}
            >
              <span className="project-media" style={mediaStyle}>
                {project.kind === "video" ? (
                  <video
                    src={assetPath(media.src)}
                    aria-label={media.alt}
                    width={media.width}
                    height={media.height}
                    muted
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <img
                    src={assetPath(media.src)}
                    alt={media.alt}
                    width={media.width}
                    height={media.height}
                    loading="lazy"
                  />
                )}
              </span>
              <span className="project-meta">
                <span>{project.tag}</span>
                <strong>{project.title}</strong>
              </span>
            </button>
          );
        })}
      </div>
      <p className="capability-band">
        AI 图像生成 · 商业视觉 · IP 设计 · 场景设计 · AI 视频 · 剪辑与分镜
      </p>
    </section>
  );
}
