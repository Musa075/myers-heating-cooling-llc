"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Wrench, Shield, Thermometer, Flame, Settings, Wind, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Air Conditioning Repair",
    desc: "Fast diagnostics and professional repairs to get your cooling system running efficiently again.",
    href: "/services/ac-repair",
    icon: Wrench,
    badge: "24/7 Service",
  },
  {
    title: "AC Installation",
    desc: "Upgrade to an energy-efficient modern air conditioner or heat pump tailored for your home.",
    href: "/services/ac-installation",
    icon: Wind,
    badge: "Free Estimate",
  },
  {
    title: "Heating Repair",
    desc: "Reliable troubleshooting and repairs to keep your home warm and safe during PA's coldest months.",
    href: "/services/heating-repair",
    icon: Thermometer,
    badge: "24/7 Service",
  },
  {
    title: "Furnace Installation",
    desc: "High-performance furnace and heating system installations for long-lasting winter comfort.",
    href: "/services/furnace-installation",
    icon: Flame,
    badge: "Top Brands",
  },
  {
    title: "HVAC Maintenance",
    desc: "Comprehensive seasonal tune-ups to extend system life and prevent unexpected breakdowns.",
    href: "/services/maintenance",
    icon: Settings,
    badge: "Highly Popular",
  },
  {
    title: "Indoor Air Quality",
    desc: "Advanced filtration, purification, and humidity control for a cleaner, healthier indoor breathing space.",
    href: "/services/indoor-air-quality",
    icon: Shield,
    badge: "Healthier Air",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function ServicesOverview() {
  return (
    <section className="py-20 bg-bg-main px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-4">
          <span className="text-sm font-extrabold text-secondary uppercase tracking-widest">
            Expert HVAC Services
          </span>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-primary tracking-tight">
            Heating and Cooling Services in Rebersburg, PA
          </h2>
          <p className="text-base text-text-muted font-medium">
            From emergency repairs to custom system installations, our team of certified specialists is ready to provide top-quality service for your home or business.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, idx) => {
            const IconComp = service.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="bg-bg-light rounded-2xl p-8 border border-secondary/10 card-shadow card-shadow-hover flex flex-col justify-between"
              >
                <div>
                  {/* Icon & Badge */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-secondary/15 rounded-xl text-primary">
                      <IconComp className="h-7 w-7 text-primary" />
                    </div>
                    <span className="text-xs font-extrabold px-2.5 py-1 bg-white text-accent rounded-full border border-secondary/10 shadow-sm">
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-heading font-extrabold text-xl text-primary mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed font-semibold mb-6">
                    {service.desc}
                  </p>
                </div>

                {/* Learn More Link */}
                <Link
                  href={service.href}
                  className="flex items-center gap-1.5 text-secondary hover:text-primary font-bold text-sm transition-colors group mt-auto w-fit"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white px-8 py-3.5 rounded-xl font-bold text-base shadow-xl shadow-primary/10 transition-colors"
          >
            Need Custom HVAC Design? Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
