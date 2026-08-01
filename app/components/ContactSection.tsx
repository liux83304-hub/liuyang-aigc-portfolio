import { assetPath } from "../asset-path";

export function ContactSection() {
  return (
    <section className="contact-section" id="contact" data-reveal>
      <p>CONTACT</p>
      <h2>现居深圳，可立即到岗。</h2>
      <p>
        已参与红果短视频上线 AI 漫剧项目，期待加入重视生成能力、画面判断与完整交付的视觉设计团队。
      </p>
      <div className="contact-links">
        <a href="tel:13632591147">13632591147</a>
        <a href="mailto:3116730465@qq.com">3116730465@qq.com</a>
        <a href={assetPath("/resume.pdf")} target="_blank" rel="noreferrer">
          查看简历
        </a>
      </div>
    </section>
  );
}
