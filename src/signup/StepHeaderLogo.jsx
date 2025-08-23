import React from "react";

/**
 * Reusable header with logo + optional title/subtitle.
 *
 * Props:
 *  - title?: string
 *  - subtitle?: string
 *  - showDivider?: boolean (default: false)
 */
export default function StepHeaderLogo({ title, subtitle, showDivider = false }) {
  return (
    <div className="w-full flex flex-col items-center text-center mb-6">
      {/* Logo */}
      <img
        src="/jagedologo.png"
        alt="JaGedo company logo"
        className="h-12 mb-4"
        loading="lazy"
      />

      {/* Title */}
      {title && (
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
          {title}
        </h1>
      )}

      {/* Subtitle */}
      {subtitle && (
        <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-xl px-4">
          {subtitle}
        </p>
      )}

      {/* Divider (optional) */}
      {showDivider && (
        <div className="w-full max-w-2xl mt-5">
          <div className="h-px bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200" />
        </div>
      )}
    </div>
  );
}

