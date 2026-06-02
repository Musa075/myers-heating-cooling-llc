import type { Metadata } from "next";
import ServicePageTemplate from "@/components/sections/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Commercial HVAC Services | Rebersburg, PA | Myers Heating & Cooling",
  description: "Reliable commercial heating and cooling services in Rebersburg, PA. Maintenance plans, rooftop unit repairs, and system replacements for small businesses.",
  alternates: {
    canonical: "/services/commercial-hvac",
  },
};

const pageData = {
  title: "Commercial Heating & Cooling in Rebersburg, PA",
  subtitle: "Keep your employees, clients, and assets comfortable with our commercial HVAC repair, replacement, and preventative maintenance.",
  heroFeatures: ["Rooftop Unit Specialists", "Custom Maintenance Programs", "Minimizing Business Downtime", "Commercial Replacements"],
  overviewTitle: "Reliable Heating & Cooling for Local PA Businesses",
  overviewText: [
    "Downtime is costly for any business. When a commercial air conditioner or furnace fails, it affects employee productivity, customer comfort, and can threaten inventory or server equipment. At Myers Heating & Cooling LLC, we work efficiently to resolve commercial HVAC issues.",
    "We service light commercial systems, including split systems, packaged rooftop units, exhaust fans, and ductless zoned systems. Our technicians are trained to work on commercial-grade electrical controls and complex refrigeration cycles.",
    "We also specialize in custom commercial preventative maintenance agreements, which keep system filters clean, inspect belt drives, and prevent sudden business disruptions."
  ],
  processTitle: "Our Commercial HVAC Service Approach",
  processSteps: [
    { title: "Commercial Diagnostic Inspection", desc: "We check building automation signals, test three-phase electrical connections, check contactors, and measure refrigerant pressures." },
    { title: "Upfront Cost Estimation", desc: "We present a detailed breakdown of repairs and coordinate with your facilities manager to align with budget parameters." },
    { title: "Rapid System Restoration", desc: "We perform repairs using premium commercial-grade parts. We work around your hours to prevent business disruption." },
    { title: "Preventative tune-ups", desc: "We check fan belt tensions, inspect economizers, blow out drain lines, and replace air filters to ensure long-term stability." }
  ],
  checklistTitle: "Our Commercial Services Include",
  checklistItems: [
    "Packaged rooftop unit (RTU) repairs",
    "Split system heating & cooling installs",
    "Preventative commercial maintenance plans",
    "Multi-zone ductless mini-split setups",
    "Exhaust fan and ventilation upgrades",
    "Thermostat and zoning controls setup"
  ],
  faqs: [
    { question: "Do you offer priority service for commercial clients?", answer: "Yes! Commercial maintenance program members receive priority emergency dispatch, helping minimize operational downtime." },
    { question: "What sizes of commercial systems do you service?", answer: "We specialize in light commercial systems up to 25 tons, including packaged rooftop systems and multi-split layouts common in retail and office spaces." },
    { question: "How often should commercial filters be changed?", answer: "Due to higher dust loads, commercial system filters should be changed every 30 to 60 days to protect blower motors and maintain air quality." }
  ]
};

export default function CommercialHVACPage() {
  return <ServicePageTemplate {...pageData} />;
}
