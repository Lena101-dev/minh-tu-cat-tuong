import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { NavBar } from "@/components/layout/NavBar";
import { StickyShell } from "@/components/layout/StickyShell";
import { Footer } from "@/components/layout/Footer";
import { CartProvider } from "@/lib/cart";
import { getSiteShellData } from "@/lib/site-shell-data";
import "./globals.css";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Minh Tú Cát Tường - Cho thuê thiết bị sự kiện",
  description:
    "Cho thuê thiết bị sự kiện trọn gói: sân khấu, bàn ghế, dù che, dụng cụ teabreak, âm thanh - ánh sáng. Phục vụ tiệc cưới, hội nghị, khai trương tại TP. Hồ Chí Minh.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const shell = await getSiteShellData();

  return (
    <html lang="vi">
      <body className={`${publicSans.variable} antialiased`}>
        <CartProvider>
          {shell.announcement ? (
            <AnnouncementBar
              badge={shell.announcement.badge}
              message={shell.announcement.message}
            />
          ) : null}
          <StickyShell>
            <Header {...shell.header} />
            <NavBar phone={shell.nav.phone} />
          </StickyShell>
          <main>{children}</main>
          <Footer data={shell.footer} />
        </CartProvider>
      </body>
    </html>
  );
}
