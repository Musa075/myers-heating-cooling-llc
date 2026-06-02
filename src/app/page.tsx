import HeroSection from "@/components/sections/HeroSection";
import TrustBar from "@/components/sections/TrustBar";
import ServicesOverview from "@/components/sections/ServicesOverview";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import AboutSection from "@/components/sections/AboutSection";
import ServiceAreaSection from "@/components/sections/ServiceAreaSection";
import MaintenancePlansSection from "@/components/sections/MaintenancePlansSection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import FinancingSection from "@/components/sections/FinancingSection";
import FAQSection from "@/components/sections/FAQSection";
import LeadFormSection from "@/components/sections/LeadFormSection";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  const hvacSchema = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "name": "Myers Heating & Cooling LLC",
    "image": "https://myersheatingcoolingpa.com/images/hvac_hero_technician.png",
    "telephone": "(814) 404-0895",
    "email": "info@myersheatingcoolingpa.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "112 Smullton Rd",
      "addressLocality": "Rebersburg",
      "addressRegion": "PA",
      "postalCode": "16872",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 40.910300,
      "longitude": -77.458995
    },
    "url": "https://myersheatingcoolingpa.com",
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "17:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59",
        "description": "Emergency services only"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "54"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hvacSchema) }}
      />
      <div className="w-full flex flex-col">
        <HeroSection />
        <TrustBar />
        <ServicesOverview />
        <WhyChooseUs />
        <AboutSection />
        <ServiceAreaSection />
        <MaintenancePlansSection />
        <ReviewsSection />
        <FinancingSection />
        <FAQSection />
        <LeadFormSection />
        <FinalCTA />
      </div>
    </>
  );
}
