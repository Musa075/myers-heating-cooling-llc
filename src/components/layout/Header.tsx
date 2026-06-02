"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X, ChevronDown, MapPin, ShieldAlert, Award } from "lucide-react";

const services = [
  { name: "AC Repair", href: "/services/ac-repair" },
  { name: "AC Installation", href: "/services/ac-installation" },
  { name: "Heating Repair", href: "/services/heating-repair" },
  { name: "Furnace Installation", href: "/services/furnace-installation" },
  { name: "HVAC Maintenance", href: "/services/maintenance" },
  { name: "Indoor Air Quality", href: "/services/indoor-air-quality" },
  { name: "Emergency HVAC Service", href: "/services/emergency-service" },
  { name: "Commercial HVAC", href: "/services/commercial-hvac" },
];

const serviceAreas = [
  { name: "Rebersburg", href: "/service-areas/rebersburg" },
  { name: "Millheim", href: "/service-areas/millheim" },
  { name: "Madisonburg", href: "/service-areas/madisonburg" },
  { name: "Aaronsburg", href: "/service-areas/aaronsburg" },
  { name: "Bellefonte", href: "/service-areas/bellefonte" },
  { name: "State College", href: "/service-areas/state-college" },
  { name: "Spring Mills", href: "/service-areas/spring-mills" },
  { name: "Centre Hall", href: "/service-areas/centre-hall" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="w-full z-50 flex flex-col">
      {/* Top Banner Contact Info */}
      <div className="w-full bg-primary text-bg-main py-2 px-4 text-sm font-medium transition-all duration-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap justify-center items-center gap-4 text-xs md:text-sm">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Myers+Heating+%26+Cooling+LLC+112+Smullton+Rd+Rebersburg+PA+16872"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-secondary-light hover:text-white transition-colors"
            >
              <MapPin className="h-4.5 w-4.5" />
              112 Smullton Rd, Rebersburg, PA
            </a>
            <span className="hidden md:inline text-secondary-light/30">|</span>
            <span className="flex items-center gap-1.5">
              <ShieldAlert className="h-4.5 w-4.5 text-accent animate-pulse" />
              24/7 Emergency Service
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs md:text-sm">
            <span className="flex items-center gap-1 text-accent font-bold">
              <Award className="h-4.5 w-4.5" />
              5-Star Rated HVAC Experts
            </span>
            <a
              href="tel:8144040895"
              className="flex items-center gap-1.5 text-bg-main font-bold hover:text-secondary-light transition-colors"
            >
              <Phone className="h-4 w-4" />
              (814) 404-0895
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "sticky top-0 bg-white/95 backdrop-blur-md shadow-md py-3"
            : "bg-bg-main border-b border-secondary/10 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex flex-col group">
            <span className="font-heading font-extrabold text-xl md:text-2xl text-primary tracking-tight group-hover:text-secondary transition-colors">
              MYERS
            </span>
            <span className="font-sans font-bold text-xs tracking-widest text-accent -mt-1">
              HEATING & COOLING
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-5 font-medium">
            <Link href="/" className="hover:text-secondary transition-colors py-2">
              Home
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button
                className="flex items-center gap-1 hover:text-secondary transition-colors cursor-pointer py-2"
              >
                Services
                <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 top-full hidden group-hover:block w-64 bg-white rounded-lg shadow-xl border border-secondary/10 py-2 animate-fadeIn z-50">
                {services.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block px-4 py-2 text-sm text-text-main hover:bg-bg-light hover:text-primary font-semibold transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Service Areas Dropdown */}
            <div className="relative group">
              <button
                className="flex items-center gap-1 hover:text-secondary transition-colors cursor-pointer py-2"
              >
                Service Areas
                <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 top-full hidden group-hover:block w-56 bg-white rounded-lg shadow-xl border border-secondary/10 py-2 animate-fadeIn z-50">
                {serviceAreas.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block px-4 py-2 text-sm text-text-main hover:bg-bg-light hover:text-primary font-semibold transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/about" className="hover:text-secondary transition-colors py-2">
              About
            </Link>
            <Link href="/reviews" className="hover:text-secondary transition-colors py-2">
              Reviews
            </Link>
            <Link href="/financing" className="hover:text-secondary transition-colors py-2">
              Financing
            </Link>
            <Link href="/faq" className="hover:text-secondary transition-colors py-2">
              FAQ
            </Link>
            <Link href="/contact" className="hover:text-secondary transition-colors py-2">
              Contact
            </Link>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:8144040895"
              className="flex items-center gap-2 border border-primary/20 text-primary hover:bg-primary hover:text-bg-main px-4 py-2 rounded-lg font-bold transition-all"
            >
              <Phone className="h-4.5 w-4.5" />
              Call Now
            </a>
            <Link
              href="/contact?estimate=true"
              className="bg-accent hover:bg-accent-hover text-white px-5 py-2.5 rounded-lg font-bold shadow-lg shadow-accent/25 hover:shadow-accent-hover/30 hover:scale-102 transition-all"
            >
              Request Estimate
            </Link>
          </div>

          {/* Mobile Hamburguer */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-primary hover:text-secondary transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[110px] sm:top-[76px] bg-primary/20 backdrop-blur-sm z-40 lg:hidden animate-fadeIn">
          <div className="absolute right-0 w-80 h-full bg-white shadow-2xl p-6 overflow-y-auto border-l border-secondary/10 flex flex-col justify-between">
            <div className="flex flex-col gap-5">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-bold border-b border-secondary/10 pb-2 hover:text-secondary"
              >
                Home
              </Link>
              
              {/* Mobile Services Section */}
              <div className="flex flex-col">
                <span className="text-sm font-bold text-text-muted uppercase tracking-wider mb-2">Services</span>
                <div className="grid grid-cols-1 gap-2 pl-3 border-l-2 border-secondary/20">
                  {services.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-1 text-sm font-semibold hover:text-secondary"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mobile Areas Section */}
              <div className="flex flex-col">
                <span className="text-sm font-bold text-text-muted uppercase tracking-wider mb-2">Service Areas</span>
                <div className="grid grid-cols-2 gap-2 pl-3 border-l-2 border-secondary/20">
                  {serviceAreas.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-1 text-xs font-semibold hover:text-secondary"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-bold border-b border-secondary/10 pb-2 hover:text-secondary"
              >
                About Us
              </Link>
              <Link
                href="/reviews"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-bold border-b border-secondary/10 pb-2 hover:text-secondary"
              >
                Reviews
              </Link>
              <Link
                href="/financing"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-bold border-b border-secondary/10 pb-2 hover:text-secondary"
              >
                Financing
              </Link>
              <Link
                href="/faq"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-bold border-b border-secondary/10 pb-2 hover:text-secondary"
              >
                FAQ
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-bold border-b border-secondary/10 pb-2 hover:text-secondary"
              >
                Contact
              </Link>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href="tel:8144040895"
                className="flex items-center justify-center gap-2 border border-primary/20 text-primary py-3 rounded-lg font-bold hover:bg-primary hover:text-bg-main transition-all"
              >
                <Phone className="h-5 w-5" />
                Call (814) 404-0895
              </a>
              <Link
                href="/contact?estimate=true"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center bg-accent text-white py-3 rounded-lg font-bold shadow-lg shadow-accent/25 hover:bg-accent-hover transition-all"
              >
                Request Estimate
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
