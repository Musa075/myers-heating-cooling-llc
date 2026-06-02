import type { Metadata } from "next";
import ServicePageTemplate from "@/components/sections/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Air Conditioning Repair | Rebersburg, PA | Myers Heating & Cooling",
  description: "Prompt, reliable AC repair and diagnostics in Rebersburg, PA. Honest pricing, licensed technicians, and 24/7 emergency service. Call today for fast cooling repairs.",
  alternates: {
    canonical: "/services/ac-repair",
  },
};

const pageData = {
  title: "Air Conditioning Repair & Troubleshooting in Rebersburg, PA",
  subtitle: "Fast, reliable diagnostics and professional repairs to get your central cooling system or heat pump running efficiently again.",
  heroFeatures: ["Same-Day Service Available", "5-Star Rated Diagnostics", "Certified Air Conditioning Pros", "24/7 Emergency Repairs"],
  overviewTitle: "Reliable AC Repairs to Keep Your Home Cool & Comfortable",
  overviewText: [
    "When Pennsylvania summers heat up, a malfunctioning air conditioner can quickly turn your home into an oven. At Myers Heating & Cooling LLC, we specialize in repairing all major central air conditioner brands, ductless mini-splits, and heat pump systems.",
    "Our experienced technicians arrive with fully-stocked trucks, ready to diagnose issues quickly. We explain our findings transparently, offer upfront pricing, and perform durable repairs so you can enjoy worry-free cooling.",
    "Whether your system is blowing warm air, cycling constantly, making loud noises, or refusing to turn on, we have the skills and tools to restore your system to peak performance."
  ],
  processTitle: "Our Air Conditioning Repair Process",
  processSteps: [
    { title: "Detailed Diagnostic Inspection", desc: "We test thermostat signals, inspect electrical relays, check blower motors, and measure refrigerant charges to locate the exact cause of system failure." },
    { title: "Transparent Findings & Quote", desc: "We present our diagnostic findings clearly and provide an upfront, flat-rate quote for repair options so you can make an informed decision." },
    { title: "Precision Repair Execution", desc: "Our licensed technicians replace faulty components (capacitors, fan blades, coils, compressors) using high-quality manufacturer-approved parts." },
    { title: "Performance Testing", desc: "We run the system through full cycles, check air flow volumes, and verify temperature drop across your home before concluding service." }
  ],
  checklistTitle: "Common Signs You Need AC Repair",
  checklistItems: [
    "Warm air coming from your vents",
    "Strange noises (rattling, squealing, buzzing)",
    "Frequent system cycling (turns off/on rapidly)",
    "Refrigerant leaks or moisture pooling around unit",
    "High indoor humidity levels",
    "Unexplained spikes in electrical bills"
  ],
  faqs: [
    { question: "How much does an AC diagnostic call cost?", answer: "We offer fair and transparent diagnostic fees. Once we arrive and identify the issue, we provide a complete repair quote before any work begins." },
    { question: "Why is my AC running but blowing warm air?", answer: "This is usually caused by a dirty air filter, a tripped outdoor breaker, a failing compressor capacitor, or low refrigerant levels due to a system leak." },
    { question: "Should I repair or replace my older AC unit?", answer: "If your system is over 10-12 years old and requires repairs costing more than half its value, upgrading to a high-efficiency system is usually the more cost-effective choice." }
  ]
};

export default function ACRepairPage() {
  return <ServicePageTemplate {...pageData} />;
}
