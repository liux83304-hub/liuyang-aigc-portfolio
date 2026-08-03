export type PortfolioCategory = "video" | "scene" | "product" | "commerce" | "ip";

export type PortfolioMedia = {
  src: string;
  width?: number;
  height?: number;
  alt: string;
};

export type PortfolioProject = {
  id: string;
  title: string;
  category: PortfolioCategory;
  tag: string;
  kind: "image" | "video" | "series";
  media: PortfolioMedia[];
  featuredOrder?: number;
};

const cameraSceneMedia = {
  series: [
    { src: "/works/25-camera-film-gold.webp", width: 2048, height: 1152, alt: "金色胶片环绕相机场景" },
    { src: "/works/26-camera-meadow.webp", width: 2048, height: 1152, alt: "花田中的相机场景" },
    { src: "/works/27-camera-sunset.webp", width: 2048, height: 1152, alt: "森林夕阳中的相机场景" },
    { src: "/works/28-camera-studio.webp", width: 2048, height: 1152, alt: "深蓝摄影棚相机场景" },
    { src: "/works/29-camera-portrait.webp", width: 2048, height: 1152, alt: "户外人物手持相机场景" },
  ],
} satisfies { series: PortfolioMedia[] };

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "microphone-structure",
    title: "麦克风结构图",
    category: "product",
    tag: "产品拆解",
    kind: "image",
    featuredOrder: 7,
    media: [{ src: "/works/01-麦克风结构图.webp", width: 1086, height: 1448, alt: "麦克风结构图" }],
  },
  {
    id: "leather-handbag",
    title: "高端真皮女包",
    category: "product",
    tag: "产品视觉",
    kind: "image",
    media: [{ src: "/works/02-高端真皮女包.webp", width: 1086, height: 1448, alt: "高端真皮女包" }],
  },
  {
    id: "double-eleven-digital",
    title: "双11数码促销",
    category: "commerce",
    tag: "电商海报",
    kind: "image",
    media: [{ src: "/works/03-双11数码促销.webp", width: 1672, height: 941, alt: "双11数码促销" }],
  },
  {
    id: "laptop-exploded-view",
    title: "笔记本电脑拆解图",
    category: "product",
    tag: "产品拆解",
    kind: "image",
    media: [{ src: "/works/04-笔记本电脑拆解图.webp", width: 1024, height: 1536, alt: "笔记本电脑拆解图" }],
  },
  {
    id: "phone-exploded-view",
    title: "手机拆解图",
    category: "product",
    tag: "产品拆解",
    kind: "image",
    media: [{ src: "/works/05-手机拆解图.webp", width: 1024, height: 1536, alt: "手机拆解图" }],
  },
  {
    id: "midyear-digital-appliances",
    title: "618数码家电大促",
    category: "commerce",
    tag: "电商海报",
    kind: "image",
    media: [{ src: "/works/06-618数码家电大促.webp", width: 1672, height: 941, alt: "618数码家电大促" }],
  },
  {
    id: "hyaluronic-acid-serum",
    title: "玻尿酸补水精华",
    category: "product",
    tag: "美妆视觉",
    kind: "image",
    media: [{ src: "/works/07-玻尿酸补水精华.webp", width: 1086, height: 1448, alt: "玻尿酸补水精华" }],
  },
  {
    id: "luxury-repair-cream",
    title: "奢宠修护面霜",
    category: "product",
    tag: "美妆视觉",
    kind: "image",
    featuredOrder: 8,
    media: [{ src: "/works/08-奢宠修护面霜.webp", width: 1086, height: 1448, alt: "奢宠修护面霜" }],
  },
  {
    id: "bright-bathroom",
    title: "明亮浴室浴缸",
    category: "scene",
    tag: "空间场景",
    kind: "image",
    media: [{ src: "/works/09-明亮浴室浴缸.webp", width: 1915, height: 821, alt: "明亮浴室浴缸" }],
  },
  {
    id: "luxury-bathroom",
    title: "暗调豪华浴室",
    category: "scene",
    tag: "空间场景",
    kind: "image",
    media: [{ src: "/works/10-暗调豪华浴室.webp", width: 1915, height: 821, alt: "暗调豪华浴室" }],
  },
  {
    id: "smart-toilet-bathroom",
    title: "智能马桶浴室",
    category: "scene",
    tag: "空间场景",
    kind: "image",
    media: [{ src: "/works/11-智能马桶浴室.webp", width: 1915, height: 821, alt: "智能马桶浴室" }],
  },
  {
    id: "city-view-bathroom",
    title: "城市景观浴室",
    category: "scene",
    tag: "空间场景",
    kind: "image",
    media: [{ src: "/works/12-城市景观浴室.webp", width: 1915, height: 821, alt: "城市景观浴室" }],
  },
  {
    id: "negative-ion-hairdryer",
    title: "负离子吹风机",
    category: "product",
    tag: "产品视觉",
    kind: "image",
    media: [{ src: "/works/13-负离子吹风机.webp", width: 1086, height: 1448, alt: "负离子吹风机" }],
  },
  {
    id: "windproof-lighter",
    title: "防风金属打火机",
    category: "product",
    tag: "产品视觉",
    kind: "image",
    media: [{ src: "/works/14-防风金属打火机.webp", width: 1086, height: 1448, alt: "防风金属打火机" }],
  },
  {
    id: "sports-shoes",
    title: "轻弹运动鞋",
    category: "product",
    tag: "产品视觉",
    kind: "image",
    media: [{ src: "/works/15-轻弹运动鞋.webp", width: 1086, height: 1448, alt: "轻弹运动鞋" }],
  },
  {
    id: "peptide-repair-cream",
    title: "多肽紧致修护霜",
    category: "product",
    tag: "美妆视觉",
    kind: "image",
    media: [{ src: "/works/16-多肽紧致修护霜.webp", width: 1024, height: 1536, alt: "多肽紧致修护霜" }],
  },
  {
    id: "ceramide-repair",
    title: "神经酰胺屏障修护",
    category: "product",
    tag: "美妆视觉",
    kind: "image",
    media: [{ src: "/works/17-神经酰胺屏障修护.webp", width: 1024, height: 1536, alt: "神经酰胺屏障修护" }],
  },
  {
    id: "jd-summer-sale",
    title: "京东夏日清凉购",
    category: "commerce",
    tag: "电商海报",
    kind: "image",
    media: [{ src: "/works/18-京东夏日清凉购.webp", width: 1672, height: 941, alt: "京东夏日清凉购" }],
  },
  {
    id: "marshall-speaker",
    title: "Marshall音箱海报",
    category: "product",
    tag: "产品海报",
    kind: "image",
    featuredOrder: 6,
    media: [{ src: "/works/19-Marshall音箱海报.webp", width: 1672, height: 941, alt: "Marshall音箱海报" }],
  },
  {
    id: "midyear-digital-sale",
    title: "618年中数码大促",
    category: "commerce",
    tag: "电商海报",
    kind: "image",
    media: [{ src: "/works/20-618年中数码大促.webp", width: 1672, height: 941, alt: "618年中数码大促" }],
  },
  {
    id: "office-digital-festival",
    title: "618办公数码节",
    category: "commerce",
    tag: "电商海报",
    kind: "image",
    media: [{ src: "/works/21-618办公数码节.webp", width: 1672, height: 941, alt: "618办公数码节" }],
  },
  {
    id: "gaming-digital-sale",
    title: "618电竞数码狂欢",
    category: "commerce",
    tag: "电商海报",
    kind: "image",
    media: [{ src: "/works/22-618电竞数码狂欢.webp", width: 1672, height: 941, alt: "618电竞数码狂欢" }],
  },
  {
    id: "double-eleven-beauty",
    title: "双11美妆盛典",
    category: "commerce",
    tag: "电商海报",
    kind: "image",
    media: [{ src: "/works/23-双11美妆盛典.webp", width: 1672, height: 941, alt: "双11美妆盛典" }],
  },
  {
    id: "double-eleven-bathroom",
    title: "双11卫浴焕新节",
    category: "commerce",
    tag: "电商海报",
    kind: "image",
    media: [{ src: "/works/24-双11卫浴焕新节.webp", width: 1672, height: 941, alt: "双11卫浴焕新节" }],
  },
  {
    id: "ai-comic-episode-two",
    title: "AI 漫剧视频作品 02",
    category: "video",
    tag: "AI 漫剧",
    kind: "video",
    featuredOrder: 1,
    media: [{ src: "/works/第二集-web.mp4", width: 540, height: 960, alt: "AI 漫剧视频作品 02" }],
  },
  {
    id: "ai-comic-episode-three",
    title: "AI 漫剧视频作品 03",
    category: "video",
    tag: "AI 漫剧",
    kind: "video",
    media: [{ src: "/works/第三集-web.mp4", width: 540, height: 960, alt: "AI 漫剧视频作品 03" }],
  },
  {
    id: "toilet-fortune-episode-16",
    title: "《我靠爸爸的臭马桶，发家致富了》第16集",
    category: "video",
    tag: "AI 漫剧",
    kind: "video",
    media: [{ src: "/works/toilet-fortune-episode-16-web.mp4", width: 540, height: 960, alt: "我靠爸爸的臭马桶发家致富了第16集" }],
  },
  {
    id: "toilet-fortune-episode-17",
    title: "《我靠爸爸的臭马桶，发家致富了》第17集",
    category: "video",
    tag: "AI 漫剧",
    kind: "video",
    media: [{ src: "/works/toilet-fortune-episode-17-web.mp4", width: 540, height: 960, alt: "我靠爸爸的臭马桶发家致富了第17集" }],
  },
  {
    id: "toilet-fortune-episode-18",
    title: "《我靠爸爸的臭马桶，发家致富了》第18集",
    category: "video",
    tag: "AI 漫剧",
    kind: "video",
    media: [{ src: "/works/toilet-fortune-episode-18-web.mp4", width: 540, height: 960, alt: "我靠爸爸的臭马桶发家致富了第18集" }],
  },
  {
    id: "toilet-fortune-episode-30",
    title: "《我靠爸爸的臭马桶，发家致富了》第30集",
    category: "video",
    tag: "AI 漫剧",
    kind: "video",
    media: [{ src: "/works/toilet-fortune-episode-30-web.mp4", width: 540, height: 960, alt: "我靠爸爸的臭马桶发家致富了第30集" }],
  },
  {
    id: "toilet-fortune-episode-35",
    title: "《我靠爸爸的臭马桶，发家致富了》第35集",
    category: "video",
    tag: "AI 漫剧",
    kind: "video",
    media: [{ src: "/works/toilet-fortune-episode-35-web.mp4", width: 540, height: 960, alt: "我靠爸爸的臭马桶发家致富了第35集" }],
  },
  {
    id: "camera-scene-series",
    title: "相机视觉场景系列",
    category: "scene",
    tag: "场景设计",
    kind: "series",
    featuredOrder: 4,
    media: cameraSceneMedia.series,
  },
  {
    id: "forest-guardian-ip",
    title: "森林守护者公益 IP 形象设计",
    category: "ip",
    tag: "IP 设计",
    kind: "image",
    featuredOrder: 5,
    media: [{ src: "/works/30-forest-guardian-ip.webp", width: 1024, height: 1536, alt: "森林守护者公益 IP 角色" }],
  },
  {
    id: "iphone-screen-protector",
    title: "苹果手机钢化膜产品卖点图",
    category: "product",
    tag: "产品视觉",
    kind: "image",
    media: [{ src: "/works/31-iphone-screen-protector.webp", width: 1086, height: 1448, alt: "苹果手机钢化膜卖点展示" }],
  },
  {
    id: "cut-sync-video",
    title: "卡点视频",
    category: "video",
    tag: "动态剪辑",
    kind: "video",
    featuredOrder: 2,
    media: [{ src: "/works/cut-sync-video-web.mp4", width: 1920, height: 1080, alt: "卡点视频作品" }],
  },
  {
    id: "robot-vacuum-video",
    title: "扫地机器人视频",
    category: "video",
    tag: "产品视频",
    kind: "video",
    featuredOrder: 3,
    media: [{ src: "/works/robot-vacuum-web.mp4", width: 1920, height: 1080, alt: "扫地机器人产品视频" }],
  },
];

export const featuredProjects = portfolioProjects
  .filter((project) => project.featuredOrder !== undefined)
  .sort((a, b) => a.featuredOrder! - b.featuredOrder!);

export const archiveCategories = [
  ["all", "全部"],
  ["video", "视频"],
  ["scene", "场景设计"],
  ["product", "产品视觉"],
  ["commerce", "电商海报"],
  ["ip", "IP 设计"],
] as const;
