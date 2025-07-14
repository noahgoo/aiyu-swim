import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const lancelot = Playfair_Display({
  variable: "--font-lancelot",
  subsets: ["latin"],
  display: "swap",
});

const avenir = Inter({
  variable: "--font-avenir",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aiyu Swimwear - Premium Swimsuits",
  description:
    "Premium swimwear designed for the modern woman. Made with sustainable materials and timeless style.",
  keywords: "swimwear, swimsuit, bikini, premium, sustainable, women's fashion",
  icons: [
    {
      url: "/aiyulogo-12.png",
      sizes: "any",
      type: "image/png",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/aiyulogo-12.png" type="image/png" />
        <link rel="shortcut icon" href="/aiyulogo-12.png" type="image/png" />
        <link rel="apple-touch-icon" href="/aiyulogo-12.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${lancelot.variable} ${avenir.variable} antialiased min-h-screen flex flex-col`}
      >
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
