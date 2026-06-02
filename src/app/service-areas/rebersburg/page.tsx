import type { Metadata } from "next";
import ServiceAreaPageTemplate from "@/components/sections/ServiceAreaPageTemplate";

export const metadata: Metadata = {
  title: "HVAC Contractor Rebersburg, PA | Myers Heating & Cooling LLC",
  description: "Need HVAC services in Rebersburg, PA? Myers Heating & Cooling LLC provides 5-star furnace repair, AC installs, and tune-ups. Call (814) 404-0895 today.",
  alternates: {
    canonical: "/service-areas/rebersburg",
  },
};

const pageData = {
  cityName: "Rebersburg",
  zipCode: "16872",
  leadParagraph: "Myers Heating & Cooling LLC is proudly headquartered at 112 Smullton Rd in Rebersburg, PA. Because our office is located right here in the heart of Miles Township, we provide homeowners and businesses throughout Rebersburg with the fastest HVAC diagnostic and emergency repair response times.",
  detailedText: [
    "Being a local Rebersburg business means we are highly familiar with the local climate and residential needs in Miles Township. We understand how crucial a working furnace is during freezing Centre County winters, and how important a clean, working air conditioner is on humid summer afternoons.",
    "Our technicians are fully licensed, insured, and certified. We offer transparent diagnostic troubleshooting, flat-rate pricing, and quality system installations. Because we reside and work in the same community, we guarantee direct accountability and owner-backed workmanship.",
    "If your system is making strange noises, blowing weak air, or has stopped heating or cooling altogether, do not hesitate to contact our office. We are just down the road and ready to restore your comfort."
  ],
  localKeywords: [
    "HVAC Contractor Rebersburg PA",
    "AC Repair Rebersburg PA",
    "Heating Repair Rebersburg PA",
    "Furnace Installation Rebersburg",
    "HVAC Maintenance Rebersburg PA"
  ],
  neighboringTowns: ["Madisonburg", "Millheim", "Aaronsburg", "Spring Mills"]
};

export default function RebersburgPage() {
  return <ServiceAreaPageTemplate {...pageData} />;
}
