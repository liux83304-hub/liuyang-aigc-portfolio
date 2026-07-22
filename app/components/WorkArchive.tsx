import type { CSSProperties } from "react";
import { assetPath } from "../asset-path";
import {
  archiveCategories,
  portfolioProjects,
  type PortfolioCategory,
  type PortfolioProject,
} from "../portfolio-data";

type WorkArchiveProps = {
  activeCategory: PortfolioCategory | "all";
  onCategoryChange: (category: PortfolioCategory | "all") => void;
  onOpen: (project: PortfolioProject, trigger: HTMLElement) => void;
};

export function WorkArchive({
  activeCategory,
  onCategoryChange,
  onOpen,
}: WorkArchiveProps) {
  const visibleProjects = activeCategory === "all"
    ? portfolioProjects
    : portfolioProjects.filter((project) => project.category === activeCategory);

  return (
    <section className="work-archive" id="archive">
      <header className="section-heading" data-reveal>
        <p>WORK ARCHIVE</p>
        <h2>完整作品库</h2>
        <p>按内容类型浏览全部图像、系列与视频项目。</p>
      </header>
      <div className="archive-filters" aria-label="作品分类">
        {archiveCategories.map(([value, label]) => (
          <button
            type="button"
            key={value}
            aria-pressed={value === activeCategory}
            onClick={() => onCategoryChange(value)}
          >
            {label}
          </button>
        ))}
      </div>
      {visibleProjects.length > 0 ? (
        <div className="archive-grid">
          {visibleProjects.map((project) => {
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
                data-reveal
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
      ) : (
        <div className="archive-empty" role="status">
          <p>该分类暂无作品</p>
          <button type="button" onClick={() => onCategoryChange("all")}>
            查看全部
          </button>
        </div>
      )}
    </section>
  );
}
