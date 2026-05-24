import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className={`${publicSans.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
