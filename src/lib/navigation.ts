export type NavItem = {
  label: string;
  href: string;
  visible: boolean;
  hasMegaMenu?: boolean;
};

export const navigationItems: NavItem[] = [
  {
    label: "Trang chủ",
    href: "/",
    visible: true,
  },
  {
    label: "Trang chủ 2",
    href: "/trang-chu-2",
    visible: true,
  },
  {
    label: "Sản phẩm",
    href: "/san-pham",
    visible: true,
    hasMegaMenu: true,
  },
  {
    label: "Giới thiệu",
    href: "/gioi-thieu",
    visible: true,
  },
  {
    label: "Tin tức",
    href: "/tin-tuc",
    visible: true,
  },
  {
    label: "Liên hệ",
    href: "/lien-he",
    visible: true,
  },
];

export const visibleNavigationItems = navigationItems.filter(
  (item) => item.visible,
);
