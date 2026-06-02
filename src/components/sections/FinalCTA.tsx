import Link from "next/link";
import { Phone, CalendarCheck, Award, AlertTriangle } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="bg-primary text-white py-16 md:py-20 px-4 relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-6 relative">
        {/* Urgent Alert Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent text-white text-xs font-extrabold rounded-full tracking-wider uppercase">
          <AlertTriangle className="h-4 w-4 animate-bounce" />
          <span>Emergency HVAC Need?</span>
        </div>

        <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-white tracking-tight max-w-3xl leading-tight">
          Need Heating or Cooling Service Today?
        </h2>

        <p className="text-base md:text-lg text-bg-light/80 font-medium max-w-2xl leading-relaxed">
          Don't wait in discomfort. Call the local professionals at Myers Heating & Cooling LLC for fast, reliable diagnostics, repairs, or seasonal inspections. We are ready to help.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-md pt-2">
          <a
            href="tel:8144040895"
            className="flex-1 flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white py-4 px-6 rounded-xl font-extrabold text-base shadow-xl shadow-accent/25 hover:scale-102 transition-all group"
          >
            <Phone className="h-5 w-5 text-white group-hover:rotate-12 transition-transform duration-300" />
            (814) 404-0895
          </a>
          <Link
            href="/contact"
            className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-bg-light text-primary py-4 px-6 rounded-xl font-extrabold text-base shadow-xl hover:scale-102 transition-all"
          >
            <CalendarCheck className="h-5 w-5 text-secondary" />
            Schedule Service
          </Link>
        </div>

        {/* Small trust signal */}
        <div className="flex items-center gap-2 text-xs font-bold text-bg-light/60 mt-4">
          <Award className="h-4 w-4 text-accent" />
          <span>PA Home Improvement Contractor (HIC) Licensed Experts</span>
        </div>
      </div>
    </section>
  );
}
