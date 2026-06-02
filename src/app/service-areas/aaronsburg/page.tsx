import type { Metadata } from "next";
import ServiceAreaPageTemplate from "@/components/sections/ServiceAreaPageTemplate";

export const metadata: Metadata = {
  title: "HVAC Contractor Aaronsburg, PA | Myers Heating & Cooling LLC",
  description: "Prompt, professional AC repairs, furnace installations, and seasonal maintenance in Aaronsburg, PA. Call Myers Heating & Cooling at (814) 404-0895.",
  alternates: {
    canonical: "/service-areas/aaronsburg",
  },
};

const pageData = {
  cityName: "Aaronsburg",
  zipCode: "16820",
  leadParagraph: "Myers Heating & Cooling LLC serves the historic Aaronsburg, PA community with premium, honest HVAC repair, replacement, and seasonal maintenance. We are dedicated to maintaining comfortable indoor spaces for all Aaronsburg residents.",
  detailedText: [
    "Aaronsburg homes feature diverse architectural layouts. We customize our comfort solutions for each home, offering central heat pump installations, furnace diagnostics, ductwork repairs, and advanced indoor air filtration systems.",
    "If your air conditioner stops running on a humid July afternoon or your furnace fails on a freezing January night, you can rely on our fast response times. We provide 24/7 emergency dispatch services to restore safety and comfort quickly.",
    "We prioritize transparent, flat-rate pricing. You will receive an exact quote for parts and repairs before our technicians begin any work."
  ],
  localKeywords: [
    "HVAC Contractor Aaronsburg PA",
    "AC Repair Aaronsburg PA",
    "Heating Repair Aaronsburg PA",
    "Furnace Replacement Aaronsburg",
    "HVAC Tune-Up Aaronsburg PA"
  ],
  neighboringTowns: ["Millheim", "Rebersburg", "Spring Mills", "Centre Hall"]
};

export default function AaronsburgPage() {
  return <ServiceAreaPageTemplate {...pageData} />;
}
