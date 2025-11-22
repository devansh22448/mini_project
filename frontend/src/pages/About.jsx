import React from "react";
import { Link } from "react-router-dom";
import {
  Users,
  MessageCircle,
  Zap,
  Award,
  Target,
  Heart,
  TrendingUp,
  Globe,
  Shield,
  Sparkles,
  Code,
  BookOpen,
} from "lucide-react";

export default function About() {
  const stats = [
    { label: "Active Users", value: "1,000+", icon: Users, color: "text-askit-red" },
    { label: "Questions Asked", value: "5,000+", icon: MessageCircle, color: "text-blue-500" },
    { label: "Answers Given", value: "10,000+", icon: Award, color: "text-green-500" },
    { label: "Tags Created", value: "500+", icon: Target, color: "text-purple-500" },
  ];

  const features = [
    {
      icon: MessageCircle,
      title: "Ask Anything",
      description: "Post your questions and get answers from knowledgeable community members within minutes.",
      color: "from-askit-red/20 to-red-600/10",
    },
    {
      icon: Users,
      title: "Connect & Learn",
      description: "Follow experts, build your network, and learn from the best minds in your field.",
      color: "from-blue-500/20 to-blue-600/10",
    },
    {
      icon: Zap,
      title: "Instant Results",
      description: "Get real-time notifications and stay updated with answers and discussions as they happen.",
      color: "from-yellow-500/20 to-orange-500/10",
    },
    {
      icon: Award,
      title: "Build Reputation",
      description: "Earn reputation points by helping others and become a trusted member of the community.",
      color: "from-green-500/20 to-emerald-600/10",
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Your data is protected with industry-standard security measures and privacy controls.",
      color: "from-purple-500/20 to-indigo-600/10",
    },
    {
      icon: Globe,
      title: "Global Community",
      description: "Connect with learners and experts from around the world, 24/7.",
      color: "from-cyan-500/20 to-teal-600/10",
    },
  ];

  const values = [
    {
      icon: Heart,
      title: "Community First",
      description: "We believe in building a supportive community where everyone can learn and grow together.",
    },
    {
      icon: BookOpen,
      title: "Knowledge Sharing",
      description: "Knowledge grows when shared. We're committed to making learning accessible to everyone.",
    },
    {
      icon: Sparkles,
      title: "Innovation",
      description: "We continuously improve our platform to provide the best experience for our users.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
      {/* Hero Section */}
      <div className="text-center mb-12 sm:mb-16 md:mb-20">
        <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-askit-red to-red-600 rounded-2xl mb-6 shadow-lg">
          <MessageCircle className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-askit-text mb-4 sm:mb-6 tracking-tight">
          About <span className="text-askit-red">AskIt</span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-askit-light-text max-w-3xl mx-auto leading-relaxed">
          AskIt is a modern Q&A platform built to help people share knowledge, learn from each other, 
          and discover insights across any topic. Designed with a clean UI, fast performance, and a 
          community-first approach.
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white border-2 border-askit-dark-cream rounded-2xl p-4 sm:p-6 text-center shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-askit-cream mb-3 sm:mb-4 ${stat.color}`}>
                <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-askit-text mb-1 sm:mb-2">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-askit-light-text font-medium">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Mission Section */}
      <div className="bg-gradient-to-br from-askit-red/5 via-white to-askit-cream rounded-3xl p-6 sm:p-8 md:p-12 mb-12 sm:mb-16 border-2 border-askit-red/10 shadow-sm">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-askit-text mb-4 sm:mb-6">
            Our Mission
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-askit-light-text leading-relaxed">
            To create a platform where curiosity thrives, knowledge flows freely, and learning is 
            accessible to everyone. We believe that every question deserves an answer, and every 
            expert should have a chance to share their knowledge.
          </p>
        </div>
      </div>

      {/* Features Section */}
      <div className="mb-12 sm:mb-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-askit-text mb-6 sm:mb-8 text-center">
          What Makes Us Different
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-white border-2 border-askit-dark-cream rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${feature.color} mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-askit-red" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-askit-text mb-2 sm:mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-askit-light-text leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-12 sm:mb-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-askit-text mb-6 sm:mb-8 text-center">
          Our Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="bg-white border-2 border-askit-dark-cream rounded-2xl p-6 sm:p-8 text-center shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-askit-cream rounded-2xl mb-4 sm:mb-6">
                  <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-askit-red" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-askit-text mb-3 sm:mb-4">
                  {value.title}
                </h3>
                <p className="text-sm sm:text-base text-askit-light-text leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-askit-red to-red-600 rounded-3xl p-8 sm:p-10 md:p-12 text-center text-white shadow-xl">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
          Ready to Join Us?
        </h2>
        <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 opacity-95 max-w-2xl mx-auto">
          Start asking questions, share your knowledge, and become part of our growing community.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <Link
            to="/register"
            className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-askit-red rounded-full font-semibold hover:bg-askit-cream transition-all transform hover:scale-105 shadow-lg text-sm sm:text-base"
          >
            Get Started
          </Link>
          <Link
            to="/"
            className="px-6 sm:px-8 py-3 sm:py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-full font-semibold hover:bg-white/20 transition-all text-sm sm:text-base"
          >
            Explore Questions
          </Link>
        </div>
      </div>
    </div>
  );
}
