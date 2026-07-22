import { assetPath } from "../asset-path";

export function ContactSection() {
  return (
    <section className="contact-section" id="contact" data-reveal>
      <p>CONTACT</p>
      <h2>期待加入成熟的内容与设计团队。</h2>
      <p>如果你正在寻找兼顾生成能力、画面判断与执行效率的视觉设计新人，欢迎联系。</p>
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
