import type { Metadata } from "next";
import ServiceAreaPageTemplate from "@/components/sections/ServiceAreaPageTemplate";

export const metadata: Metadata = {
  title: "HVAC Contractor Spring Mills, PA | Myers Heating & Cooling LLC",
  description: "Certified heating repairs, air conditioning service, and furnace installations in Spring Mills, PA. Contact Myers Heating & Cooling at (814) 404-0895.",
  alternates: {
    canonical: "/service-areas/spring-mills",
  },
};

const pageData = {
  cityName: "Spring Mills",
  zipCode: "16875",
  leadParagraph: "Myers Heating & Cooling LLC provides certified HVAC repair, installation, and preventative maintenance for the Spring Mills, PA community. We help Penns Valley families stay comfortable in all weather conditions.",
  detailedText: [
    "Spring Mills' historic farmhouses and contemporary homes have unique heating and cooling needs. We customize our offerings to suit, providing high-efficiency furnace replacements, heat pump repairs, ductwork sealing, and indoor air purification upgrades.",
    "Our technicians are local, fully licensed, and highly experienced. We focus on providing honest diagnostics, helping you resolve failures quickly without pushing unnecessary system upgrades.",
    "If your cooling or heating fails, we provide 24/7 emergency dispatch services to Spring Mills, ensuring you never have to sleep in freezing or sweltering conditions."
  ],
  localKeywords: [
    "HVAC Contractor Spring Mills PA",
    "AC Repair Spring Mills PA",
    "Heating Repair Spring Mills PA",
    "Furnace Replacement Spring Mills",
    "HVAC Maintenance Spring Mills"
  ],
  neighboringTowns: ["Millheim", "Centre Hall", "Rebersburg", "Aaronsburg"]
};

export default function SpringMillsPage() {
  return <ServiceAreaPageTemplate {...pageData} />;
}
