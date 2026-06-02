import type { Metadata } from "next";
import ServicePageTemplate from "@/components/sections/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Furnace Installation & Heating Replacement | Rebersburg, PA",
  description: "Get a free estimate on gas furnace installations and energy-efficient heat pump replacements in Rebersburg, PA. Fully licensed professional installers.",
  alternates: {
    canonical: "/services/furnace-installation",
  },
};

const pageData = {
  title: "Professional Furnace Installation & Heating Upgrades in Rebersburg, PA",
  subtitle: "Ensure warm winter comfort and lower utility bills with a high-efficiency gas furnace or advanced heat pump system installation.",
  heroFeatures: ["Free Installation Estimates", "96%+ AFUE High-Efficiency", "Flexible Financing Options", "Licensed & Insured Installers"],
  overviewTitle: "Investing in Reliable Winter Warmth & Efficiency",
  overviewText: [
    "A failing heating system during a freezing Pennsylvania winter isn't just uncomfortable—it's a safety hazard. At Myers Heating & Cooling LLC, we install high-efficiency furnaces and heat pumps designed to handle Centre County's coldest weather conditions.",
    "Upgrading an old, inefficient heating system can lower your monthly energy consumption. Modern gas furnaces feature variable-speed blowers and two-stage gas valves, distributing heat more evenly while burning less fuel.",
    "We provide complete engineering load calculations, helping you select a heating system perfectly matched to your home's structural requirements. This prevents rapid cycling, reduces wear and tear, and maximizes system lifespan."
  ],
  processTitle: "Our Furnace Installation & Replacement Process",
  processSteps: [
    { title: "Duct Inspection & Sizing Analysis", desc: "We review your home layout, duct capacity, and heat loss metrics to size the furnace and match it with compatible indoor components." },
    { title: "Personalized Equipment Selection", desc: "We offer high-quality options from top manufacturers, selecting efficiency ratings (AFUE) that fit your budget and performance requirements." },
    { title: "Premium Installation Day", desc: "Our experienced crew extracts the old unit, updates sheet metal fittings, installs new exhaust venting, and updates gas connections safely." },
    { title: "Comprehensive Commissioning", desc: "We test gas intake pressures, verify exhaust flow, inspect flame performance, balance air flow, and program your thermostat." }
  ],
  checklistTitle: "Signs You Need a New Furnace",
  checklistItems: [
    "Your current furnace is older than 15-20 years",
    "Cracked heat exchanger (carbon monoxide hazard)",
    "Repair costs are starting to approach the price of replacement",
    "Rooms are heated unevenly with dry, dusty indoor air",
    "The blower motor runs constantly but never heats fully",
    "Gas burners are rusty or make booming sounds upon ignition"
  ],
  faqs: [
    { question: "What is AFUE, and what rating should I look for?", answer: "AFUE (Annual Fuel Utilization Efficiency) measures combustion efficiency. A 96% AFUE furnace converts 96% of gas into heat. We recommend 95-96%+ AFUE units to maximize fuel savings." },
    { question: "Should I install a gas furnace or a heat pump?", answer: "Gas furnaces provide intense heat on extremely cold days, while electric heat pumps excel in milder weather. We offer hybrid systems that combine both for the ultimate efficiency." },
    { question: "Do you offer free quotes for replacements?", answer: "Yes! We provide 100% free, no-obligation quotes for system replacements and new installations." }
  ]
};

export default function FurnaceInstallationPage() {
  return <ServicePageTemplate {...pageData} />;
}
