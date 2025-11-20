import React from 'react';

export default function Logo({ className = '' }) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {/* Left speech bubble (main icon) */}
      <div className="relative flex items-center justify-center">
        {/* Outer bubble */}
        <div className="w-10 h-10 bg-[#E86C5D] rounded-full flex items-center justify-center shadow-md">
          {/* Smaller overlapping bubble */}
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#F3A69E] rounded-full shadow-sm" />
          {/* Question mark */}
          <span className="text-2xl font-bold text-white relative z-10">?</span>
        </div>
      </div>

      {/* Text */}
      <div className="flex flex-col">
        <span className="text-3xl font-extrabold text-[#D84C3E] tracking-wide">AskIt</span>

        {/* Small “community” arc under text */}
        <div className="flex justify-center mt-1 space-x-1">
          <div className="w-2.5 h-2.5 bg-[#F3A69E] rounded-full"></div>
          <div className="w-3 h-3 bg-[#E86C5D] rounded-full"></div>
          <div className="w-2.5 h-2.5 bg-[#F3A69E] rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
