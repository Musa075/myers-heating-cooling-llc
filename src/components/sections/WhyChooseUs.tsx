"use client";

import { motion } from "framer-motion";
import { Users, Award, ShieldAlert, BadgePercent, Clock, ThumbsUp } from "lucide-react";

const features = [
  {
    title: "Local Expertise",
    desc: "Proudly based in Rebersburg. We understand Pennsylvania weather patterns and local heating/cooling challenges.",
    icon: Users,
  },
  {
    title: "Skilled Technicians",
    desc: "Our installers and repairmen are fully licensed, factory-trained, and continuously certified on modern HVAC systems.",
    icon: Award,
  },
  {
    title: "Transparent Pricing",
    desc: "No surprises or hidden fees. We provide detailed, upfront estimates and walk you through every option.",
    icon: BadgePercent,
  },
  {
    title: "Fast Scheduling",
    desc: "We respect your time. Count on prompt arrival, clean work areas, and efficient, disruption-free servicing.",
    icon: Clock,
  },
  {
    title: "Reliable Service",
    desc: "From the simplest thermostat adjustments to complex system designs, we maintain the highest service standards.",
    icon: ShieldAlert,
  },
  {
    title: "Customer Satisfaction",
    desc: "Backed by dozens of 5-star ratings from local homeowners. Your comfort is our primary business goal.",
    icon: ThumbsUp,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-bg-light border-y border-secondary/10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Panel */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <span className="text-sm font-extrabold text-accent uppercase tracking-widest">
              Why Choose Myers?
            </span>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-primary tracking-tight leading-tight">
              Pennsylvania's Top Choice for Professional Comfort
            </h2>
            <p className="text-base text-text-muted font-medium leading-relaxed">
              We stand apart through our commitment to transparency, precision workmanship, and direct owner accountability. We don't just fix equipment; we build long-term relationships based on real trust.
            </p>
            <div className="mt-4 p-5 bg-white border border-secondary/10 rounded-2xl flex flex-col gap-2">
              <span className="font-heading font-extrabold text-3xl text-secondary">100%</span>
              <span className="text-sm font-bold text-primary">Satisfaction Guaranteed on All Maintenance and System Replacements.</span>
            </div>
          </div>

          {/* Right Features Grid */}
          <div className="lg:col-span-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {features.map((feature, idx) => {
                const IconComp = feature.icon;
                return (
                  <motion.div
                    key={idx}
                    variants={cardVariants}
                    className="bg-white p-6 rounded-2xl border border-secondary/5 shadow-sm hover:shadow-md transition-shadow flex gap-4"
                  >
                    <div className="p-3 bg-secondary/10 rounded-xl text-primary h-fit shrink-0">
                      <IconComp className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-heading font-bold text-lg text-primary">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-text-muted leading-relaxed font-semibold">
                        {feature.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
