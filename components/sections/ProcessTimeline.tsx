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
    <section id="alur-produksi" className={`${section} bg-[#FAF9F5] border-b border-[#E5E7EB]`}>
      <div className={container}>
        
        <Reveal>
          <div className="max-w-xl mb-12 md:mb-16 text-left">
            <h2 className={h2}>{t("process.heading")}</h2>
          </div>
        </Reveal>

        {/* Desktop: 5-column horizontal architectural timeline */}
        <div className="hidden lg:grid grid-cols-5 gap-8">
          {phases.map((phase, idx) => (
            <Reveal key={phase.num} delay={idx * 0.05} className="flex flex-col text-left border-t-2 border-[#111C2B] pt-5">
              <span className="font-mono text-xs font-bold text-[#007A9E] tracking-wider mb-2">
                {t("process.step")} {phase.num}
              </span>

              <h3 className="font-display font-bold text-lg text-[#111C2B] mb-2 leading-snug">
                {phase.title}
              </h3>

              <p className="font-sans text-neutral-600 text-[15px] leading-[1.6]">
                {phase.desc}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Mobile & Tablet: clean vertical stepped list */}
        <div className="lg:hidden flex flex-col divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] text-left">
          {phases.map((phase, idx) => (
            <Reveal key={phase.num} delay={idx * 0.04} className="py-5">
              <div className="flex items-baseline gap-3 mb-1.5">
                <span className="font-mono text-xs font-bold text-[#007A9E] tracking-wider shrink-0">
                  {t("process.step")} {phase.num}
                </span>
                <h3 className="font-display font-bold text-lg text-[#111C2B]">
                  {phase.title}
                </h3>
              </div>

              <p className="font-sans text-neutral-600 text-base leading-[1.6]">
                {phase.desc}
              </p>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
