import Link from "next/link";
import { CheckCircle2, ShieldCheck, Phone, Clock, FileText, ArrowRight, ShieldAlert } from "lucide-react";
import LeadFormSection from "./LeadFormSection";

interface ServicePageProps {
  title: string;
  subtitle: string;
  heroFeatures: string[];
  overviewTitle: string;
  overviewText: string[];
  processTitle: string;
  processSteps: { title: string; desc: string }[];
  checklistTitle: string;
  checklistItems: string[];
  faqTitle?: string;
  faqs?: { question: string; answer: string }[];
  seoKeyword?: string;
}

export default function ServicePageTemplate({
  title,
  subtitle,
  heroFeatures,
  overviewTitle,
  overviewText,
  processTitle,
  processSteps,
  checklistTitle,
  checklistItems,
  faqTitle = "Service Frequently Asked Questions",
  faqs = [],
  seoKeyword,
}: ServicePageProps) {
  return (
    <div className="w-full flex flex-col">
      {/* Service Page Hero */}
      <section className="relative bg-primary text-white pt-16 pb-20 px-4 overflow-hidden border-b border-secondary/15">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-light" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-5 relative">
          <span className="text-xs font-extrabold text-accent uppercase tracking-widest bg-accent/20 px-3 py-1 rounded-full border border-accent/20">
            Professional HVAC Solutions
          </span>
          
          <h1 className="font-heading font-extrabold text-3xl md:text-5xl text-white tracking-tight leading-tight max-w-4xl">
            {title}
          </h1>
          
          <p className="text-base md:text-lg text-bg-light/80 max-w-2xl font-medium leading-relaxed">
            {subtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-2">
            {heroFeatures.map((feat, idx) => (
              <span
                key={idx}
                className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold text-bg-light"
              >
                <CheckCircle2 className="h-4 w-4 text-accent" />
                {feat}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-sm pt-4">
            <a
              href="tel:8144040895"
              className="flex-1 flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white py-3.5 rounded-xl font-bold text-sm shadow-md transition-colors"
            >
              <Phone className="h-4.5 w-4.5" />
              Call (814) 404-0895
            </a>
            <Link
              href="#estimate-form"
              className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-bg-light text-primary py-3.5 rounded-xl font-bold text-sm transition-colors"
            >
              <FileText className="h-4.5 w-4.5 text-secondary" />
              Get Estimate
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content & Checklist Split */}
      <section className="py-20 bg-bg-main px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Copy */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-primary tracking-tight">
                {overviewTitle}
              </h2>
              {overviewText.map((paragraph, idx) => (
                <p key={idx} className="text-base text-text-muted leading-relaxed font-semibold">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Process Steps */}
            <div className="flex flex-col gap-6 pt-4">
              <h3 className="font-heading font-extrabold text-xl md:text-2xl text-primary tracking-tight">
                {processTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {processSteps.map((step, idx) => (
                  <div key={idx} className="bg-bg-light p-6 rounded-2xl border border-secondary/15 shadow-sm flex flex-col gap-2">
                    <span className="text-xs font-extrabold text-secondary tracking-widest uppercase">
                      Step 0{idx + 1}
                    </span>
                    <h4 className="font-heading font-bold text-lg text-primary">
                      {step.title}
                    </h4>
                    <p className="text-xs text-text-muted leading-relaxed font-semibold">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Checklist Box */}
          <div className="lg:col-span-4">
            <div className="bg-bg-light border-2 border-secondary/15 rounded-3xl p-8 card-shadow flex flex-col gap-6 sticky top-28">
              <div className="flex items-center gap-2.5 pb-4 border-b border-secondary/15">
                <ShieldCheck className="h-7 w-7 text-secondary" />
                <h3 className="font-heading font-extrabold text-lg text-primary leading-tight">
                  {checklistTitle}
                </h3>
              </div>

              <ul className="flex flex-col gap-3.5 text-sm font-semibold text-text-main">
                {checklistItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="p-4 bg-primary text-white rounded-2xl text-xs leading-relaxed font-semibold flex items-start gap-3 mt-4 border border-secondary/20">
                <Clock className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-sm mb-1 text-white">Emergency Dispatch</span>
                  Stuck without heat or cooling? We prioritize emergency requests. Call us for rapid solutions.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service specific FAQs */}
      {faqs.length > 0 && (
        <section className="py-20 bg-bg-light border-y border-secondary/10 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-primary tracking-tight text-center mb-12">
              {faqTitle}
            </h2>
            <div className="flex flex-col gap-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white border border-secondary/10 p-6 rounded-2xl card-shadow">
                  <h3 className="font-heading font-extrabold text-base md:text-lg text-primary mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-xs md:text-sm text-text-muted leading-relaxed font-semibold">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lead Form Section */}
      <LeadFormSection />
    </div>
  );
}
