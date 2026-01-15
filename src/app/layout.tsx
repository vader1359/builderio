import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Điện Năng Lượng Mặt Trời & Điện Mặt Trời - Global Energy JSC",
  description: "Global Energy - đơn vị tiên phong trong ngành năng lượng mặt trời. Cung ứng, tư vấn thi công các dự án điện năng lượng mặt trời.",
  keywords: ["điện mặt trời", "năng lượng mặt trời", "solar energy", "pin mặt trời", "Global Energy"],
  openGraph: {
    title: "Global Energy JSC - Điện Năng Lượng Mặt Trời",
    description: "Global Energy - đơn vị tiên phong trong ngành năng lượng mặt trời",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
