"use client";

import { useState } from "react";
import { Plus, Minus, MessageCircle } from "lucide-react";
import { container, section, h2, btnPrimary, waLink } from "@/components/common/ui";
import Reveal from "@/components/common/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { getFaqs } from "@/data/faqData";

export default function Faq() {
  const { t } = useLanguage();
  const faqs = getFaqs(t);

  return (
    <section id="faq" className={`${section} bg-[#FAF9F5] border-b border-[#E5E7EB]`}>
      <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start text-left`}>
        
        {/* Left Column: Heading & Direct WhatsApp Action (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <Reveal>
            <h2 className={`${h2} mb-4`}>{t("faq.title")}</h2>
            <p className="font-sans text-neutral-600 text-base md:text-lg leading-[1.6] mb-8">
              {t("faq.desc")}
            </p>

            <div className="pt-6 border-t border-[#E5E7EB]">
              <h3 className="font-display font-bold text-lg text-[#111C2B] mb-1.5">
                {t("faq.help.title")}
              </h3>
              <p className="font-sans text-sm text-neutral-600 leading-[1.6] mb-5 max-w-sm">
                {t("faq.help.desc")}
              </p>
              <a
                href={waLink(t("faq.help.wa"))}
                target="_blank"
                rel="noopener noreferrer"
                className={btnPrimary}
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t("faq.help.btn")}</span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Hairline Accordion (7 cols) */}
        <div className="lg:col-span-7">
          <Reveal>
            <div className="border-y border-[#E5E7EB] divide-y divide-[#E5E7EB]">
              {faqs.map((faq, index) => (
                <FaqItem key={index} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 min-h-14 flex items-center justify-between text-left cursor-pointer gap-4 group"
        aria-expanded={isOpen}
      >
        <span className="font-display font-bold text-lg text-[#111C2B] group-hover:text-[#007A9E] transition-colors">
          {question}
        </span>
        <span className="text-neutral-500 group-hover:text-[#111C2B] shrink-0 transition-colors" aria-hidden="true">
          {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </span>
      </button>

      {/* Answer always stays in DOM; CSS grid transition controls visibility */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="overflow-hidden">
          <div className="pb-6 pr-8">
            <p className="font-sans text-neutral-600 text-base leading-[1.65]">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
