"use client";

import { useState } from "react";
import { Phone, Mail, Clock, CheckCircle, Send, ShieldCheck } from "lucide-react";

export default function LeadFormSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.service) {
      alert("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    // Simulate API Submission
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
      setFormData({ name: "", phone: "", email: "", service: "", message: "" });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="py-20 bg-bg-main px-4" id="estimate-form">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Info Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-5">
              <span className="text-sm font-extrabold text-secondary uppercase tracking-widest">
                Request a Quote
              </span>
              <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-primary tracking-tight">
                Get Your Free HVAC Estimate Today
              </h2>
              <p className="text-base text-text-muted leading-relaxed font-semibold">
                Looking to upgrade your system or need a major repair? Fill out our quote request form. Our local experts will review your details and contact you within 1 business day to schedule a free system replacement estimate.
              </p>
            </div>

            {/* Direct Contacts List */}
            <div className="bg-bg-light border border-secondary/15 rounded-3xl p-6 flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-secondary/15 rounded-xl text-primary shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-text-muted font-bold uppercase tracking-wider">Call Directly</span>
                  <a href="tel:8144040895" className="text-base font-extrabold text-primary hover:text-secondary transition-colors">
                    (814) 404-0895
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-secondary/15 rounded-xl text-primary shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-text-muted font-bold uppercase tracking-wider">Send Email</span>
                  <a href="mailto:info@myersheatingcoolingpa.com" className="text-base font-extrabold text-primary hover:text-secondary transition-colors">
                    info@myersheatingcoolingpa.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-secondary/15 rounded-xl text-primary shrink-0">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-text-muted font-bold uppercase tracking-wider">Office Hours</span>
                  <span className="text-sm font-extrabold text-primary">
                    Mon - Fri: 8:00 AM - 5:00 PM
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-text-muted/80">
              <ShieldCheck className="h-5 w-5 text-secondary" />
              <span>We never share your personal information. Read our Privacy Policy.</span>
            </div>
          </div>

          {/* Right Lead Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-bg-light border border-secondary/15 rounded-3xl p-8 card-shadow h-full flex flex-col justify-center">
              {isSubmitted ? (
                <div className="text-center py-10 flex flex-col items-center gap-4 animate-fadeIn">
                  <div className="p-4 bg-secondary/10 text-secondary rounded-full w-fit">
                    <CheckCircle className="h-16 w-16 text-secondary" />
                  </div>
                  <h3 className="font-heading font-extrabold text-2xl text-primary">
                    Estimate Request Sent!
                  </h3>
                  <p className="text-sm font-semibold text-text-muted leading-relaxed max-w-sm">
                    Thank you for reaching out to Myers Heating & Cooling LLC. We have received your inquiry and will contact you shortly during business hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 text-sm font-extrabold text-secondary hover:text-primary underline cursor-pointer"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-xs font-extrabold text-primary uppercase tracking-wider">
                        Your Name <span className="text-accent">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-white border border-secondary/20 rounded-xl px-4 py-3 text-sm font-semibold placeholder:text-text-muted/40 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary"
                        placeholder="John Doe"
                      />
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className="text-xs font-extrabold text-primary uppercase tracking-wider">
                        Phone Number <span className="text-accent">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-white border border-secondary/20 rounded-xl px-4 py-3 text-sm font-semibold placeholder:text-text-muted/40 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary"
                        placeholder="(814) 555-0199"
                      />
                    </div>
                  </div>

                  {/* Email & Service */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-xs font-extrabold text-primary uppercase tracking-wider">
                        Email Address <span className="text-accent">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-white border border-secondary/20 rounded-xl px-4 py-3 text-sm font-semibold placeholder:text-text-muted/40 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="service" className="text-xs font-extrabold text-primary uppercase tracking-wider">
                        Service Needed <span className="text-accent">*</span>
                      </label>
                      <select
                        name="service"
                        id="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full bg-white border border-secondary/20 rounded-xl px-4 py-3 text-sm font-semibold text-text-main focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary"
                      >
                        <option value="">Select a service...</option>
                        <option value="ac-repair">Air Conditioning Repair</option>
                        <option value="ac-install">AC Installation & Replacement</option>
                        <option value="heating-repair">Heating & Furnace Repair</option>
                        <option value="heating-install">Furnace Installation</option>
                        <option value="maintenance">System Tune-Up / Maintenance</option>
                        <option value="iaq">Indoor Air Quality Solutions</option>
                        <option value="commercial">Commercial HVAC Services</option>
                        <option value="other">Other / General Question</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-xs font-extrabold text-primary uppercase tracking-wider">
                      Describe Your Project / Problem
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-white border border-secondary/20 rounded-xl px-4 py-3 text-sm font-semibold placeholder:text-text-muted/40 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary resize-none"
                      placeholder="Please let us know how we can help you..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-accent hover:bg-accent-hover disabled:bg-accent/50 text-white font-extrabold py-4 px-6 rounded-xl transition-all shadow-lg shadow-accent/25 hover:shadow-accent-hover/30 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4.5 w-4.5" />
                        <span>Request Free Estimate</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
