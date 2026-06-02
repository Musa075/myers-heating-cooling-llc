"use client";

import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How often should my heating and cooling system be serviced?",
    answer: "We recommend servicing your HVAC system twice a year: once in the spring for your air conditioner and once in the fall for your furnace or heating system. This proactive tune-up ensures peak efficiency, keeps monthly utility bills low, and prevents unexpected breakdowns during extreme weather.",
  },
  {
    question: "How long does a typical central air conditioning unit last?",
    answer: "On average, central air conditioners last between 12 to 15 years in Pennsylvania. Heat pumps typically have a lifespan of 10 to 12 years. Regular professional maintenance and changing filters monthly are key factors in maximizing system life.",
  },
  {
    question: "What are the key signs that my furnace is failing?",
    answer: "The most common warning signs of furnace failure include strange noises (banging, squealing, rattling), yellow pilot light flames instead of blue, frequent cycling on and off, weak warm airflow, and unexpected jumps in your monthly heating bills. If your unit is over 15 years old, a replacement is often more cost-effective than continuous repair calls.",
  },
  {
    question: "Do you offer emergency HVAC repair services?",
    answer: "Yes, we provide 24/7 emergency heating and cooling repair services for critical system failures throughout Rebersburg and Centre County. If you lose heat during freezing winter nights or suffer AC failure during hot summer spells, call us directly at (814) 404-0895 for fast diagnostics and repair.",
  },
  {
    question: "Are your technicians licensed and insured?",
    answer: "Absolutely. Myers Heating & Cooling LLC is fully licensed and insured in the state of Pennsylvania. Our technicians undergo regular technical training to stay current on the latest energy-efficient HVAC equipment, safety standards, and manufacturer guidelines.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Structured Data Schema for Search Engines
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <section className="py-20 bg-bg-light border-b border-secondary/10 px-4">
      {/* Inject FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 flex flex-col gap-4">
          <span className="text-sm font-extrabold text-secondary uppercase tracking-widest">
            Frequently Asked Questions
          </span>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-primary tracking-tight">
            HVAC Expert Answers
          </h2>
          <p className="text-base text-text-muted font-medium max-w-xl mx-auto">
            Find answers to common questions about system life, servicing frequency, diagnostics, and repairs.
          </p>
        </div>

        {/* FAQ Accordions */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-secondary/10 rounded-2xl overflow-hidden card-shadow transition-shadow"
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
      </div>
    </section>
  );
}
