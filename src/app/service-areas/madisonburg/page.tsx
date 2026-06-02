import type { Metadata } from "next";
import ServiceAreaPageTemplate from "@/components/sections/ServiceAreaPageTemplate";

export const metadata: Metadata = {
  title: "HVAC Contractor Madisonburg, PA | Myers Heating & Cooling LLC",
  description: "Myers Heating & Cooling LLC provides certified air conditioning repairs, heating installations, and tune-ups in Madisonburg, PA. Call (814) 404-0895.",
  alternates: {
    canonical: "/service-areas/madisonburg",
  },
};

const pageData = {
  cityName: "Madisonburg",
  zipCode: "16852",
  leadParagraph: "Myers Heating & Cooling LLC is the premier heating and cooling contractor serving the Madisonburg, PA community. With our primary shop just down Route 192, we can quickly dispatch technicians to resolve your heating or AC troubles.",
  detailedText: [
    "Madisonburg's rural residential homes require robust, dependable heating systems to handle long, cold central Pennsylvania winters. We specialize in high-efficiency gas furnaces and dual-fuel hybrid heat pumps that provide cost-effective heating during freezing months.",
    "During the summer, we keep Madisonburg homes comfortable with central AC servicing, repairs, and filter replacements. Our upfront pricing and honest diagnostic procedures mean you will never see hidden fees or unnecessary upsells on your bill.",
    "Whether you need a quick repair or a complete comfort upgrade, we treat your home with the care and respect it deserves."
  ],
  localKeywords: [
    "HVAC Contractor Madisonburg PA",
    "AC Repair Madisonburg PA",
    "Heating Repair Madisonburg PA",
    "Furnace Installation Madisonburg",
    "HVAC Maintenance Madisonburg PA"
  ],
  neighboringTowns: ["Rebersburg", "Centre Hall", "Bellefonte", "Millheim"]
};

export default function MadisonburgPage() {
  return <ServiceAreaPageTemplate {...pageData} />;
}
