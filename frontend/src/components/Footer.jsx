import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#0A2328] text-white mt-8">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="md:flex md:justify-between md:items-start">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-semibold">askit</h3>
            <p className="mt-2 text-sm text-gray-200">
              A platform to ask questions and share knowledge.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-200 block mb-2">
                Search topics
              </label>
              <div className="flex">
                <input
                  className="w-full rounded-l-md px-3 py-2 text-black"
                  placeholder="Search topics"
                />
                <button className="bg-[#3AAFA9] hover:bg-[#2B7A78] text-white px-4 rounded-r-md">
                  Search
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-200 block mb-2">
                Subscribe to newsletter
              </label>
              <div className="flex">
                <input
                  className="w-full rounded-l-md px-3 py-2 text-black"
                  placeholder="Your email"
                />
                <button className="bg-[#3AAFA9] hover:bg-[#2B7A78] text-white px-4 rounded-r-md">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 pt-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center">
            <div className="text-sm text-gray-300 mb-4 md:mb-0">
              <a className="hover:underline mr-4" href="#">
                About
              </a>
              <a className="hover:underline mr-4" href="#">
                Careers
              </a>
              <a className="hover:underline mr-4" href="#">
                Privacy
              </a>
              <a className="hover:underline mr-4" href="#">
                Terms
              </a>
              <a className="hover:underline mr-4" href="#">
                Contact
              </a>
              <a className="hover:underline" href="#">
                Help
              </a>
            </div>

            <div className="text-sm text-gray-400">
              © 2025 askit. Made for curious minds.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
