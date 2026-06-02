import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import LeadFormSection from "@/components/sections/LeadFormSection";
import { BadgePercent, DollarSign, CalendarRange, Clock, CheckCircle2, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "Financing Options | Myers Heating & Cooling LLC | Rebersburg PA",
  description: "Learn about flexible financing options and low monthly payment programs for system replacements at Myers Heating & Cooling LLC. Apply online today.",
  alternates: {
    canonical: "/financing",
  },
};

const steps = [
  {
    title: "1. Request a Free System Quote",
    desc: "Schedule a free consultation. We calculate exact loads and offer customized system replacement plans with various efficiency tiers.",
  },
  {
    title: "2. Choose Your Plan & Apply",
    desc: "Select a comfortable monthly payment plan and complete a simple, secure online credit application. It takes less than 10 minutes.",
  },
  {
    title: "3. Get a Quick Credit Decision",
    desc: "Receive credit approvals in minutes. We will coordinate details, finalize terms, and schedule your system installation.",
  },
  {
    title: "4. Enjoy Professional Comfort",
    desc: "Our licensed crew installs your energy-efficient system. Enjoy lower utility bills and cozy indoor temperatures year-round.",
  },
];

export default function FinancingPage() {
  return (
    <div className="w-full flex flex-col">
      <PageHero
        title="Flexible HVAC Financing"
        subtitle="Upgrade to a high-efficiency heating and cooling system today with low monthly payment options that fit your budget."
        bgImage="/images/financing_hero.png"
      />

      {/* Intro Grid */}
      <section className="py-20 bg-bg-main px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-sm font-extrabold text-secondary uppercase tracking-widest">
              Comfort Now, Pay Later
            </span>
            <h2 className="font-heading font-extrabold text-3xl text-primary tracking-tight">
              Why Invest in high-efficiency HVAC Upgrades?
            </h2>
            <div className="flex flex-col gap-4 text-base text-text-muted leading-relaxed font-semibold">
              <p>
                Heating and air conditioning replacements are among the most significant home investments. Many homeowners delay upgrades because of upfront capital costs, struggling with old systems that break down frequently and run up monthly electricity bills.
              </p>
              <p>
                We offer flexible financing options through leading industry financial partners. By choosing low monthly payments, you can upgrade to a quiet, premium, and highly efficient heat pump or furnace immediately.
              </p>
              <p>
                A high-efficiency ENERGY STAR® system can lower your heating and cooling consumption by up to 20-30%. The monthly energy savings alone can help cover the cost of your financing payment, making upgrades budget-neutral.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-bg-light border border-secondary/15 rounded-3xl p-8 card-shadow flex flex-col gap-6">
            <h3 className="font-heading font-extrabold text-xl text-primary border-b border-secondary/15 pb-3">
              Program Highlights
            </h3>
            <ul className="flex flex-col gap-4 text-sm font-semibold text-text-main">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-secondary" />
                <span>Zero down payment options available</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-secondary" />
                <span>Competitive fixed interest rates</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-secondary" />
                <span>Custom terms ranging from 12 to 120 months</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-secondary" />
                <span>No early pre-payment penalty charges</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-bg-light border-y border-secondary/10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 flex flex-col gap-4 max-w-2xl mx-auto">
            <span className="text-sm font-extrabold text-secondary uppercase tracking-widest">
              Application Steps
            </span>
            <h2 className="font-heading font-extrabold text-3xl text-primary tracking-tight">
              How Our Financing Process Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((st, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-secondary/10 card-shadow flex flex-col gap-3"
              >
                <h3 className="font-heading font-extrabold text-base text-primary">
                  {st.title}
                </h3>
                <p className="text-xs text-text-muted leading-relaxed font-semibold">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Form wrapper */}
      <LeadFormSection />
    </div>
  );
}
