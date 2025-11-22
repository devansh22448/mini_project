import React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children, user }) {
  const { pathname } = useLocation();

  // Hide footer on auth pages
  const hideFooter = pathname === "/login" || pathname === "/register";

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2B2B2B] flex flex-col">
      {/* Navbar */}
      <Navbar user={user} />
      
      {/* Main content */}
      <main className="pt-16 sm:pt-20 flex-1 w-full">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 w-full py-4 sm:py-6">
          {children}
        </div>
      </main>

      {/* Footer (hidden for login/register) */}
      {!hideFooter && <Footer />}
    </div>
  );
}
