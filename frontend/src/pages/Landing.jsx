import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Users, Zap, ArrowRight } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-askit-cream via-white to-askit-dark-cream">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-askit-red rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">?</span>
            </div>
            <span className="text-2xl font-bold text-askit-text">AskIt</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              to="/login"
              className="text-askit-text hover:text-askit-red transition font-medium"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-6 py-2 bg-askit-red text-white rounded-full font-medium hover:bg-red-600 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-askit-text mb-6 leading-tight">
            Ask Questions,<br />
            <span className="text-askit-red">Share Knowledge</span>
          </h1>
          <p className="text-xl text-askit-light-text mb-8 max-w-2xl mx-auto">
            Join a vibrant community of learners and experts. Get answers to your questions, help others, and grow together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-4 bg-askit-red text-white rounded-full font-semibold hover:bg-red-600 transition flex items-center justify-center gap-2 group"
            >
              Start Asking <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 bg-white text-askit-red rounded-full font-semibold border-2 border-askit-red hover:bg-askit-cream transition"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-askit-text mb-16">
            Why Choose AskIt?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 bg-white rounded-2xl shadow-subtle hover:shadow-md transition border border-askit-dark-cream">
              <div className="w-14 h-14 bg-askit-red/10 rounded-xl flex items-center justify-center mb-4">
                <MessageCircle className="w-7 h-7 text-askit-red" />
              </div>
              <h3 className="text-xl font-bold text-askit-text mb-3">
                Ask Anything
              </h3>
              <p className="text-askit-light-text">
                Post your questions and get answers from a knowledgeable community within minutes.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 bg-white rounded-2xl shadow-subtle hover:shadow-md transition border border-askit-dark-cream">
              <div className="w-14 h-14 bg-askit-red/10 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-askit-red" />
              </div>
              <h3 className="text-xl font-bold text-askit-text mb-3">
                Connect & Learn
              </h3>
              <p className="text-askit-light-text">
                Follow experts, build your network, and learn from the best minds in your field.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-white rounded-2xl shadow-subtle hover:shadow-md transition border border-askit-dark-cream">
              <div className="w-14 h-14 bg-askit-red/10 rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-7 h-7 text-askit-red" />
              </div>
              <h3 className="text-xl font-bold text-askit-text mb-3">
                Instant Results
              </h3>
              <p className="text-askit-light-text">
                Get real-time notifications and stay updated with answers and discussions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-askit-red to-red-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of learners and experts on AskIt today.
          </p>
          <Link
            to="/register"
            className="inline-block px-8 py-4 bg-white text-askit-red rounded-full font-semibold hover:bg-askit-cream transition"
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
