import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Users, Zap, ArrowRight } from "lucide-react";
import Logo from "../components/ui/Logo";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-askit-cream via-white to-askit-dark-cream">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <Logo />
          </Link>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Link
              to="/login"
              className="text-sm sm:text-base text-askit-text hover:text-askit-red transition font-medium px-2 sm:px-0"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-4 sm:px-6 py-1.5 sm:py-2 bg-askit-red text-white rounded-full font-medium hover:bg-red-600 transition text-sm sm:text-base"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-askit-text mb-4 sm:mb-6 leading-tight">
            Ask Questions,
            <br />
            <span className="text-askit-red">Share Knowledge</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-askit-light-text mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
            Join a vibrant community of learners and experts. Get answers to
            your questions, help others, and grow together.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <Link
              to="/register"
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-askit-red text-white rounded-full font-semibold hover:bg-red-600 transition flex items-center justify-center gap-2 group text-sm sm:text-base"
            >
              Start Asking{" "}
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition" />
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-askit-red rounded-full font-semibold border-2 border-askit-red hover:bg-askit-cream transition text-sm sm:text-base"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-askit-text mb-8 sm:mb-12 md:mb-16">
            Why Choose AskIt?
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {/* Feature 1 */}
            <div className="p-4 sm:p-6 md:p-8 bg-white rounded-2xl shadow-subtle hover:shadow-md transition border border-askit-dark-cream">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-askit-red/10 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-askit-red" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-askit-text mb-2 sm:mb-3">
                Ask Anything
              </h3>
              <p className="text-sm sm:text-base text-askit-light-text">
                Post your questions and get answers from a knowledgeable
                community within minutes.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-4 sm:p-6 md:p-8 bg-white rounded-2xl shadow-subtle hover:shadow-md transition border border-askit-dark-cream">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-askit-red/10 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                <Users className="w-6 h-6 sm:w-7 sm:h-7 text-askit-red" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-askit-text mb-2 sm:mb-3">
                Connect & Learn
              </h3>
              <p className="text-sm sm:text-base text-askit-light-text">
                Follow experts, build your network, and learn from the best
                minds in your field.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-4 sm:p-6 md:p-8 bg-white rounded-2xl shadow-subtle hover:shadow-md transition border border-askit-dark-cream sm:col-span-2 md:col-span-1">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-askit-red/10 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                <Zap className="w-6 h-6 sm:w-7 sm:h-7 text-askit-red" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-askit-text mb-2 sm:mb-3">
                Instant Results
              </h3>
              <p className="text-sm sm:text-base text-askit-light-text">
                Get real-time notifications and stay updated with answers and
                discussions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-askit-red to-red-600 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 text-center text-white">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-base sm:text-lg mb-6 sm:mb-8 opacity-90">
            Join thousands of learners and experts on AskIt today.
          </p>
          <Link
            to="/register"
            className="inline-block w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-askit-red rounded-full font-semibold hover:bg-askit-cream transition text-sm sm:text-base"
          >
            Create Your Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-askit-text text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="mb-2">© 2024 AskIt. All rights reserved.</p>
          <p className="text-sm opacity-75">
            Empowering communities through knowledge sharing.
          </p>
        </div>
      </footer>
    </div>
  );
}
