import type { Metadata } from "next";
import ServicePageTemplate from "@/components/sections/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Heating & Furnace Repair | Rebersburg, PA | Myers Heating & Cooling",
  description: "Get prompt heating repairs and furnace troubleshooting in Rebersburg, PA. Fully licensed technicians, honest pricing, and 24/7 emergency service. Call today.",
  alternates: {
    canonical: "/services/heating-repair",
  },
};

const pageData = {
  title: "Heating & Furnace Repair Services in Rebersburg, PA",
  subtitle: "Keep your home warm, cozy, and safe with our expert heating diagnostics and professional furnace repairs.",
  heroFeatures: ["24/7 Emergency Repairs", "Experienced Heating Techs", "Upfront Pricing Quotes", "Furnaces & Heat Pumps"],
  overviewTitle: "Fast Diagnostics & Safe Heating Repairs",
  overviewText: [
    "Pennsylvania winters are severe, making a working heating system essential for survival. At Myers Heating & Cooling LLC, we understand the urgency when a furnace breaks down. We provide fast response times and dependable repair services for all heating system makes and models.",
    "Our technicians are skilled in troubleshooting gas furnaces, electric furnaces, heat pumps, and dual-fuel hybrid heating systems. We prioritize safety above all else, verifying gas pressures, venting integrity, and electrical safety on every repair call.",
    "From malfunctioning pilot lights and broken ignition sensors to failing blower motors and cracked heat exchangers, we diagnose the root cause and provide permanent repair options."
  ],
  processTitle: "Our Professional Heating Repair Process",
  processSteps: [
    { title: "Safety Inspection & Diagnostic", desc: "We check electrical contacts, test gas lines for leaks, inspect venting and flue pipes, and inspect the heat exchanger for safety cracks." },
    { title: "Transparent Explanation", desc: "We explain exactly what is causing the failure and present you with itemized repair options with upfront pricing before any work starts." },
    { title: "Precision Component Repair", desc: "Our technicians replace failing components (flame sensors, igniters, inducer motors, limit switches) with original manufacturer parts." },
    { title: "Carbon Monoxide Check", desc: "We perform combustion testing, verify clean ignition cycles, and run carbon monoxide monitors to guarantee your system is 100% safe." }
  ],
  checklistTitle: "Common Signs Your Heating Needs Repair",
  checklistItems: [
    "Vents are blowing cold air instead of warm",
    "Strange noises (thumping, loud clicks, squealing)",
    "Frequent short-cycling (furnace turns on and off)",
    "Pilot light flame is yellow instead of blue",
    "Gas odors or carbon monoxide alarm activation",
    "Dramatically increased heating bills"
  ],
  faqs: [
    { question: "Do you offer emergency weekend furnace repair?", answer: "Yes! We understand heating systems fail at the worst times. We offer 24/7 emergency dispatch services for freezing nights and weekend outages." },
    { question: "Why is my furnace blowing cold air?", answer: "This is often caused by a dirty air filter blocking airflow, a blown blower motor, a failed igniter, or a safety limit switch shutting down the burners due to overheating." },
    { question: "How long do central heating furnaces typically last?", answer: "Most residential gas furnaces have a lifespan of 15 to 20 years, provided they receive regular annual maintenance tune-ups." }
  ]
};

export default function HeatingRepairPage() {
  return <ServicePageTemplate {...pageData} />;
}
