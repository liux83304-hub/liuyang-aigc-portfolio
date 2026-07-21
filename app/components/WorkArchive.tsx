import type { CSSProperties } from "react";
import { assetPath } from "../asset-path";
import {
  archiveCategories,
  portfolioProjects,
  type PortfolioProject,
} from "../portfolio-data";

type WorkArchiveProps = {
  onOpen: (project: PortfolioProject, trigger: HTMLButtonElement) => void;
};

export function WorkArchive({ onOpen }: WorkArchiveProps) {
  return (
    <section className="work-archive" id="archive">
      <header className="section-heading">
        <p>WORK ARCHIVE</p>
        <h2>完整作品库</h2>
        <p>按内容类型浏览全部图像、系列与视频项目。</p>
      </header>
      <div className="archive-filters" aria-label="作品分类">
        {archiveCategories.map(([value, label]) => (
          <button
            type="button"
            key={value}
            aria-pressed={value === "all"}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="archive-grid">
        {portfolioProjects.map((project) => {
          const media = project.media[0];
          const mediaStyle = {
            aspectRatio:
              media.width && media.height
                ? `${media.width} / ${media.height}`
                : "16 / 9",
          } satisfies CSSProperties;

          return (
            <button
              className="archive-project"
              type="button"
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
                    preload="none"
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
    </section>
  );
}
