import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import GoaffproTracker from "@/components/goaffpro-tracker";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
        className={`${geistSans.variable} ${geistMono.variable} ${avenir.variable} antialiased min-h-screen flex flex-col`}
      >
        <GoaffproTracker />
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
