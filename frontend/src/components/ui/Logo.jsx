import React from "react";

export default function Logo({ className = "" }) {
  return (
    <div className={`flex items-center ${className}`}>
      {/* Question mark bubble icon */}
      <div className="relative mr-2">
        <div className="w-8 h-8 bg-[#3AAFA9] rounded-lg flex items-center justify-center">
          <span className="text-2xl font-bold text-white">?</span>
        </div>
      </div>

      {/* Text "askit" */}
      <span className="text-2xl font-bold text-white">askit</span>
    </div>
  );
}
