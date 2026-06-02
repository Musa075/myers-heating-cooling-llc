import type { Metadata } from "next";
import ServiceAreaPageTemplate from "@/components/sections/ServiceAreaPageTemplate";

export const metadata: Metadata = {
  title: "HVAC Contractor Bellefonte, PA | Myers Heating & Cooling LLC",
  description: "Get reliable air conditioning repairs, heating tune-ups, and furnace installations in Bellefonte, PA. Call Myers Heating & Cooling at (814) 404-0895.",
  alternates: {
    canonical: "/service-areas/bellefonte",
  },
};

const pageData = {
  cityName: "Bellefonte",
  zipCode: "16823",
  leadParagraph: "Myers Heating & Cooling LLC provides commercial and residential heating and cooling services in Bellefonte, PA. Our technicians are fully licensed to diagnose, repair, and install premium HVAC systems in Bellefonte and surrounding communities.",
  detailedText: [
    "Bellefonte is famous for its historic Victorian homes and active commercial downtown. Historic buildings present unique heating and cooling challenges. We specialize in retrofitting older homes with modern ductless mini-split systems, providing customized heating and cooling without compromising plaster walls or ceiling architectures.",
    "For newer residential properties, we install energy-efficient central air conditioners and furnaces. We also offer light commercial services, keeping Bellefonte storefronts, offices, and property rentals comfortable for employees and tenants.",
    "We provide upfront estimates, detailed load calculations, and flexible financing options to make system replacements stress-free."
  ],
  localKeywords: [
    "HVAC Contractor Bellefonte PA",
    "AC Repair Bellefonte PA",
    "Heating Repair Bellefonte PA",
    "Furnace Installation Bellefonte",
    "Commercial HVAC Bellefonte PA"
  ],
  neighboringTowns: ["State College", "Madisonburg", "Centre Hall", "Spring Mills"]
};

export default function BellefontePage() {
  return <ServiceAreaPageTemplate {...pageData} />;
}
