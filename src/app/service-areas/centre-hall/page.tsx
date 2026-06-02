import type { Metadata } from "next";
import ServiceAreaPageTemplate from "@/components/sections/ServiceAreaPageTemplate";

export const metadata: Metadata = {
  title: "HVAC Contractor Centre Hall, PA | Myers Heating & Cooling LLC",
  description: "Myers Heating & Cooling LLC provides professional furnace repair, AC installations, and heat pump servicing in Centre Hall, PA. Call (814) 404-0895.",
  alternates: {
    canonical: "/service-areas/centre-hall",
  },
};

const pageData = {
  cityName: "Centre Hall",
  zipCode: "16828",
  leadParagraph: "Myers Heating & Cooling LLC is the leading heating and cooling specialist serving Centre Hall, PA. Homeowners in Centre Hall trust our certified team for transparent diagnostics, fair pricing, and expert installations.",
  detailedText: [
    "Centre Hall's seasonal weather requires adaptable comfort systems. We specialize in high-efficiency heat pumps and furnaces that maintain comfortable indoor climates. We handle everything from minor repairs and thermostat calibrations to full comfort system engineering and replacements.",
    "Our team is locally based, meaning we can arrive at your Centre Hall residence promptly. We respect your home, using shoe covers and drop cloths, and cleanup completely after concluding work.",
    "Join our Pro Comfort maintenance program to keep your heating and cooling running efficiently and lower your monthly Penns Valley energy bills."
  ],
  localKeywords: [
    "HVAC Contractor Centre Hall PA",
    "AC Repair Centre Hall PA",
    "Heating Repair Centre Hall PA",
    "Furnace Installation Centre Hall",
    "HVAC Maintenance Centre Hall"
  ],
  neighboringTowns: ["Spring Mills", "State College", "Madisonburg", "Millheim"]
};

export default function CentreHallPage() {
  return <ServiceAreaPageTemplate {...pageData} />;
}
