import React from "react";
import { Link } from "react-router-dom";

export default function TagPill({ tag, size = "md", showCount = false }) {
  const sizes = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  };

  return (
    <Link
      to={`/questions/tagged/${tag.name || tag}`}
      className={`
        inline-flex items-center gap-2 rounded-full
        ${sizes[size]}
        bg-white/40 backdrop-blur-md 
        border border-white/30
        shadow-sm hover:shadow-md
        text-askit-text 
        hover:bg-askit-red hover:text-white
        transition-all duration-200
      `}
    >
      {/* Tag Text */}
      <span className="font-medium">{tag.name || tag}</span>

      {/* Optional Count Badge */}
      {showCount && tag.count && (
        <span
          className="
            px-2 py-0.5 text-xs rounded-full 
            bg-askit-red text-white font-semibold 
            shadow-sm
          "
        >
          {tag.count}
        </span>
      )}
    </Link>
  );
}
