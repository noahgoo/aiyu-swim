"use client";

import { useState } from "react";
import Image from "next/image";

interface AiyuLogoProps {
  variant?: "red" | "pink";
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl";
  className?: string;
}

export default function AiyuLogo({
  variant = "red",
  size = "md",
  className = "",
}: AiyuLogoProps) {
  const [logoError, setLogoError] = useState(false);

  const logoSrc =
    variant === "pink" ? "/aiyulogo-pink.png" : "/CONTACT-PAGE.png";

  const sizeMap = {
    sm: { width: 60, height: 20, class: "h-5" },
    md: { width: 80, height: 27, class: "h-7" },
    lg: { width: 120, height: 40, class: "h-10" },
    xl: { width: 160, height: 53, class: "h-14" },
    "2xl": { width: 320, height: 107, class: "h-28" },
    "3xl": { width: 480, height: 160, class: "h-40" },
    "4xl": { width: 640, height: 213, class: "h-56" },
    "5xl": { width: 800, height: 266, class: "h-64" },
    "6xl": { width: 960, height: 320, class: "h-72" },
  };

  const { width, height, class: heightClass } = sizeMap[size];

  const textColorStyle =
    variant === "pink" ? { color: "#FACCCF" } : { color: "#CA2128" };
  const textSizeClass = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-3xl",
    xl: "text-4xl",
    "2xl": "text-5xl",
    "3xl": "text-6xl",
    "4xl": "text-7xl",
    "5xl": "text-8xl",
    "6xl": "text-9xl",
  }[size];

  if (logoError) {
    return (
      <div
        className={`font-serif tracking-wider ${textSizeClass} ${className}`}
        style={textColorStyle}
      >
        aiyu
      </div>
    );
  }

  return (
    <Image
      src={logoSrc}
      alt="Aiyu"
      width={width}
      height={height}
      className={`w-auto ${heightClass} ${className}`}
      style={{
        imageRendering: "crisp-edges",
      }}
      priority
      quality={100}
      onError={() => setLogoError(true)}
    />
  );
}
