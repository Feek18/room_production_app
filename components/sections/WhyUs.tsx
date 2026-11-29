"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { container, section, h2, isPlaceholder } from "@/components/common/ui";
import Reveal from "@/components/common/Reveal";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";

export default function WhyUs() {
  const { t } = useLanguage();
  const [showWarrantyModal, setShowWarrantyModal] = useState(false);

  useEffect(() => {
    if (!showWarrantyModal) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowWarrantyModal(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showWarrantyModal]);

  const hasWarrantyDetails = !isPlaceholder(siteConfig.DETAIL_GARANSI);

  const reasons = [
    { num: "01", title: t("why.1.title"), desc: t("why.1.desc") },
    { num: "02", title: t("why.2.title"), desc: t("why.2.desc") },
    { num: "03", title: t("why.3.title"), desc: t("why.3.desc") },
    { num: "04", title: t("why.4.title"), desc: t("why.4.desc") },
    { num: "05", title: t("why.5.title"), desc: t("why.5.desc"), hasWarrantyTerms: hasWarrantyDetails },
    { num: "06", title: t("why.6.title"), desc: t("why.6.desc") },
    { num: "07", title: t("why.7.title"), desc: t("why.7.desc") },
  ];

  return (
    <section id="kenapa-kami" className={`${section} bg-white border-b border-[#E5E7EB]`}>
      <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start`}>
        
        {/* Left Sticky Column: Heading + Studio Photo (4 cols) */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 text-left">
          <Reveal>
            <h2 className={`${h2} mb-8`}>{t("why.heading")}</h2>
            <div className="hidden lg:block relative w-full aspect-[4/5] bg-neutral-900 rounded-md overflow-hidden border border-[#E5E7EB]">
              <Image
                src="/images/SAVE_20260628_165952.jpg"
                alt={t("port.2.title")}
                fill
                loading="lazy"
                className="object-cover"
                sizes="380px"
              />
            </div>
          </Reveal>
        </div>

        {/* Right Column: Clean Hairline-Divided 01-07 List (8 cols) */}
        <div className="lg:col-span-8">
          <Reveal>
            <ol className="border-y border-[#E5E7EB] divide-y divide-[#E5E7EB] text-left">
              {reasons.map((item) => (
                <li
                  key={item.num}
                  className="py-6 md:py-7 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-2 font-mono text-sm font-bold text-[#007A9E]">
                    {item.num}
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display font-bold text-lg md:text-xl text-[#111C2B] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="font-sans text-neutral-700 text-base leading-[1.6]">
                      {item.desc}
                    </p>
                    {item.hasWarrantyTerms && (
                      <button
                        type="button"
                        onClick={() => setShowWarrantyModal(true)}
                        className="mt-2 font-sans text-xs font-semibold text-[#007A9E] underline underline-offset-4 hover:text-[#111C2B] transition-colors cursor-pointer"
                      >
                        {t("why.5.termsLink")}
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

      </div>

      {/* Warranty Terms Modal */}
      {showWarrantyModal && (
        <div
          className="fixed inset-0 z-50 bg-[#111C2B]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowWarrantyModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="warranty-modal-title"
        >
          <div
            className="bg-white border border-[#E5E7EB] rounded-md w-full max-w-md p-6 md:p-8 text-left relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowWarrantyModal(false)}
              className="absolute top-3 right-3 w-10 h-10 rounded-md border border-[#E5E7EB] text-[#111C2B] hover:bg-[#111C2B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label={t("why.5.modalClose")}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <h3
              id="warranty-modal-title"
              className="font-display font-bold text-xl text-[#111C2B] pr-10 mb-4"
            >
              {t("why.5.modalTitle")}
            </h3>
            <p className="font-sans text-neutral-700 text-base leading-[1.6]">
              {siteConfig.DETAIL_GARANSI}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
