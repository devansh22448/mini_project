import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Github, 
  Twitter, 
  Linkedin, 
  Mail, 
  Heart, 
  ArrowRight,
  Code,
  Users,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import Logo from "./ui/Logo";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      // TODO: Implement newsletter subscription
      console.log("Newsletter subscription:", email);
      setEmail("");
      alert("Thank you for subscribing!");
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  const footerLinks = {
    platform: [
      { name: "About", to: "/about" },
      { name: "How It Works", to: "/about" },
      { name: "Features", to: "/about" },
      { name: "Tags", to: "/tags" },
    ],
    community: [
      { name: "Guidelines", to: "/about" },
      { name: "Help Center", to: "/contact" },
      { name: "Contact", to: "/contact" },
      { name: "FAQ", to: "/about" },
    ],
    legal: [
      { name: "Privacy Policy", to: "/about" },
      { name: "Terms of Service", to: "/about" },
      { name: "Cookie Policy", to: "/about" },
    ],
  };

  const socialLinks = [
    { icon: Github, href: "https://github.com", label: "GitHub", color: "hover:text-gray-900" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter", color: "hover:text-blue-400" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn", color: "hover:text-blue-600" },
    { icon: Mail, href: "mailto:support@askit.example", label: "Email", color: "hover:text-askit-red" },
  ];

  return (
    <footer className="bg-gradient-to-br from-askit-cream via-white to-askit-dark-cream border-t-2 border-askit-dark-cream mt-12 sm:mt-16 md:mt-20 shadow-inner w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12 mb-8 sm:mb-10 md:mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <Logo />
            </Link>
            <p className="text-sm text-askit-light-text mb-6 leading-relaxed max-w-xs">
              A modern Q&A platform where curiosity meets knowledge. Ask questions, share insights, 
              and grow together.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-askit-dark-cream text-askit-light-text transition-all duration-300 hover:border-askit-red hover:bg-askit-red/5 ${social.color} shadow-sm hover:shadow-md hover:-translate-y-1`}
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-base sm:text-lg font-bold text-askit-text mb-4 sm:mb-6 flex items-center gap-2">
              <Code className="w-5 h-5 text-askit-red" />
              Platform
            </h3>
            <ul className="space-y-3">
              {footerLinks.platform.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.to}
                    className="text-sm text-askit-light-text hover:text-askit-red transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h3 className="text-base sm:text-lg font-bold text-askit-text mb-4 sm:mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-askit-red" />
              Community
            </h3>
            <ul className="space-y-3">
              {footerLinks.community.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.to}
                    className="text-sm text-askit-light-text hover:text-askit-red transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Search */}
          <div>
            <h3 className="text-base sm:text-lg font-bold text-askit-text mb-4 sm:mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-askit-red" />
              Stay Updated
            </h3>
            <div className="space-y-4">
              {/* Newsletter */}
              <div>
                <label className="text-xs sm:text-sm text-askit-text block mb-2 font-medium">
                  Subscribe to newsletter
                </label>
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 px-3 sm:px-4 py-2.5 bg-white border-2 border-askit-dark-cream rounded-lg text-askit-text placeholder-askit-light-text focus:outline-none focus:ring-2 focus:ring-askit-red focus:border-askit-red transition-all text-sm shadow-sm"
                  />
                  <button
                    type="submit"
                    className="px-4 sm:px-6 py-2.5 bg-askit-red hover:bg-red-600 text-white rounded-lg transition-all font-medium text-sm shadow-sm hover:shadow-md transform hover:scale-105 whitespace-nowrap"
                  >
                    Join
                  </button>
                </form>
              </div>

              {/* Search Topics */}
              <div>
                <label className="text-xs sm:text-sm text-askit-text block mb-2 font-medium">
                  Quick search
                </label>
                <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search topics..."
                    className="flex-1 px-3 sm:px-4 py-2.5 bg-white border-2 border-askit-dark-cream rounded-lg text-askit-text placeholder-askit-light-text focus:outline-none focus:ring-2 focus:ring-askit-red focus:border-askit-red transition-all text-sm shadow-sm"
                  />
                  <button
                    type="submit"
                    className="px-4 sm:px-6 py-2.5 bg-askit-red hover:bg-red-600 text-white rounded-lg transition-all font-medium text-sm shadow-sm hover:shadow-md transform hover:scale-105 whitespace-nowrap"
                  >
                    Search
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t-2 border-askit-dark-cream pt-6 sm:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Legal Links */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4 sm:gap-6 text-xs sm:text-sm text-askit-light-text">
              {footerLinks.legal.map((link, index) => (
                <Link
                  key={index}
                  to={link.to}
                  className="hover:text-askit-red transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Copyright */}
            <div className="flex items-center gap-2 text-xs sm:text-sm text-askit-light-text">
              <span>© {new Date().getFullYear()}</span>
              <span className="text-askit-red font-bold">AskIt</span>
              <span className="hidden sm:inline">— Built with</span>
              <Heart className="w-4 h-4 text-askit-red inline" />
              <span className="hidden sm:inline">for curious minds</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
