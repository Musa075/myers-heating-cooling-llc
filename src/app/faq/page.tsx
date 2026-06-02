"use client";

import { useState } from "react";
import PageHero from "@/components/sections/PageHero";
import LeadFormSection from "@/components/sections/LeadFormSection";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const expandedFaqs = [
  {
    question: "How often should my heating and cooling system be serviced?",
    answer: "We recommend professional maintenance twice a year: once in the spring for your central AC or heat pump, and once in the fall for your furnace or heating unit. This proactive servicing prevents unexpected shutdowns and extends equipment lifespan.",
  },
  {
    question: "How long does a typical central air conditioner unit last?",
    answer: "In Pennsylvania, central air conditioning units generally last 12 to 15 years, while heat pumps typically last 10 to 12 years. Regular annual maintenance, filter changes, and proper equipment sizing are key to maximizing their lifespan.",
  },
  {
    question: "What are the key signs that my furnace is failing?",
    answer: "Key signs include loud thumping or grinding noises, blowing cold air, rapid starting and stopping (short-cycling), gas odors, carbon monoxide alerts, and sudden spikes in fuel bills. If your furnace is over 15 years old, replacement is often the safest and most efficient path.",
  },
  {
    question: "Do you offer emergency HVAC repair services?",
    answer: "Yes. We offer 24/7 emergency dispatch services for critical heating and cooling failures throughout Rebersburg and nearby Centre County communities. If your system fails during freezing winter nights or extreme summer heatwaves, call us directly at (814) 404-0895.",
  },
  {
    question: "What is a heat pump, and how does it work?",
    answer: "A heat pump is an all-in-one heating and cooling system. In summer, it extracts heat from inside your home and pumps it outside. In winter, it reverses the process, extracting heat from the outdoor air and pumping it inside. They are highly efficient alternatives to gas furnaces.",
  },
  {
    question: "How often should I change my HVAC air filters?",
    answer: "For standard 1-inch thick pleated filters, we recommend replacing them every 30 to 90 days. If you have pets, allergies, or an active family, monthly replacement is best. Large 4-to-5-inch media filters can last 6 to 12 months.",
  },
  {
    question: "What is carbon monoxide, and why is furnace testing important?",
    answer: "Carbon monoxide (CO) is a toxic, odorless, and colorless gas produced by incomplete combustion in fossil-fuel systems. A cracked furnace heat exchanger can leak CO into your indoor air. We perform combustion gas testing on every furnace service to ensure safety.",
  },
  {
    question: "Can upgrading to a high-efficiency system save me money?",
    answer: "Yes! Modern ENERGY STAR® cooling and heating systems use up to 30% less energy than older 10-SEER units. The savings on your monthly utility bills can quickly offset the monthly cost of financing an upgrade.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": expandedFaqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <div className="w-full flex flex-col">
      {/* Inject FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <PageHero
        title="Expanded FAQ Center"
        subtitle="Find professional answers to common questions about repairs, maintenance, replacements, and indoor air quality."
        bgImage="/images/faq_hero.png"
      />

      {/* Accordion List */}
      <section className="py-20 bg-bg-main px-4">
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          {expandedFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-bg-light border border-secondary/10 rounded-2xl overflow-hidden card-shadow"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full text-left p-6 flex justify-between items-center gap-4 hover:text-secondary transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="h-5.5 w-5.5 text-accent shrink-0" />
                    <span className="font-heading font-extrabold text-base md:text-lg text-primary">
                      {faq.question}
                    </span>
                  </div>
                  <div className="p-1 bg-secondary/10 text-primary rounded-lg shrink-0">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-secondary/5 text-sm font-semibold text-text-muted leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Form Section */}
      <LeadFormSection />
    </div>
  );
}
