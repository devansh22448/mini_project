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
      className={`inline-flex items-center ${sizes[size]} rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors`}
    >
      <span>{tag.name || tag}</span>
      {showCount && tag.count && (
        <span className="ml-2 text-xs bg-blue-100 px-2 py-0.5 rounded-full">
          {tag.count}
        </span>
      )}
    </Link>
  );
}
