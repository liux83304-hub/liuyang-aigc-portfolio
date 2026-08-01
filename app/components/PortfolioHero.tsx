import { assetPath } from "../asset-path";
import { featuredProjects } from "../portfolio-data";

export function PortfolioHero() {
  return (
    <section className="hero" id="top">
      <div className="hero-meta">
        <span>AIGC VISUAL DESIGNER</span>
        <span>SHENZHEN · AVAILABLE</span>
      </div>
      <h1 aria-label="刘洋，AIGC 视觉设计师" data-reveal>
        <span>刘洋</span>
        <span>VISUAL</span>
        <span>DESIGNER</span>
      </h1>
      <p className="hero-summary">
        用生成式视觉、商业设计与动态叙事，把创意推进到可上线的完整内容。
      </p>
      <a className="primary-action" href="#selected">
        查看作品
      </a>
      <div className="hero-film" aria-label="精选作品预览">
        {featuredProjects.slice(0, 4).map((project) => {
          const media = project.media[0];

          return (
            <figure className="hero-film-item" key={project.id}>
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
                />
              )}
              <figcaption>{project.title}</figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
