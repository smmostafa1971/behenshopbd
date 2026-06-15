import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BehenShopBD | Bangladeshi Heritage Fashion",
  description:
    "Discover handcrafted attire that weaves the rich tapestry of Bengali culture into every thread. Premium quality, ethically made, authentically Bangladeshi.",
  openGraph: {
    title: "BehenShopBD | Bangladeshi Heritage Fashion",
    description:
      "Discover handcrafted attire that weaves the rich tapestry of Bengali culture into every thread.",
    images: ["/img/logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
