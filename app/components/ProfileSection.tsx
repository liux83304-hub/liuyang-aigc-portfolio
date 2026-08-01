import { assetPath } from "../asset-path";

export function ProfileSection() {
  return (
    <section className="profile-section" id="profile">
      <header className="section-heading" data-reveal>
        <p>PROFILE</p>
        <h2>AIGC 视觉设计师</h2>
        <p>关注生成式视觉、商业设计与动态内容的完整表达。</p>
      </header>
      <div className="profile-layout">
        <figure className="profile-portrait">
          <img
            src={assetPath("/profile.jpg")}
            alt="刘洋彩色证件照"
            width="480"
            height="640"
            loading="lazy"
          />
          <figcaption>刘洋 · 广东深圳</figcaption>
        </figure>
        <div className="profile-timeline">
          <article data-reveal>
            <span>2026.7</span>
            <h3>红果短视频上线 AI 漫剧项目</h3>
            <p>
              参与《爸爸的遗产是臭马桶》项目共 50 集的制作，负责其中 5 集，覆盖角色、场景、道具、提示词、分镜、图片生成、图生视频、剪辑、字幕与音效。
            </p>
          </article>
          <article data-reveal>
            <span>2026.6 - 2026.7</span>
            <h3>巧匠 AI 漫剧创作营 · 已结业</h3>
            <p>系统完成 AI 漫剧制作训练，于 2026.7.10 结业。</p>
          </article>
          <article data-reveal>
            <span>2022.9 - 2026.6</span>
            <h3>湖南财政经济学院 · 工程管理</h3>
            <p>
              本科毕业，已取得毕业证和学位证，绩点 3.73；获得校级三好学生、一等奖学金及 BIM 设计创新大赛三等奖。
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
