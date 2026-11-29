"use client";

import { container, section, h2 } from "@/components/common/ui";
import Reveal from "@/components/common/Reveal";
import { useLanguage } from "@/context/LanguageContext";

export default function ProcessTimeline() {
  const { t } = useLanguage();

  const phases = [
    { num: "1", title: t("process.1.title"), desc: t("process.1.desc") },
    { num: "2", title: t("process.2.title"), desc: t("process.2.desc") },
    { num: "3", title: t("process.3.title"), desc: t("process.3.desc") },
    { num: "4", title: t("process.4.title"), desc: t("process.4.desc") },
    { num: "5", title: t("process.5.title"), desc: t("process.5.desc") },
  ];

  return (
    <section id="process" className={`${section} bg-white border-b border-[#E5E7EB]`}>
      <div className={container}>
        
        {/* Section Header */}
        <Reveal>
          <div className="max-w-xl mb-12 md:mb-16 text-left">
            <h2 className={h2}>{t("process.heading")}</h2>
          </div>
        </Reveal>

        {/* Desktop: Horizontal 5-step timeline */}
        <div className="hidden lg:grid grid-cols-5 gap-6 relative">
          <div className="absolute top-6 left-6 right-6 h-[2px] bg-[#E5E7EB] z-0" aria-hidden="true" />

          {phases.map((phase, idx) => (
            <Reveal key={phase.num} delay={idx * 0.05} className="relative z-10 flex flex-col text-left">
              <div className="w-12 h-12 rounded-lg bg-[#111C2B] text-white flex items-center justify-center font-mono font-bold text-base mb-5">
                {phase.num}
              </div>

              <span className="font-sans text-xs font-bold text-[#007A9E] tracking-wide mb-1">
                {t("process.step")} {phase.num}
              </span>

              <h3 className="font-display font-bold text-lg text-[#111C2B] mb-2 leading-snug">
                {phase.title}
              </h3>

              <p className="font-sans text-neutral-600 text-base leading-[1.6]">
                {phase.desc}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Mobile & Tablet: Vertical timeline */}
        <div className="lg:hidden flex flex-col gap-8 relative pl-8 border-l-2 border-[#E5E7EB] ml-3 text-left">
          {phases.map((phase, idx) => (
            <Reveal key={phase.num} delay={idx * 0.05} className="relative">
              <div
                className="absolute -left-[43px] top-0.5 w-5 h-5 rounded-lg bg-[#111C2B] text-white text-[10px] font-mono font-bold flex items-center justify-center"
                aria-hidden="true"
              >
                {phase.num}
              </div>

              <span className="font-sans text-xs font-bold text-[#007A9E] tracking-wide block mb-0.5">
                {t("process.step")} {phase.num}
              </span>

              <h3 className="font-display font-bold text-lg text-[#111C2B] mb-1">
                {phase.title}
              </h3>

              <p className="font-sans text-neutral-600 text-base leading-[1.6] max-w-lg">
                {phase.desc}
              </p>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
