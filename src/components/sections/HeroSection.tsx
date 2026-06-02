"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Calendar, CheckCircle2, Star } from "lucide-react";

const heroFeatures = [
  "5-Star Rated Company",
  "Fast Response Times",
  "Residential & Commercial",
  "Licensed & Insured pros",
];

export default function HeroSection() {
  return (
    <section className="relative bg-bg-light pt-8 pb-16 md:py-24 overflow-hidden">
      {/* Background visual shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/5 rounded-l-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-accent/5 rounded-r-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-secondary/15 text-primary text-xs md:text-sm font-bold rounded-full w-fit border border-secondary/10"
          >
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span>PA's Trusted Local HVAC Specialists</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl text-primary leading-tight tracking-tight"
          >
            Reliable Heating & Cooling Solutions for{" "}
            <span className="text-accent">Year-Round Comfort</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-text-muted leading-relaxed max-w-2xl font-medium"
          >
            Professional HVAC repair, installation, and maintenance services for homeowners and businesses throughout Rebersburg and surrounding communities.
          </motion.p>

          {/* Hero Bullet Features */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-2"
          >
            {heroFeatures.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5.5 w-5.5 text-secondary shrink-0" />
                <span className="font-semibold text-text-main text-sm md:text-base">{feature}</span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mt-2"
          >
            <a
              href="tel:8144040895"
              className="flex items-center justify-center gap-2.5 bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-xl font-extrabold text-base shadow-xl shadow-primary/20 hover:scale-102 transition-all group"
            >
              <Phone className="h-5 w-5 text-accent animate-pulse group-hover:rotate-12 transition-transform duration-300" />
              Call (814) 404-0895
            </a>
            <Link
              href="/contact?estimate=true"
              className="flex items-center justify-center gap-2.5 bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-xl font-extrabold text-base shadow-xl shadow-accent/20 hover:scale-102 transition-all"
            >
              <Calendar className="h-5 w-5" />
              Request Free Estimate
            </Link>
          </motion.div>
        </div>

        {/* Right Media Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-md lg:max-w-none aspect-[4/3] sm:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80 bg-secondary/10">
            <Image
              src="/images/hvac_hero_technician.png"
              alt="Myers Heating & Cooling Professional Technician Servicing AC Heat Pump Unit"
              fill
              priority
              className="object-cover"
              sizes="(max-w-1024px) 100vw, 500px"
            />
            {/* Float Badge overlay */}
            <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur-md px-4 py-3 rounded-xl border border-secondary/15 flex items-center gap-3 shadow-lg">
              <div className="bg-secondary p-1.5 rounded-lg text-white">
                <Star className="h-5 w-5 fill-current" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-text-muted font-bold uppercase tracking-wider">Rating</span>
                <span className="text-sm font-extrabold text-primary">5.0 Star Rated Service</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
