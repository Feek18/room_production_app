export interface PortfolioDetails {
  material?: string;
  quantity?: string;
  client?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  waText: string;
  details?: PortfolioDetails;
}

interface PortfolioEntryConfig {
  id: string;
  titleKey: string;
  catKey: string;
  image: string;
  /** Optional fields; empty/omitted values are hidden automatically in the modal. */
  details?: PortfolioDetails;
}

/**
 * Add new portfolio entries here.
 * Any detail field left empty or undefined will be hidden in the lightbox modal.
 */
const portfolioEntries: PortfolioEntryConfig[] = [
  {
    id: "strong-in-faith",
    titleKey: "port.1.title",
    catKey: "port.1.cat",
    image: "/images/SAVE_20260628_165938.jpg",
  },
  {
    id: "dpm-ftp-udayana",
    titleKey: "port.2.title",
    catKey: "port.2.cat",
    image: "/images/SAVE_20260628_165952.jpg",
  },
  {
    id: "kemeja-hitam-tenun",
    titleKey: "port.3.title",
    catKey: "port.3.cat",
    image: "/images/IMG_1241.JPG.jpeg",
  },
  {
    id: "bordir-satu-team",
    titleKey: "port.4.title",
    catKey: "port.4.cat",
    image: "/images/SAVE_20260628_170030.jpg",
  },
  {
    id: "polo-tenun",
    titleKey: "port.5.title",
    catKey: "port.5.cat",
    image: "/images/SAVE_20260628_170008.jpg",
  },
  {
    id: "kaos-fakultas-pariwisata",
    titleKey: "port.6.title",
    catKey: "port.6.cat",
    image: "/images/SAVE_20260628_170036.jpg",
  },
];

export const getPortfolioItems = (t: (key: string) => string): PortfolioItem[] =>
  portfolioEntries.map((entry) => {
    const title = t(entry.titleKey);
    return {
      id: entry.id,
      title,
      category: t(entry.catKey),
      image: entry.image,
      waText: t("port.wa").replace("{title}", title),
      details: entry.details,
    };
  });
