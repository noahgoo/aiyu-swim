"use client";

import { useState } from "react";
import Image from "next/image";

interface AiyuLogoProps {
  variant?: "red" | "pink";
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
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
    "2xl": { width: 200, height: 67, class: "h-16" },
    "3xl": { width: 240, height: 80, class: "h-20" },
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
      priority
      onError={() => setLogoError(true)}
    />
  );
}
