import type { Metadata } from "next";
import ServicePageTemplate from "@/components/sections/ServicePageTemplate";

export const metadata: Metadata = {
  title: "HVAC Maintenance & Tune-Up | Rebersburg, PA | Myers Heating & Cooling",
  description: "Schedule seasonal AC or furnace maintenance tune-ups in Rebersburg, PA. Join our Pro Comfort program to extend equipment life and lower energy bills.",
  alternates: {
    canonical: "/services/maintenance",
  },
};

const pageData = {
  title: "HVAC Preventative Maintenance & Tune-Ups in Rebersburg, PA",
  subtitle: "Keep your heating and cooling systems running efficiently, extend equipment life, and prevent costly breakdown calls.",
  heroFeatures: ["Seasonal Tune-Up Specialists", "Pro Comfort Membership Deals", "Extend System Lifespan", "Lower Monthly Utility Bills"],
  overviewTitle: "Protect Your HVAC Investment with Proactive Care",
  overviewText: [
    "Just like changing the oil in your car, your heating and air conditioning systems require regular professional servicing to run reliably. Over time, dust buildup, loose electrical connections, and minor wear can lead to major equipment breakdowns.",
    "At Myers Heating & Cooling LLC, we offer comprehensive spring AC tune-ups and fall furnace inspections designed to keep your home comfortable year-round. Our thorough checking procedure identifies problems before they disrupt your comfort.",
    "We also offer our popular Pro Comfort Maintenance Program, which provides members with two annual precision tune-ups, priority scheduling, repair discounts, and zero overtime charges for emergencies."
  ],
  processTitle: "Our 24-Point Maintenance Inspection Process",
  processSteps: [
    { title: "Clean & Clear Coils & Blowers", desc: "We clean indoor and outdoor coils, blowers, and drain lines to ensure clean airflow and prevent moisture issues." },
    { title: "Inspect Electrical Contacts", desc: "We tighten wiring terminal screws, measure capacitor capacitance, check contactors, and test safety limit relays." },
    { title: "Measure Refrigerant & Pressures", desc: "We check coolant charge levels, verify compressor running currents, and check for signs of refrigerant leaks." },
    { title: "Optimize Burners & Combustion", desc: "On heating systems, we clean ignition electrodes, test gas valve operations, verify flue ventilation, and test for carbon monoxide leaks." }
  ],
  checklistTitle: "What's Included in a Tune-Up",
  checklistItems: [
    "Spring central AC clean & check",
    "Fall furnace combustion inspection",
    "Air filter checks and replacements",
    "Condensate drain line flushing",
    "Thermostat calibration tests",
    "Moving parts lubrication",
    "Full electrical safety diagnostics"
  ],
  faqs: [
    { question: "How often should HVAC systems be maintained?", answer: "We recommend professional servicing twice a year. Schedule AC maintenance in the spring (March-May) and furnace maintenance in the fall (September-November)." },
    { question: "What are the benefits of a maintenance plan?", answer: "Membership includes two annual tune-ups, priority emergency service, a 15% discount on parts and repairs, and waived overtime fees." },
    { question: "Can regular tune-ups lower my utility bills?", answer: "Yes! Cleaning dirty coils and calibrating airflow can restore up to 15% of your system's operating efficiency, reducing monthly bills." }
  ]
};

export default function MaintenancePage() {
  return <ServicePageTemplate {...pageData} />;
}
