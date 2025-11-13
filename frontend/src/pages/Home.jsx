import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Layout from "../components/Layout";
import Feed from "../components/Feed";

export default function Home() {
  return (
    <>
      <Navbar />
      <Sidebar />
      <Layout>
        <div className="flex">
          {/* Main Feed */}
          <div className="flex-1">
            <Feed />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block w-80 pl-8 pt-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Trending Questions</h3>
              <div className="space-y-4">
                <div className="text-sm">
                  <a href="#" className="text-gray-900 hover:text-blue-600">
                    What are the most in-demand programming languages in 2025?
                  </a>
                  <p className="text-gray-500 text-xs mt-1">142 answers</p>
                </div>
                <div className="text-sm">
                  <a href="#" className="text-gray-900 hover:text-blue-600">
                    How has AI transformed the job market in the last 5 years?
                  </a>
                  <p className="text-gray-500 text-xs mt-1">98 answers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}
