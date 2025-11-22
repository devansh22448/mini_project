import React from "react";

export default function Spinner({ size = 1 }) {
  const sizeClass = {
    1: "w-6 h-6",
    2: "w-12 h-12",
    3: "w-16 h-16",
  }[size] || "w-8 h-8";

  return (
    <div className={`${sizeClass} border-4 border-askit-red border-t-transparent rounded-full animate-spin`} />
  );
}
