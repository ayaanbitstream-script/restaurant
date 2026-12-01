// import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  light?: boolean;
}

export default function BrandLogo({ size = "md", light = false }: BrandLogoProps) {
  const iconSize = size === "sm" ? 26 : size === "lg" ? 42 : 32;
  const textClass =
    size === "sm"
      ? "text-lg"
      : size === "lg"
        ? "text-3xl"
        : "text-xl";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <circle cx="20" cy="20" r="19" fill="#FFF3EE" stroke="#E86A33" strokeWidth="1.5" />
        {/* Cloche / Bowl & Leaf */}
        <path
          d="M11 23C11 18.0294 15.0294 14 20 14C24.9706 14 29 18.0294 29 23H11Z"
          fill="#E86A33"
        />
        <rect x="9" y="24.5" width="22" height="2.4" rx="1.2" fill="#1C2526" />
        <path
          d="M20 11.5C20 9.5 22.2 8 24.5 8.5C24.2 10.8 22.3 12 20 11.5Z"
          fill="#109B7A"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-bold tracking-tight ${textClass} ${
            light ? "text-white" : "text-[#1C2526]"
          }`}
        >
          Saffron<span className="text-[#E86A33]">&amp;</span>Salt
        </span>
        {size !== "sm" && (
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.2em] mt-0.5 ${
              light ? "text-stone-400" : "text-[#636E72]"
            }`}
          >
            Artisan Kitchen
          </span>
        )}
      </div>
    </div>
  );
}
