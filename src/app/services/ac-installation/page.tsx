import type { Metadata } from "next";
import ServicePageTemplate from "@/components/sections/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Air Conditioning Installation & Replacement | Rebersburg, PA",
  description: "Get a free estimate on energy-efficient central AC installations and heat pump replacements in Rebersburg, PA. Save on utility bills with modern, premium cooling systems.",
  alternates: {
    canonical: "/services/ac-installation",
  },
};

const pageData = {
  title: "Professional AC Installation & System Upgrades in Rebersburg, PA",
  subtitle: "Upgrade to an energy-efficient cooling system tailored for your home. Free estimates on system replacements and professional sizing.",
  heroFeatures: ["Free Replacement Estimates", "Energy Star Rated Systems", "Flexible Financing Available", "Expert Load Sizing & Design"],
  overviewTitle: "Premium Cooling Installations for Long-Term Efficiency",
  overviewText: [
    "Replacing an old, inefficient cooling system is a major home investment. At Myers Heating & Cooling LLC, we guide you through every step to ensure you get the perfect air conditioner or heat pump for your home size, budget, and comfort needs.",
    "We calculate exact heating and cooling loads for your property, ensuring your new system is sized correctly. Under-sized units struggle to keep up, while over-sized units cycle frequently, leading to higher bills and premature failure.",
    "By upgrading to a modern 16+ SEER central air conditioner or advanced heat pump system, you will enjoy quieter operation, superior humidity removal, and immediate savings on your monthly energy bills."
  ],
  processTitle: "Our Air Conditioning Installation Process",
  processSteps: [
    { title: "Home Evaluation & Load Calculation", desc: "We measure your home, evaluate insulation values, and compute heat gains to determine the exact cooling capacity (tonnage) required." },
    { title: "Custom System Proposal", desc: "We provide detailed proposals showing various efficiency tiers (SEER/SEER2), brand options, financing plans, and eligible utility rebates." },
    { title: "Expert Installation Day", desc: "Our technicians safely remove your old unit, install the new indoor/outdoor coils, check electrical lines, and run fresh refrigerant lines." },
    { title: "Post-Install Calibration", desc: "We test duct static pressures, charge refrigerant to manufacturer specs, test thermostat links, and train you on operations." }
  ],
  checklistTitle: "Signs It's Time to Replace Your AC",
  checklistItems: [
    "Your current system is more than 10-15 years old",
    "Frequent breakdown calls and rising repair bills",
    "Energy bills are steadily climbing every summer",
    "Certain rooms are always hot while others are freezing",
    "Your unit uses older, phased-out R-22 refrigerant",
    "The compressor makes loud, grinding noises"
  ],
  faqs: [
    { question: "How long does a new AC installation take?", answer: "Most residential central air conditioning replacements are completed in a single day, causing minimal disruption to your household routine." },
    { question: "Do you offer financing for new installations?", answer: "Yes! We offer flexible monthly payment options for qualifying customers, making it easier to invest in a high-efficiency system." },
    { question: "What is SEER, and what rating do I need?", answer: "SEER (Seasonal Energy Efficiency Ratio) measures cooling efficiency. Higher numbers mean better efficiency. We recommend at least 15-16 SEER for optimal balance of upfront cost and long-term utility savings in Pennsylvania." }
  ]
};

export default function ACInstallationPage() {
  return <ServicePageTemplate {...pageData} />;
}
