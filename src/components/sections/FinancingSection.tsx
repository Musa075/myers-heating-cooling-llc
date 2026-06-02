import Link from "next/link";
import { BadgePercent, ShieldCheck, CheckCircle2, Clock } from "lucide-react";

export default function FinancingSection() {
  return (
    <section className="py-20 bg-bg-main px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-bg-light border border-secondary/15 rounded-3xl p-8 md:p-12 lg:p-16 shadow-lg relative overflow-hidden">
          {/* Background graphics */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative">
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <span className="text-xs font-extrabold text-accent uppercase tracking-widest bg-accent/10 px-3 py-1.5 rounded-full w-fit">
                Flexible Financing Options
              </span>
              <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-primary tracking-tight">
                Upgrade Today, Pay Over Time With Flexible Terms
              </h2>
              <p className="text-base text-text-muted leading-relaxed font-semibold">
                Don't sacrifice indoor comfort due to upfront costs. We partner with leading financial providers to offer customizable monthly payment plans for system replacements and major HVAC installations.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2 text-sm font-bold text-primary">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-secondary" />
                  <span>Simple Online Application</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-secondary" />
                  <span>Quick Credit Approval Decisions</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-secondary" />
                  <span>Low Monthly Payment Programs</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-secondary" />
                  <span>No Upfront Down Payments Required</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mt-4">
                <Link
                  href="/financing"
                  className="bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-xl font-bold text-sm shadow-md transition-colors"
                >
                  View Financing Programs
                </Link>
                <Link
                  href="/contact?interest=financing"
                  className="bg-white hover:bg-secondary/10 text-primary px-8 py-4 rounded-xl border border-secondary/25 font-bold text-sm transition-colors"
                >
                  Request Program Details
                </Link>
              </div>
            </div>

            {/* Right Graphics/Highlight Column */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="bg-white p-8 rounded-2xl border border-secondary/10 shadow-md flex flex-col gap-5 max-w-sm w-full">
                <div className="p-4 bg-accent/15 text-accent rounded-xl w-fit">
                  <BadgePercent className="h-8 w-8 text-accent" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-heading font-extrabold text-xl text-primary">
                    Energy Upgrade Program
                  </h3>
                  <p className="text-xs text-text-muted font-bold leading-relaxed">
                    High-efficiency heat pumps and furnaces can lower your heating bills by up to 30%. Invest in a qualified ENERGY STAR® system today and let the energy savings offset your monthly payment.
                  </p>
                </div>
                <div className="bg-bg-light border border-secondary/5 p-4 rounded-xl flex items-center gap-3">
                  <Clock className="h-5 w-5 text-secondary" />
                  <span className="text-xs font-bold text-primary">Programs starting as low as $89/month for qualifying equipment.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
