import { assetPath } from "../asset-path";

export function PortfolioNav() {
  return (
    <nav className="portfolio-nav" aria-label="页面导航">
      <a className="portfolio-brand" href="#top" aria-label="返回首页">
        LY
      </a>
      <div className="portfolio-nav-links">
        <a href="#selected">精选作品</a>
        <a href="#archive">完整作品库</a>
        <a href="#profile">个人简介</a>
        <a href="#contact">联系</a>
        <a href={assetPath("/resume.pdf")} target="_blank" rel="noreferrer">
          查看简历
        </a>
      </div>
    </nav>
  );
}
