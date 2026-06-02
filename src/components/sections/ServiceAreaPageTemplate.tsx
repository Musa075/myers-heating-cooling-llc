import Link from "next/link";
import { MapPin, Phone, CheckCircle2, ShieldCheck, Clock, Award } from "lucide-react";
import LeadFormSection from "./LeadFormSection";

interface ServiceAreaPageProps {
  cityName: string;
  zipCode: string;
  leadParagraph: string;
  detailedText: string[];
  localKeywords: string[];
  neighboringTowns: string[];
}

export default function ServiceAreaPageTemplate({
  cityName,
  zipCode,
  leadParagraph,
  detailedText,
  localKeywords,
  neighboringTowns,
}: ServiceAreaPageProps) {
  return (
    <div className="w-full flex flex-col">
      {/* Service Area Hero */}
      <section className="relative bg-primary text-white pt-16 pb-20 px-4 overflow-hidden border-b border-secondary/15">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-light" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-5 relative">
          <span className="text-xs font-extrabold text-accent uppercase tracking-widest bg-accent/20 px-3 py-1 rounded-full border border-accent/20 flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            Centre County Service Areas
          </span>

          <h1 className="font-heading font-extrabold text-3xl md:text-5xl text-white tracking-tight leading-tight max-w-4xl">
            HVAC Contractor in {cityName}, PA
          </h1>

          <p className="text-base md:text-lg text-bg-light/80 max-w-2xl font-medium leading-relaxed">
            Myers Heating & Cooling LLC provides certified air conditioning repairs, heating installations, and preventative maintenance for homes and offices in {cityName} (ZIP {zipCode}) and surrounding areas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-sm pt-4">
            <a
              href="tel:8144040895"
              className="flex-1 flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white py-3.5 rounded-xl font-bold text-sm shadow-md transition-colors"
            >
              <Phone className="h-4.5 w-4.5" />
              Call Now
            </a>
            <Link
              href="#estimate-form"
              className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-bg-light text-primary py-3.5 rounded-xl font-bold text-sm transition-colors"
            >
              Request Estimate
            </Link>
          </div>
        </div>
      </section>

      {/* City Specific Content & Local Trust Section */}
      <section className="py-20 bg-bg-main px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Detailed SEO Copy */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-primary tracking-tight">
              Reliable Heating & Air Conditioning Services in {cityName}, PA
            </h2>
            
            <p className="text-base text-text-muted font-bold leading-relaxed">
              {leadParagraph}
            </p>

            {detailedText.map((paragraph, idx) => (
              <p key={idx} className="text-base text-text-muted leading-relaxed font-semibold">
                {paragraph}
              </p>
            ))}

            {/* Quick Link Grid of Services */}
            <div className="flex flex-col gap-4 pt-6 border-t border-secondary/10">
              <h3 className="font-heading font-bold text-xl text-primary">
                HVAC Solutions Offered in {cityName}:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link
                  href="/services/ac-repair"
                  className="p-4 bg-bg-light border border-secondary/15 rounded-xl text-sm font-bold text-primary hover:border-secondary hover:text-secondary shadow-sm transition-all"
                >
                  &rarr; Central AC Repair & Diagnostics
                </Link>
                <Link
                  href="/services/ac-installation"
                  className="p-4 bg-bg-light border border-secondary/15 rounded-xl text-sm font-bold text-primary hover:border-secondary hover:text-secondary shadow-sm transition-all"
                >
                  &rarr; Energy-Efficient AC Installations
                </Link>
                <Link
                  href="/services/heating-repair"
                  className="p-4 bg-bg-light border border-secondary/15 rounded-xl text-sm font-bold text-primary hover:border-secondary hover:text-secondary shadow-sm transition-all"
                >
                  &rarr; Heating Repairs & Furnace Diagnostics
                </Link>
                <Link
                  href="/services/furnace-installation"
                  className="p-4 bg-bg-light border border-secondary/15 rounded-xl text-sm font-bold text-primary hover:border-secondary hover:text-secondary shadow-sm transition-all"
                >
                  &rarr; Furnace Upgrades & Installations
                </Link>
              </div>
            </div>
          </div>

          {/* Right Local Signals Panel */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-bg-light border-2 border-secondary/15 rounded-3xl p-8 card-shadow flex flex-col gap-6">
              <div className="flex items-center gap-2 pb-4 border-b border-secondary/15">
                <Award className="h-6 w-6 text-secondary" />
                <h3 className="font-heading font-extrabold text-lg text-primary">
                  Why {cityName} Trusts Myers
                </h3>
              </div>

              <ul className="flex flex-col gap-3 text-sm font-semibold text-text-main">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-secondary shrink-0" />
                  <span>Licensed PA HIC Contractor</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-secondary shrink-0" />
                  <span>Prompt Local Dispatch Times</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-secondary shrink-0" />
                  <span>Upfront, Honest Pricing</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-secondary shrink-0" />
                  <span>100% Satisfaction Guarantee</span>
                </li>
              </ul>

              {/* Local keywords block */}
              <div className="bg-white border border-secondary/10 p-4 rounded-xl flex flex-col gap-2">
                <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider">
                  Target Services in Your Area
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {localKeywords.map((kw, i) => (
                    <span
                      key={i}
                      className="text-[10px] bg-secondary/10 text-primary font-bold px-2 py-0.5 rounded-md"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Surrounding Areas Widget */}
            {neighboringTowns.length > 0 && (
              <div className="bg-white border border-secondary/10 rounded-3xl p-6 shadow-sm">
                <h4 className="font-heading font-extrabold text-sm text-primary uppercase tracking-wider mb-3">
                  Also Servicing Nearby Towns:
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {neighboringTowns.map((town) => (
                    <Link
                      key={town}
                      href={`/service-areas/${town.toLowerCase().replace(" ", "-")}`}
                      className="text-xs font-semibold text-text-muted hover:text-secondary transition-colors"
                    >
                      &bull; {town}, PA
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Lead Form Section */}
      <LeadFormSection />
    </div>
  );
}
