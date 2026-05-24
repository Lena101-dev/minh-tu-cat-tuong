import type { CmsSiteShell } from "./cms-types";

/**
 * Server-side data fetch cho site shell.
 * Hiện dùng mock — thay body bằng fetch/CMS khi sẵn sàng.
 * layout.tsx await hàm này, không cần đụng component.
 */
export async function getSiteShellData(): Promise<CmsSiteShell> {
  return {
    announcement: {
      badge: "Sale",
      message: "Lên đến 59% — Liên hệ báo giá ngay!",
    },
    header: {
      logoSrc: "/logo/logo-full.png",
      logoWidth: 160,
      logoHeight: 52,
      logoAlt: "Minh Tú Cát Tường",
      searchPlaceholder: "Tìm kiếm sản phẩm",
    },
    nav: {
      phone: "+84 909 099 999",
    },
    footer: {
      brandName: "MINH TÚ CÁT TƯỜNG",
      tagline: "Cho thuê thiết bị sự kiện - tiệc cưới, hội nghị, khai trương.",
      exploreLinks: [
        { label: "Giới thiệu", href: "/gioi-thieu" },
        { label: "Tin tức", href: "/tin-tuc" },
        { label: "Liên hệ", href: "/lien-he" },
      ],
      contact: {
        hotline: "+84 909 099 999",
        email: "info@minhtucattuong.vn",
        address: "TP. Hồ Chí Minh, Việt Nam",
      },
    },
  };
}
