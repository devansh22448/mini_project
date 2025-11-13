import React from 'react';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0A2328]">
      {/* Main content */}
      <main className="pt-16 md:ml-64">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
