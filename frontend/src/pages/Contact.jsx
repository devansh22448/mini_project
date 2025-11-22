import React, { useState } from "react";
import { Mail, MessageSquare, Send, MapPin, Phone, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate form
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in all required fields");
      setLoading(false);
      return;
    }

    // Simulate form submission (you can replace this with actual API call)
    setTimeout(() => {
      console.log("Form submitted:", formData);
      toast.success("Message sent successfully! We'll get back to you soon.");
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      setLoading(false);
      
      // Reset submitted state after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "support@askit.example",
      href: "mailto:support@askit.example",
      color: "text-blue-500 bg-blue-50",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (555) 123-4567",
      href: "tel:+15551234567",
      color: "text-green-500 bg-green-50",
    },
    {
      icon: MapPin,
      label: "Address",
      value: "123 Knowledge St, Learning City",
      href: null,
      color: "text-purple-500 bg-purple-50",
    },
    {
      icon: Clock,
      label: "Response Time",
      value: "Within 24 hours",
      href: null,
      color: "text-orange-500 bg-orange-50",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
      {/* Header */}
      <div className="text-center mb-8 sm:mb-12 md:mb-16">
        <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-askit-red to-red-600 rounded-2xl mb-6 shadow-lg">
          <MessageSquare className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-askit-text mb-3 sm:mb-4 tracking-tight">
          Get in <span className="text-askit-red">Touch</span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-askit-light-text max-w-2xl mx-auto leading-relaxed">
          Have a question, suggestion, or need help? We're here to assist you. 
          Reach out to us and we'll get back to you as soon as possible.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
        {/* Contact Information */}
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-br from-askit-cream to-white rounded-2xl p-6 sm:p-8 border-2 border-askit-dark-cream shadow-sm h-full">
            <h2 className="text-xl sm:text-2xl font-bold text-askit-text mb-6">
              Contact Information
            </h2>
            <div className="space-y-4 sm:space-y-5">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div
                    key={index}
                    className={`flex items-start gap-4 p-4 rounded-xl bg-white border border-askit-dark-cream hover:shadow-md transition-all duration-300 ${
                      info.href ? "cursor-pointer hover:border-askit-red" : ""
                    }`}
                    onClick={() => info.href && window.open(info.href)}
                  >
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${info.color} shadow-sm`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-askit-light-text uppercase tracking-wide mb-1">
                        {info.label}
                      </p>
                      <p className="text-sm sm:text-base font-medium text-askit-text break-words">
                        {info.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Additional Info */}
            <div className="mt-6 sm:mt-8 p-4 bg-askit-red/5 rounded-xl border border-askit-red/20">
              <p className="text-xs sm:text-sm text-askit-text leading-relaxed">
                <strong className="text-askit-red">Note:</strong> For urgent matters, please email us 
                directly or call our support line. We typically respond within 24 hours.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl p-6 sm:p-8 md:p-10 border-2 border-askit-dark-cream shadow-sm h-full">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-askit-text mb-2 sm:mb-3">
              Send us a Message
            </h2>
            <p className="text-sm sm:text-base text-askit-light-text mb-6 sm:mb-8">
              Fill out the form below and we'll get back to you as soon as possible.
            </p>

            {submitted && (
              <div className="mb-6 p-4 bg-green-50 border-2 border-green-200 rounded-xl flex items-start gap-3 animate-fade-slide">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-green-800 mb-1">
                    Message sent successfully!
                  </p>
                  <p className="text-xs text-green-700">
                    We've received your message and will respond within 24 hours.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-askit-text mb-2">
                  Full Name <span className="text-askit-red">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-askit-dark-cream border-2 border-askit-dark-cream rounded-xl text-askit-text placeholder-askit-light-text focus:ring-2 focus:ring-askit-red focus:border-askit-red focus:bg-white transition-all text-sm sm:text-base shadow-sm"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-askit-text mb-2">
                  Email Address <span className="text-askit-red">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-askit-dark-cream border-2 border-askit-dark-cream rounded-xl text-askit-text placeholder-askit-light-text focus:ring-2 focus:ring-askit-red focus:border-askit-red focus:bg-white transition-all text-sm sm:text-base shadow-sm"
                  required
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-askit-text mb-2">
                  Subject (Optional)
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className="w-full px-4 py-3 bg-askit-dark-cream border-2 border-askit-dark-cream rounded-xl text-askit-text placeholder-askit-light-text focus:ring-2 focus:ring-askit-red focus:border-askit-red focus:bg-white transition-all text-sm sm:text-base shadow-sm"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-askit-text mb-2">
                  Message <span className="text-askit-red">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Tell us how we can help..."
                  className="w-full px-4 py-3 bg-askit-dark-cream border-2 border-askit-dark-cream rounded-xl text-askit-text placeholder-askit-light-text focus:ring-2 focus:ring-askit-red focus:border-askit-red focus:bg-white transition-all text-sm sm:text-base resize-none shadow-sm"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-8 py-3 sm:py-4 bg-gradient-to-r from-askit-red to-red-600 hover:from-red-600 hover:to-askit-red text-white font-semibold rounded-xl shadow-md hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:scale-100 disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
