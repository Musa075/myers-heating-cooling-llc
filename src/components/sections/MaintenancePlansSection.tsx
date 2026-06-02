import Link from "next/link";
import { Check, ShieldCheck, Heart, ShieldAlert, Award } from "lucide-react";

const planBenefits = [
  {
    title: "Priority Scheduling",
    desc: "Jump to the front of the line! Active members get priority appointment slots even during peak summer and winter seasons.",
  },
  {
    title: "Reduced System Repairs",
    desc: "Catch minor issues before they become major disasters. Maintenance members experience up to 80% fewer system failures.",
  },
  {
    title: "Lower Heating & Cooling Bills",
    desc: "Clean, fine-tuned systems run more efficiently, reducing monthly energy consumption and extending system longevity.",
  },
  {
    title: "Longer Equipment Lifespan",
    desc: "Protect your investment. Regular professional cleanings add years to the operational life of your heating and air units.",
  },
];

export default function MaintenancePlansSection() {
  return (
    <section className="py-20 bg-bg-main px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-sm font-extrabold text-secondary uppercase tracking-widest">
              Comfort Membership Program
            </span>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-primary tracking-tight">
              Myers Pro Comfort Maintenance Agreements
            </h2>
            <p className="text-base text-text-muted leading-relaxed font-semibold">
              Avoid costly emergency calls with a proactive service membership. Our skilled technicians will inspect, clean, and optimize your heating and air systems twice a year to guarantee reliable comfort.
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
              {planBenefits.map((benefit, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="p-1 bg-secondary/15 rounded-full text-primary shrink-0 h-fit mt-0.5">
                    <Check className="h-4.5 w-4.5 text-primary stroke-[3px]" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-heading font-bold text-base text-primary leading-tight">
                      {benefit.title}
                    </h3>
                    <p className="text-xs text-text-muted leading-relaxed font-semibold">
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Enrollment Preview Card */}
          <div className="lg:col-span-5">
            <div className="bg-bg-light border-2 border-secondary/20 rounded-3xl p-8 card-shadow flex flex-col gap-6 relative overflow-hidden">
              {/* Highlight ribbon */}
              <div className="absolute top-0 right-0 bg-accent text-white text-[10px] font-extrabold px-4 py-1.5 rounded-bl-xl uppercase tracking-wider">
                Highly Recommended
              </div>

              <div className="flex flex-col">
                <span className="text-xs text-text-muted font-bold uppercase tracking-wider">Plan Highlights</span>
                <h3 className="font-heading font-extrabold text-2xl text-primary mt-1">
                  Pro Active Tune-Up Checklist
                </h3>
              </div>

              <ul className="flex flex-col gap-3.5 text-sm font-semibold text-text-main">
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-secondary shrink-0" />
                  <span>24-Point AC Spring Inspection</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-secondary shrink-0" />
                  <span>24-Point Furnace Fall Inspection</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-secondary shrink-0" />
                  <span>15% Discount on Any Necessary Repairs</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-secondary shrink-0" />
                  <span>No Overtime Charges for Emergency Diagnostics</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-secondary shrink-0" />
                  <span>Transferable to New Home Owners</span>
                </li>
              </ul>

              <div className="border-t border-secondary/15 pt-6 flex flex-col gap-3">
                <a
                  href="/services/maintenance"
                  className="bg-primary hover:bg-primary-light text-white text-center py-3.5 rounded-xl font-bold text-sm shadow-md transition-colors"
                >
                  View Membership Details
                </a>
                <a
                  href="/contact?plan=comfort"
                  className="bg-white hover:bg-secondary/10 text-primary text-center py-3.5 rounded-xl border border-secondary/25 font-bold text-sm transition-colors"
                >
                  Enroll in Program Today
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
