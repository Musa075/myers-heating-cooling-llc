"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Search, CheckCircle, XCircle } from "lucide-react";

const serviceTowns = [
  { name: "Rebersburg", zip: "16872" },
  { name: "Millheim", zip: "16854" },
  { name: "Madisonburg", zip: "16852" },
  { name: "Aaronsburg", zip: "16820" },
  { name: "Bellefonte", zip: "16823" },
  { name: "State College", zip: "16801" },
  { name: "Spring Mills", zip: "16875" },
  { name: "Centre Hall", zip: "16828" },
];

export default function ServiceAreaSection() {
  const [zipInput, setZipInput] = useState("");
  const [status, setStatus] = useState<{ checked: boolean; isServiceable: boolean; message: string } | null>(null);

  const handleCheckZip = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanZip = zipInput.trim();
    if (!cleanZip) return;

    // Check if zip matches or matches prefix
    const isServiceable = serviceTowns.some(
      (t) => t.zip === cleanZip || cleanZip.startsWith(t.zip.substring(0, 3))
    );

    if (isServiceable) {
      setStatus({
        checked: true,
        isServiceable: true,
        message: `Yes! We serve zip code ${cleanZip}. Contact us to book your service today!`,
      });
    } else {
      setStatus({
        checked: true,
        isServiceable: false,
        message: `Zip code ${cleanZip} is outside our standard area. Call (814) 404-0895 to check availability.`,
      });
    }
  };

  return (
    <section className="py-20 bg-bg-light border-y border-secondary/10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text & Interactive Zip Checker */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="text-sm font-extrabold text-secondary uppercase tracking-widest">
              Our Service Area
            </span>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-primary tracking-tight">
              Proudly Serving Rebersburg & Surrounding PA Towns
            </h2>
            <p className="text-base text-text-muted leading-relaxed font-semibold">
              Myers Heating & Cooling LLC provides prompt residential and commercial HVAC services throughout Centre County and nearby regions. Check if we cover your area using our instant checker below:
            </p>

            {/* Zip Checker Form */}
            <form onSubmit={handleCheckZip} className="flex flex-col gap-4 max-w-md">
              <div className="flex gap-2">
                <div className="relative flex-grow">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted/65" />
                  <input
                    type="text"
                    placeholder="Enter your ZIP code (e.g. 16872)"
                    value={zipInput}
                    onChange={(e) => setZipInput(e.target.value)}
                    className="w-full bg-white border border-secondary/20 rounded-xl py-3.5 pl-11 pr-4 text-sm font-semibold placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-secondary hover:bg-primary text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-md shrink-0 cursor-pointer"
                >
                  Check Area
                </button>
              </div>

              {/* Status display */}
              {status && (
                <div
                  className={`p-4 rounded-xl border flex items-start gap-3 text-sm font-bold animate-fadeIn ${
                    status.isServiceable
                      ? "bg-secondary/10 border-secondary/25 text-primary"
                      : "bg-accent/10 border-accent/25 text-primary"
                  }`}
                >
                  {status.isServiceable ? (
                    <CheckCircle className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}
            </form>

            {/* Serviced Cities Grid Links */}
            <div className="flex flex-col gap-3">
              <span className="text-xs text-text-muted font-bold uppercase tracking-wider">
                Primary Communities Served:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {serviceTowns.map((town) => (
                  <Link
                    key={town.name}
                    href={`/service-areas/${town.name.toLowerCase().replace(" ", "-")}`}
                    className="flex items-center gap-1.5 p-2.5 bg-white border border-secondary/5 rounded-xl text-xs font-bold text-primary hover:border-secondary hover:text-secondary shadow-sm transition-all"
                  >
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    {town.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Google Maps Embed Card */}
          <div className="lg:col-span-6 relative">
            <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border-4 border-white/80 bg-secondary/5 relative">
              <iframe
                title="Myers Heating & Cooling LLC Service Map"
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
        </div>
      </div>
    </section>
  );
}
