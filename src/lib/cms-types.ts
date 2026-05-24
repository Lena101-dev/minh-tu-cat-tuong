/* =============================================================
 * CMS-driven types — shared between mock data, Server Components,
 * and (later) real CMS API responses.
 *
 * Components NEVER hardcode title / price / image. Everything flows:
 *   CMS / API → getHomeLayoutAData() → <HomeLayoutA data={...} /> → sections → cards
 * ============================================================= */

export type CmsImage = {
  url: string;
  alt?: string;
};

export type CmsSectionHeader = {
  /** Bold heading on the section, e.g. "SẢN PHẨM BÁN CHẠY". */
  title: string;
  /** Optional eyebrow line above title, e.g. "Tin Tức". */
  subtitle?: string;
};

/* ----------------------------------------------------------------- */
/* ProductCard (§1 Flash Sale + §4 Product List)                      */
/* ----------------------------------------------------------------- */

export type CmsProduct = {
  id: string;
  slug: string;
  /** Headline on card. */
  title: string;
  /** Optional second line — caption. */
  subtitle?: string;
  image: CmsImage;
  /** Integer VND, e.g. 120000. */
  price: number;
  /** Optional VND original price — shown with strikethrough. */
  originalPrice?: number;
  /** If CMS already formatted the strings, prefer them over `price`. */
  priceFormatted?: string;
  originalPriceFormatted?: string;
  /** 0 – 5. */
  rating?: number;
  reviewCount?: number;
  /** e.g. 40 → renders "-40%" badge. */
  discountPercent?: number;
};

/* ----------------------------------------------------------------- */
/* CategoryCard1 (§2)                                                 */
/* ----------------------------------------------------------------- */

export type CmsCategory = {
  slug: string;
  /** Label under the icon. */
  title: string;
  /** 56×56 icon from CMS. */
  icon: CmsImage;
};

/* ----------------------------------------------------------------- */
/* NewProductCard* (§5 — three independent components)                */
/* No price / rating / cart — story + CTA only.                       */
/* ----------------------------------------------------------------- */

export type CmsNewProductItem = {
  id: string;
  title: string;
  subtitle?: string;
  image: CmsImage;
  /** Button or link label. */
  ctaLabel: string;
  href: string;
};

export type CmsNewProductsSection = CmsSectionHeader & {
  mainProduct: CmsNewProductItem;
  wide: CmsNewProductItem;
  /** Exactly two smalls — bottom row of right column. */
  smalls: [CmsNewProductItem, CmsNewProductItem];
};

/* ----------------------------------------------------------------- */
/* NewsCard (§6)                                                      */
/* ----------------------------------------------------------------- */

export type CmsNewsItem = {
  id: string;
  slug: string;
  title: string;
  /** Excerpt — line-clamp-3 in the card. */
  subtitle?: string;
  image: CmsImage;
  /** ISO date string — rendered as a date badge on the image. */
  publishedAt?: string;
};

/* ----------------------------------------------------------------- */
/* PromoBanner (§3)                                                   */
/* ----------------------------------------------------------------- */

export type CmsPromoBanner = {
  title: string;
  subtitle?: string;
  image?: CmsImage;
  href?: string;
  ctaLabel?: string;
};

/* ----------------------------------------------------------------- */
/* HeroSection (Layout A)                                             */
/* ----------------------------------------------------------------- */

export type CmsHero = {
  eyebrow?: string;
  title: string;
  description?: string;
  /** Single image (backward compat). Nếu có `images`, dùng slider. */
  image?: CmsImage;
  /** Nhiều ảnh → auto slider. Ưu tiên hơn `image` nếu có. */
  images?: CmsImage[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

/* ----------------------------------------------------------------- */
/* HomeLayoutA — top-level CMS payload                                */
/* ----------------------------------------------------------------- */

export type HomeLayoutACmsData = {
  hero: CmsHero;
  flashSale: CmsSectionHeader & { products: CmsProduct[] };
  categories: CmsSectionHeader & { items: CmsCategory[] };
  promoBanner?: CmsPromoBanner;
  productList: CmsSectionHeader & { products: CmsProduct[] };
  newProducts: CmsNewProductsSection;
  news: CmsSectionHeader & { items: CmsNewsItem[] };
};

/* ----------------------------------------------------------------- */
/* AnnouncementBar / NavBar — site shell                              */
/* ----------------------------------------------------------------- */

export type CmsAnnouncement = {
  badge?: string;
  message: string;
};

export type CmsNavBar = {
  phone: string;
};

/* ----------------------------------------------------------------- */
/* SiteShell — toàn bộ dữ liệu cho site shell (header / nav / footer  */
/* / announcement). layout.tsx gọi getSiteShellData() — không hardcode*/
/* ----------------------------------------------------------------- */

export type CmsSiteShell = {
  announcement?: {
    badge?: string;
    message: string;
  };
  header: {
    logoSrc: string;
    logoWidth: number;
    logoHeight: number;
    logoAlt: string;
    searchPlaceholder?: string;
  };
  nav: {
    phone: string;
  };
  footer: CmsFooter;
};

/* ----------------------------------------------------------------- */
/* Footer                                                             */
/* ----------------------------------------------------------------- */

export type CmsFooterLink = {
  label: string;
  href: string;
};

export type CmsFooter = {
  brandName: string;
  tagline?: string;
  /** "Danh mục" column — if omitted, consumer can fall back to categories list */
  categoryLinks?: CmsFooterLink[];
  /** "Khám phá" column */
  exploreLinks: CmsFooterLink[];
  /** Contact info */
  contact: {
    hotline?: string;
    email?: string;
    address?: string;
  };
  copyright?: string;
};
