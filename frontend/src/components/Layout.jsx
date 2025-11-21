import React from "react";
import { useLocation } from "react-router-dom";
import Footer from "./Footer";

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const hideFooter = pathname === "/login" || pathname === "/register";
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2B2B2B] flex flex-col">
      {/* Main content area */}
      <main className="pt-20 flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
}
