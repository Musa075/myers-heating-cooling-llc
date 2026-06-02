import type { Metadata } from "next";
import ServicePageTemplate from "@/components/sections/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Indoor Air Quality Services | Rebersburg, PA | Myers Heating & Cooling",
  description: "Improve your home's air quality. We install whole-house air purifiers, high-efficiency filters, and humidity control systems in Rebersburg, PA.",
  alternates: {
    canonical: "/services/indoor-air-quality",
  },
};

const pageData = {
  title: "Whole-Home Indoor Air Quality Solutions in Rebersburg, PA",
  subtitle: "Breathe cleaner, healthier air with advanced filtration, UV air purification, and whole-house humidity controls.",
  heroFeatures: ["HEPA Filtration Upgrades", "UV-C Germicidal Air Purifiers", "Whole-Home Humidifiers", "Remove Allergens & Dust"],
  overviewTitle: "Why Indoor Air Quality Matters for Your Family",
  overviewText: [
    "Did you know that indoor air can be up to five times more polluted than outdoor air? Because modern homes are built airtight to save energy, airborne dust, pet dander, pollen, mold spores, and viruses get trapped inside, circulating through your ductwork.",
    "At Myers Heating & Cooling LLC, we look beyond heating and cooling to analyze the air you breathe. We install whole-house indoor air quality (IAQ) systems that integrate directly with your central ductwork to clean the air silently and effectively.",
    "Whether you struggle with seasonal allergies, dry winter skin, musty pet odors, or frequent respiratory issues, we can design a custom air quality solution to fit your lifestyle."
  ],
  processTitle: "Our Air Quality Assessment & Installation Process",
  processSteps: [
    { title: "Duct & System Compatibility", desc: "We evaluate your current furnace or air handler duct sizes to determine which air cleaners can be installed without restricting airflow." },
    { title: "Custom Air Treatment Design", desc: "We recommend solutions based on your goals, whether that means media filter cabinets, active carbon panels, or germicidal UV units." },
    { title: "Seamless System Integration", desc: "Our technicians cut into your return plenums and mount the new air cleaner, wire the system, and seal connections for zero leakage." },
    { title: "Airflow Balancing & Tests", desc: "We measure static duct pressures and test airflow velocity to guarantee your heating and cooling performance remains optimal." }
  ],
  checklistTitle: "Signs You Need Better Air Quality",
  checklistItems: [
    "Excessive dust buildup on furniture and vents",
    "Frequent sneezing, dry eyes, or throat irritation",
    "Lingering cooking, pet, or chemical odors",
    "Dry air and static shocks in the winter",
    "High indoor humidity and mold growth in summer",
    "Frequent respiratory issues or asthma flare-ups"
  ],
  faqs: [
    { question: "How do UV light air purifiers work?", answer: "We install germicidal UV-C lights inside your furnace or ductwork. As air flows past, the UV light disrupts the DNA of mold spores, bacteria, and viruses, neutralizing them." },
    { question: "What is the benefit of a whole-house humidifier?", answer: "Dry winter air pulls moisture from your skin and wood furniture. A whole-house humidifier keeps humidity in the comfortable 35-50% range, protecting your home and health." },
    { question: "How often should I change my air filters?", answer: "Standard 1-inch filters should be changed every 30-90 days. Large 4-inch media filters can last 6-12 months before needing replacement." }
  ]
};

export default function IndoorAirQualityPage() {
  return <ServicePageTemplate {...pageData} />;
}
