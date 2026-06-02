import type { Metadata } from "next";
import ServiceAreaPageTemplate from "@/components/sections/ServiceAreaPageTemplate";

export const metadata: Metadata = {
  title: "HVAC Contractor Millheim, PA | Myers Heating & Cooling LLC",
  description: "Myers Heating & Cooling LLC provides professional central AC repairs, furnace installations, and mini-split tune-ups in Millheim, PA. Call (814) 404-0895.",
  alternates: {
    canonical: "/service-areas/millheim",
  },
};

const pageData = {
  cityName: "Millheim",
  zipCode: "16854",
  leadParagraph: "Myers Heating & Cooling LLC provides prompt residential and commercial HVAC services in Millheim, PA. Located just a short drive south from our main shop, our technicians offer fast diagnostics and system installations for Millheim homeowners.",
  detailedText: [
    "Millheim features a unique mix of beautiful historic homes and modern structures. Historic houses often lack traditional ductwork, making ductless mini-split systems a highly popular choice for energy-efficient heating and cooling. Our crew is highly experienced in designing and installing custom mini-splits that preserve your home's historic integrity.",
    "If your property uses traditional ductwork, we offer central air conditioner installations, high-efficiency gas furnaces, and hybrid heat pump setups. We walk you through every option and provide detailed, transparent quotes.",
    "We also prioritize emergency heating and cooling repairs for Millheim business owners and homeowners, ensuring you have help when you need it most."
  ],
  localKeywords: [
    "HVAC Contractor Millheim PA",
    "AC Repair Millheim PA",
    "Heating Repair Millheim PA",
    "Mini-Split Installation Millheim",
    "Furnace Replacement Millheim PA"
  ],
  neighboringTowns: ["Aaronsburg", "Rebersburg", "Spring Mills", "Centre Hall"]
};

export default function MillheimPage() {
  return <ServiceAreaPageTemplate {...pageData} />;
}
