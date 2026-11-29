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
      <div className={container}>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start text-left">
          
          {/* Left Column: Title & Consultation Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <h2 className={`${h2} mb-4`}>{t("faq.title")}</h2>
              <p className="font-sans text-neutral-700 text-base md:text-lg leading-[1.6] mb-8">
                {t("faq.desc")}
              </p>

              <div className="bg-white border border-[#E5E7EB] rounded-lg p-6 md:p-8 flex flex-col items-start gap-4">
                <div>
                  <h3 className="font-display font-bold text-xl text-[#111C2B] mb-2">
                    {t("faq.help.title")}
                  </h3>
                  <p className="font-sans text-base text-neutral-700 leading-[1.6]">
                    {t("faq.help.desc")}
                  </p>
                </div>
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

          {/* Right Column: Accordion */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <FaqItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`border rounded-lg transition-colors duration-200 ${
        isOpen
          ? "bg-white border-[#111C2B]"
          : "bg-white border-[#E5E7EB] hover:border-neutral-400"
      }`}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 min-h-14 flex items-center justify-between text-left cursor-pointer rounded-lg"
        aria-expanded={isOpen}
      >
        <span className="font-display font-bold text-lg text-[#111C2B] pr-4">
          {question}
        </span>
        <span
          className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors duration-200 shrink-0 ${
            isOpen
              ? "border-[#111C2B] bg-[#111C2B] text-white"
              : "border-neutral-300 text-[#111C2B] bg-[#FAF9F5]"
          }`}
          aria-hidden="true"
        >
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </span>
      </button>

      {isOpen && (
        <div className="px-6 pb-6 pt-0 border-t border-neutral-100">
          <p className="font-sans text-neutral-700 text-base leading-[1.6] pt-4">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}
