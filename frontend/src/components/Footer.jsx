import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#FAF7F2] border-t border-[#E6E0D8] backdrop-blur-md mt-10 shadow-inner w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-start gap-10 w-full">
          {/* Brand Section */}
          <div className="text-center md:text-left w-full md:w-auto">
            <h3 className="text-3xl font-bold text-[#e86c5d] tracking-tight">
              AskIt
            </h3>
            <p className="mt-2 text-sm text-[#6B6B6B] max-w-xs mx-auto md:mx-0">
              A modern space for sharing knowledge, asking questions, and
              discovering insights.
            </p>
          </div>

          {/* Search & Newsletter */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full md:max-w-2xl">
            {/* Search Topics */}
            <div>
              <label className="text-sm text-[#555] block mb-2 font-medium">
                Search topics
              </label>
              <div className="flex rounded-xl overflow-hidden shadow-sm">
                <input
                  className="w-full px-3 py-2 bg-white text-[#2B2B2B] focus:outline-none focus:ring-2 focus:ring-[#D9534F] border border-[#E6E0D8]"
                  placeholder="Search topics..."
                />
                <button className="bg-[#e86c5d] hover:bg-[#d15648] text-white px-4 transition-colors font-medium whitespace-nowrap">
                  Search
                </button>
              </div>
            </div>

            {/* Subscribe Newsletter */}
            <div>
              <label className="text-sm text-[#555] block mb-2 font-medium">
                Subscribe to newsletter
              </label>
              <div className="flex rounded-xl overflow-hidden shadow-sm">
                <input
                  className="w-full px-3 py-2 bg-white text-[#2B2B2B] focus:outline-none focus:ring-2 focus:ring-[#D9534F] border border-[#E6E0D8]"
                  placeholder="Your email..."
                />
                <button className="bg-[#e86c5d] hover:bg-[#d15648] text-white px-4 transition-colors font-medium whitespace-nowrap">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#E6E0D8] mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 w-full">
            {/* Footer Links */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-[#6B6B6B]">
              {["About", "Privacy", "Contact", "Help"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="hover:text-[#e86c5d] transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-sm text-[#6B6B6B] text-center">
              © {new Date().getFullYear()}{" "}
              <span className="text-[#e86c5d] font-semibold">AskIt</span> —
              Built for curious minds.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
