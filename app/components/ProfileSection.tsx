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
          <figcaption>刘洋 · 湖南长沙</figcaption>
        </figure>
        <div className="profile-timeline">
          <article data-reveal>
            <span>2026.6 - 至今</span>
            <h3>巧匠 AI 漫剧创作营学员</h3>
            <p>
              系统学习 AI 漫剧制作流程，训练提示词、风格控制、角色库、场景道具、运镜景别、剪辑与剧本改编。
            </p>
          </article>
          <article data-reveal>
            <span>2022.9 - 2026.6</span>
            <h3>湖南财政经济学院 · 工程管理</h3>
            <p>
              本科在读，绩点 3.73；获得校级三好学生、一等奖学金及 BIM 设计创新大赛三等奖。
            </p>
          </article>
          <article data-reveal>
            <span>2022 - 2025</span>
            <h3>多岗位执行与服务经验</h3>
            <p>
              具备资料整理、现场沟通、SOP 执行与稳定交付经验，能适应内容生产中的协作节奏。
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
