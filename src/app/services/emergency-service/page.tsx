import type { Metadata } from "next";
import ServicePageTemplate from "@/components/sections/ServicePageTemplate";

export const metadata: Metadata = {
  title: "24/7 Emergency HVAC Repair | Rebersburg, PA | Myers Heating & Cooling",
  description: "Need emergency HVAC repairs? We offer 24/7 furnace and air conditioning diagnostics in Rebersburg, PA. Call (814) 404-0895 for rapid assistance.",
  alternates: {
    canonical: "/services/emergency-service",
  },
};

const pageData = {
  title: "24/7 Emergency HVAC Repair in Rebersburg, PA",
  subtitle: "Stuck without heat in freezing winter or cooling in sweltering summer? Call (814) 404-0895 for immediate emergency dispatch.",
  heroFeatures: ["Available 24/7/365", "Rapid Dispatch & Response", "Licensed & Safe Technicians", "No Hidden Overtime Fees"],
  overviewTitle: "Fast Response for Heating & Cooling Emergencies",
  overviewText: [
    "A total HVAC failure is more than just inconvenient; in sub-zero winter temperatures, it can cause frozen water pipes, and in extreme summer heat, it poses health risks to seniors, children, and pets. At Myers Heating & Cooling LLC, we treat HVAC emergencies with absolute urgency.",
    "We provide 24/7 emergency dispatch services throughout Rebersburg and Centre County. When you call us, you speak directly with local professionals, not automated call centers. We send a licensed technician to diagnose the issue quickly.",
    "Our service trucks are stocked with critical parts like igniters, capacitors, gas valves, control boards, and fan motors, allowing us to repair most failures in a single visit."
  ],
  processTitle: "Our Emergency Dispatch & Repair Process",
  processSteps: [
    { title: "Immediate Telephone Dispatch", desc: "When you call (814) 404-0895, we record your emergency details and coordinate a technician to head your way." },
    { title: "Rapid On-Site Arrival", desc: "Our technician arrives promptly, inspects the failed equipment, and conducts critical safety checks." },
    { title: "Clear Options & Flat Rates", desc: "We explain the cause of failure and give a flat-rate repair price. No hidden surprise overtime fees." },
    { title: "System Restoration", desc: "We complete repairs, verify combustion safety and airflow, and run a final test cycle to guarantee comfort." }
  ],
  checklistTitle: "What Constitutes an HVAC Emergency?",
  checklistItems: [
    "No heat during sub-freezing winter weather",
    "No cooling during extreme summer heatwaves",
    "Carbon monoxide detector alarm sounding",
    "Strong gas odor around furnace (evacuate first!)",
    "Burning smells or sparks from your HVAC unit",
    "Water leaks flooding floors around units"
  ],
  faqs: [
    { question: "What should I do if I smell gas around my furnace?", answer: "Turn off the gas valve if safe, immediately evacuate your family from the home, and call 911 or your gas company. Once the site is declared safe, call us to repair the leak." },
    { question: "Do you charge extra for emergency calls?", answer: "We charge a standard dispatch diagnostic fee to cover travel and troubleshooting. All repair options are quoted flat-rate with no hidden surprises." },
    { question: "Can I do anything before the technician arrives?", answer: "Check your thermostat battery, verify your breakers aren't tripped, and clear snow or debris away from your outdoor unit." }
  ]
};

export default function EmergencyServicePage() {
  return <ServicePageTemplate {...pageData} />;
}
