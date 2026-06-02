import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import LeadFormSection from "@/components/sections/LeadFormSection";
import { Phone, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Myers Heating & Cooling LLC | Rebersburg PA",
  description: "Contact Myers Heating & Cooling LLC. Call (814) 404-0895 for prompt diagnostics, furnace installations, AC repairs, and free replacement estimates in Rebersburg, PA.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="w-full flex flex-col">
      <PageHero
        title="Contact Myers Heating & Cooling"
        subtitle="Get in touch with local Pennsylvania HVAC experts. Request estimates, schedule tune-ups, or seek immediate emergency repair services."
        bgImage="/images/contact_hero.png"
      />

      {/* Main Info Blocks Section */}
      <section className="py-16 bg-bg-main px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Phone */}
          <div className="bg-bg-light border border-secondary/15 p-8 rounded-3xl card-shadow flex flex-col items-center text-center gap-4">
            <div className="p-4 bg-secondary/15 text-primary rounded-2xl">
              <Phone className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-heading font-extrabold text-lg text-primary">Call Directly</h3>
            <p className="text-xs text-text-muted font-semibold leading-relaxed">
              Speak with a local professional for prompt service scheduling or emergency dispatch.
            </p>
            <a href="tel:8144040895" className="text-base font-extrabold text-primary hover:text-secondary font-heading mt-2">
              (814) 404-0895
            </a>
          </div>

          {/* Email */}
          <div className="bg-bg-light border border-secondary/15 p-8 rounded-3xl card-shadow flex flex-col items-center text-center gap-4">
            <div className="p-4 bg-secondary/15 text-primary rounded-2xl">
              <Mail className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-heading font-extrabold text-lg text-primary">Send Email</h3>
            <p className="text-xs text-text-muted font-semibold leading-relaxed">
              Send us general inquiries, feedback, or custom project proposals.
            </p>
            <a href="mailto:info@myersheatingcoolingpa.com" className="text-sm font-extrabold text-primary hover:text-secondary mt-2">
              info@myersheatingcoolingpa.com
            </a>
          </div>

          {/* Address */}
          <div className="bg-bg-light border border-secondary/15 p-8 rounded-3xl card-shadow flex flex-col items-center text-center gap-4">
            <div className="p-4 bg-secondary/15 text-primary rounded-2xl">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-heading font-extrabold text-lg text-primary">Office Address</h3>
            <p className="text-xs text-text-muted font-semibold leading-relaxed">
              We operate out of Miles Township, serving all surrounding counties.
            </p>
            <span className="text-xs font-extrabold text-primary leading-relaxed mt-2">
              112 Smullton Rd, Rebersburg, PA 16872
            </span>
          </div>

          {/* Hours */}
          <div className="bg-bg-light border border-secondary/15 p-8 rounded-3xl card-shadow flex flex-col items-center text-center gap-4">
            <div className="p-4 bg-secondary/15 text-primary rounded-2xl">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-heading font-extrabold text-lg text-primary">Office Hours</h3>
            <p className="text-xs text-text-muted font-semibold leading-relaxed">
              Mon - Fri: 8:00 AM - 5:00 PM
            </p>
            <span className="text-xs font-extrabold text-accent bg-accent/15 px-3 py-1 rounded-full mt-2 border border-accent/10 flex items-center gap-1.5 animate-pulse">
              24/7 Emergency Repairs Open
            </span>
          </div>
        </div>
      </section>

      {/* Embedded Maps Section */}
      <section className="w-full bg-bg-light border-y border-secondary/10 py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="w-full aspect-[21/9] min-h-[300px] rounded-3xl overflow-hidden shadow-md border border-secondary/15 relative bg-secondary/5">
            <iframe
              title="Myers Heating & Cooling LLC Rebersburg PA Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3014.0471007758097!2d-77.4398757!3d40.9366349!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x463b2b6a5c9a1601%3A0x179c3b0449a2431!2sMyers%20Heating%20%26%20Cooling%20LLC!5e0!3m2!1sen!2s!4v1780402325251!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
            />
          </div>
        </div>
      </section>

      {/* Lead Form */}
      <LeadFormSection />
    </div>
  );
}
