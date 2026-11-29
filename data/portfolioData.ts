export interface PortfolioItem {
  title: string;
  category: string;
  image: string;
  waText: string;
}

export const getPortfolioItems = (t: (key: string) => string): PortfolioItem[] => [
  {
    title: t("port.1.title"),
    category: t("port.1.cat"),
    image: "/images/SAVE_20260628_165938.jpg",
    waText: t("port.wa").replace("{title}", t("port.1.title"))
  },
  {
    title: t("port.2.title"),
    category: t("port.2.cat"),
    image: "/images/SAVE_20260628_165952.jpg",
    waText: t("port.wa").replace("{title}", t("port.2.title"))
  },
  {
    title: t("port.3.title"),
    category: t("port.3.cat"),
    image: "/images/IMG_1241.JPG.jpeg",
    waText: t("port.wa").replace("{title}", t("port.3.title"))
  },
  {
    title: t("port.4.title"),
    category: t("port.4.cat"),
    image: "/images/SAVE_20260628_170030.jpg",
    waText: t("port.wa").replace("{title}", t("port.4.title"))
  },
  {
    title: t("port.5.title"),
    category: t("port.5.cat"),
    image: "/images/SAVE_20260628_170008.jpg",
    waText: t("port.wa").replace("{title}", t("port.5.title"))
  },
  {
    title: t("port.6.title"),
    category: t("port.6.cat"),
    image: "/images/SAVE_20260628_170036.jpg",
    waText: t("port.wa").replace("{title}", t("port.6.title"))
  }
];
