import React from 'react';

export default function Spinner({ size = 8 }) {
  const h = `h-${size}`;
  const w = `w-${size}`;
  return (
    <div className="flex items-center justify-center">
      <div
        className="animate-spin rounded-full border-b-2 border-current"
        style={{ height: `${size}rem`, width: `${size}rem` }}
        aria-hidden="true"
      />
    </div>
  );
}
