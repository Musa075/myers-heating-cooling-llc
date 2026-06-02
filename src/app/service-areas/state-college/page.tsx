import type { Metadata } from "next";
import ServiceAreaPageTemplate from "@/components/sections/ServiceAreaPageTemplate";

export const metadata: Metadata = {
  title: "HVAC Contractor State College, PA | Myers Heating & Cooling LLC",
  description: "Certified AC repairs, energy-efficient heat pump installations, and furnace servicing in State College, PA. Call Myers Heating & Cooling at (814) 404-0895.",
  alternates: {
    canonical: "/service-areas/state-college",
  },
};

const pageData = {
  cityName: "State College",
  zipCode: "16801",
  leadParagraph: "Myers Heating & Cooling LLC provides premier residential and commercial heating and cooling services in State College, PA. As a primary economic hub in Centre County, State College residents trust our team for fast, honest service.",
  detailedText: [
    "From university student rentals and single-family suburban homes to commercial offices, we understand the diverse property needs in State College. We offer fast scheduling, upfront flat-rate pricing, and high-efficiency system options to match any property profile.",
    "We specialize in modern heat pump installations, which provide highly efficient heating and cooling for homes in the region. We also provide commercial HVAC repair and preventative maintenance plans for retail units, restaurants, and local businesses.",
    "Whether your heat pump is icing over, your furnace pilot is out, or you want to schedule a routine spring AC check, we are ready to assist. Contact our office today for professional local service."
  ],
  localKeywords: [
    "HVAC Contractor State College PA",
    "AC Repair State College PA",
    "Heating Repair State College PA",
    "Heat Pump Installation State College",
    "Commercial HVAC State College PA"
  ],
  neighboringTowns: ["Bellefonte", "Centre Hall", "Spring Mills", "Rebersburg"]
};

export default function StateCollegePage() {
  return <ServiceAreaPageTemplate {...pageData} />;
}
