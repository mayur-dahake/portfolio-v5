import React from "react";

export function LogoMark({ className = "w-7 h-7", darkMode = true }) {
  const fillColor = darkMode ? "#EDEDED" : "#171717";

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 14 14 V 86 H 27.8 V 51.5 L 46.9 72.8 L 58.4 62.7 L 14 14 Z"
        fill={fillColor}
      />
      <path
        d="M 86 14 L 51.5 49.5 L 60.7 59.6 L 73 49.5 V 86 H 86 Z"
        fill="#FF0080"
      />
    </svg>
  );
}

export default function Logo({
  darkMode = true,
  showText = true,
  className = "h-8",
  onClick
}) {
  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 select-none transition-opacity duration-150 hover:opacity-85 ${className}`}
    >
      <LogoMark className="w-7 h-7 flex-shrink-0" darkMode={darkMode} />
      {showText && (
        <span className="text-base font-medium tracking-tight text-[var(--text-primary)] whitespace-nowrap">
          Mayur Dahake
        </span>
      )}
    </div>
  );
}
