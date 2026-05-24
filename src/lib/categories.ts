export type Category = {
  slug: string;
  label: string;
  description: string;
  image: string;
};

export const categories: Category[] = [
  {
    slug: "gia-ve",
    label: "Giá vẽ",
    description: "Giá vẽ cho sự kiện, hội nghị, triển lãm",
    image: "/images/categories/gia-ve.jpg",
  },
  {
    slug: "buc-phat-bieu",
    label: "Bục phát biểu",
    description: "Bục phát biểu trang trọng, hiện đại cho mọi sự kiện",
    image: "/images/categories/buc-phat-bieu.jpg",
  },
  {
    slug: "bo-bang-khanh-thanh",
    label: "Bộ băng khánh thành",
    description: "Bộ băng cắt khánh thành, khai trương đầy đủ phụ kiện",
    image: "/images/categories/bo-bang-khanh-thanh.jpg",
  },
  {
    slug: "khan-ban",
    label: "Khăn bàn",
    description: "Khăn trải bàn sự kiện, tiệc nhiều màu sắc, kích thước",
    image: "/images/categories/khan-ban.jpg",
  },
  {
    slug: "ly-ruou",
    label: "Ly rượu",
    description: "Ly rượu vang, champagne phục vụ tiệc cao cấp",
    image: "/images/categories/ly-ruou.jpg",
  },
  {
    slug: "san-khau",
    label: "Sân khấu",
    description: "Sân khấu modular, khung backdrop chuyên nghiệp",
    image: "/images/categories/san-khau.jpg",
  },
  {
    slug: "ghe",
    label: "Ghế",
    description: "Ghế Tiffany, Napoleon, ghế hội nghị cao cấp",
    image: "/images/categories/ghe.jpg",
  },
  {
    slug: "du-che-du-lech-tam",
    label: "Dù che / Dù lệch tâm",
    description: "Dù che nắng, dù lệch tâm cho sự kiện ngoài trời",
    image: "/images/categories/du-che.jpg",
  },
  {
    slug: "dung-cu-teabreak-tiec-buffet",
    label: "Dụng cụ Teabreak / Tiệc buffet",
    description: "Khay, kệ, bình, dụng cụ phục vụ teabreak và buffet",
    image: "/images/categories/teabreak-buffet.jpg",
  },
  {
    slug: "tru-inox-tru-barrie",
    label: "Trụ inox - Trụ barrie",
    description: "Trụ inox phân làn, trụ barrie cho sự kiện, sảnh tiệc",
    image: "/images/categories/tru-inox.jpg",
  },
  {
    slug: "quat-cong-nghiep",
    label: "Quạt công nghiệp",
    description: "Quạt công nghiệp công suất lớn cho không gian rộng",
    image: "/images/categories/quat-cong-nghiep.jpg",
  },
  {
    slug: "ban",
    label: "Bàn",
    description: "Bàn tròn, bàn chữ nhật, bàn cocktail các loại",
    image: "/images/categories/ban.jpg",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
