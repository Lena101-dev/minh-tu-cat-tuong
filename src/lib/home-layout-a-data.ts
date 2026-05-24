import type { HomeLayoutACmsData } from "./cms-types";
import { categories } from "./categories";

/**
 * Server-side data fetch cho Home Layout A.
 * Hiện dùng mock — thay body bằng fetch/CMS khi sẵn sàng.
 */
export async function getHomeLayoutAData(): Promise<HomeLayoutACmsData> {
  const flashSaleProducts = [
    {
      id: "flash-1", slug: "ghe-tiffany-1", title: "Ghế Tiffany trắng",
      image: { url: "/media/products/ghe_ttifany_1.jpg", alt: "Ghế Tiffany trắng" },
      price: 15000, originalPrice: 20000, discountPercent: 25, rating: 4.5, reviewCount: 82,
    },
    {
      id: "flash-2", slug: "ghe-tiffany-2", title: "Ghế Tiffany cao cấp",
      image: { url: "/media/products/ghe_ttifany_2.png", alt: "Ghế Tiffany cao cấp" },
      price: 18000, originalPrice: 25000, discountPercent: 28, rating: 4, reviewCount: 61,
    },
    {
      id: "flash-3", slug: "ghe-nhua-cao", title: "Ghế nhựa cao",
      image: { url: "/media/products/ghe-nhua-cao-5.jpg", alt: "Ghế nhựa cao" },
      price: 8000, originalPrice: 12000, discountPercent: 33, rating: 4, reviewCount: 44,
    },
    {
      id: "flash-4", slug: "dia-tiec", title: "Đĩa tiệc sứ",
      image: { url: "/media/products/dia_tiec.jpg", alt: "Đĩa tiệc sứ" },
      price: 5000, originalPrice: 7000, discountPercent: 29, rating: 5, reviewCount: 120,
    },
    {
      id: "flash-5", slug: "cong-hoa-20", title: "Cổng hoa tươi",
      image: { url: "/media/products/cong hoa 20.jpg", alt: "Cổng hoa tươi" },
      price: 1200000, originalPrice: 1500000, discountPercent: 20, rating: 5, reviewCount: 37,
    },
    {
      id: "flash-6", slug: "cong-hoa-tuoi", title: "Cổng hoa tuổi thọ",
      image: { url: "/media/products/cong hoa tuoi 4.jpg", alt: "Cổng hoa tuổi thọ" },
      price: 950000, originalPrice: 1200000, discountPercent: 21, rating: 4.5, reviewCount: 29,
    },
    {
      id: "flash-7", slug: "hoa-tuoi", title: "Hoa tươi trang trí",
      image: { url: "/media/products/hoa tuoi 4.jpg", alt: "Hoa tươi trang trí" },
      price: 450000, originalPrice: 600000, discountPercent: 25, rating: 4, reviewCount: 55,
    },
    {
      id: "flash-8", slug: "bong-bong-trang-tri", title: "Bóng bóng trang trí",
      image: { url: "/media/products/bong bong trang tri 6.jpg", alt: "Bóng bóng trang trí" },
      price: 120000, originalPrice: 160000, discountPercent: 25, rating: 4, reviewCount: 48,
    },
  ];

  const productListItems = flashSaleProducts.map((p, index) => ({
    ...p,
    id: `product-${index + 1}`,
    slug: `san-pham-${index + 1}`,
    discountPercent: 20 + (index % 3) * 10,
    reviewCount: 33 + index * 7,
  }));

  return {
    hero: {
      eyebrow: "Minh Tú Cát Tường",
      title: "Cho thuê thiết bị sự kiện trọn gói",
      description:
        "Hơn 12 danh mục thiết bị: sân khấu, bàn ghế, dụng cụ teabreak, âm thanh, ánh sáng - đáp ứng mọi quy mô sự kiện.",
      images: [
        {
          url: "/media/hero/beautiful-wedding-decor-lights-adding-touch-enchantment-charm-venue.jpg",
          alt: "Không gian tiệc cưới lung linh",
        },
        {
          url: "/media/hero/white-gold-wedding-reception-hall-with-white-archway.jpg",
          alt: "Sảnh tiệc cưới trắng vàng",
        },
        {
          url: "/media/hero/elegant-wedding-altar-decorated-with-white-flowers-candles-luxurious-venue.jpg",
          alt: "Lễ đài hoa trắng sang trọng",
        },
      ],
      primaryCta: { label: "Xem danh mục", href: "/san-pham" },
      secondaryCta: { label: "Liên hệ", href: "/lien-he" },
    },

    flashSale: {
      title: "SẢN PHẨM BÁN CHẠY",
      subtitle: "Flash Sale",
      products: flashSaleProducts,
    },

    categories: {
      title: "DANH MỤC SẢN PHẨM",
      subtitle: "Danh Mục",
      items: categories.map((category) => ({
        slug: category.slug,
        title: category.label,
        icon: { url: `/media/icons/${category.slug}.svg`, alt: category.label },
      })),
    },

    promoBanner: {
      title: "Báo giá nhanh cho sự kiện của bạn",
      subtitle: "Đội ngũ Minh Tú Cát Tường phản hồi trong vòng 30 phút.",
      image: {
        url: "/media/hero/white-gold-wedding-reception-hall-with-white-archway.jpg",
        alt: "Sảnh tiệc cưới",
      },
      href: "/lien-he",
      ctaLabel: "Liên hệ ngay",
    },

    productList: {
      title: "DANH SÁCH SẢN PHẨM",
      subtitle: "Khám phá",
      products: productListItems,
    },

    newProducts: {
      title: "SẢN PHẨM MỚI",
      subtitle: "Mới về",
      mainProduct: {
        id: "new-main",
        title: "Cổng hoa hero — sang trọng, tinh tế",
        subtitle: "Thiết kế theo yêu cầu, phù hợp mọi không gian tiệc cưới và sự kiện.",
        image: {
          url: "/media/products/cong hoa hero section.jpg",
          alt: "Cổng hoa hero section",
        },
        ctaLabel: "Đặt hàng ngay",
        href: "/san-pham/cong-hoa-hero",
      },
      wide: {
        id: "new-wide",
        title: "Cổng hoa hero phiên bản 2",
        subtitle: "Phong cách hiện đại, dễ lắp ráp và di chuyển.",
        image: {
          url: "/media/products/cong hoa hero section 2.jpg",
          alt: "Cổng hoa hero section 2",
        },
        ctaLabel: "Thuê ngay",
        href: "/san-pham/cong-hoa-hero-2",
      },
      smalls: [
        {
          id: "new-small-1",
          title: "Ghế Tiffany trắng",
          image: { url: "/media/products/ghe_ttifany_1.jpg", alt: "Ghế Tiffany" },
          ctaLabel: "Xem chi tiết",
          href: "/san-pham/ghe-tiffany",
        },
        {
          id: "new-small-2",
          title: "Hoa tươi trang trí",
          image: { url: "/media/products/hoa tuoi 4.jpg", alt: "Hoa tươi" },
          ctaLabel: "Xem chi tiết",
          href: "/san-pham/hoa-tuoi",
        },
      ],
    },

    news: {
      title: "TIN TỨC & SỰ KIỆN",
      subtitle: "Tin Tức",
      items: [
        {
          id: "news-1", slug: "tin-tuc-1",
          title: "Tin tức nổi bật 1",
          subtitle: "Cập nhật xu hướng tổ chức sự kiện và mẹo chọn thiết bị phù hợp cho từng loại tiệc.",
          image: { url: "/media/news/1573366098_1566813235_13.jpg", alt: "Tin tức 1" },
          publishedAt: new Date(2026, 3, 7).toISOString(),
        },
        {
          id: "news-2", slug: "tin-tuc-2",
          title: "Tin tức nổi bật 2",
          subtitle: "Cập nhật xu hướng tổ chức sự kiện và mẹo chọn thiết bị phù hợp cho từng loại tiệc.",
          image: { url: "/media/news/1608915142_ffdb96045de5b8bbe1f4 - Copy.jpg", alt: "Tin tức 2" },
          publishedAt: new Date(2026, 4, 10).toISOString(),
        },
        {
          id: "news-3", slug: "tin-tuc-3",
          title: "Tin tức nổi bật 3",
          subtitle: "Cập nhật xu hướng tổ chức sự kiện và mẹo chọn thiết bị phù hợp cho từng loại tiệc.",
          image: { url: "/media/news/1574238724_19.jpg", alt: "Tin tức 3" },
          publishedAt: new Date(2026, 5, 15).toISOString(),
        },
        {
          id: "news-4", slug: "tin-tuc-4",
          title: "Tin tức nổi bật 4",
          subtitle: "Cập nhật xu hướng tổ chức sự kiện và mẹo chọn thiết bị phù hợp cho từng loại tiệc.",
          image: { url: "/media/news/1573964709_21.jpg", alt: "Tin tức 4" },
          publishedAt: new Date(2026, 6, 20).toISOString(),
        },
      ],
    },
  };
}
