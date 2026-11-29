"use client";

import { container, section, h2 } from "@/components/common/ui";
import Reveal from "@/components/common/Reveal";
import { useLanguage } from "@/context/LanguageContext";

export default function WhyUs() {
  const { t } = useLanguage();

  const reasons = [
    { num: "01", title: t("why.1.title"), desc: t("why.1.desc") },
    { num: "02", title: t("why.2.title"), desc: t("why.2.desc") },
    { num: "03", title: t("why.3.title"), desc: t("why.3.desc") },
    { num: "04", title: t("why.4.title"), desc: t("why.4.desc") },
    { num: "05", title: t("why.5.title"), desc: t("why.5.desc") },
    { num: "06", title: t("why.6.title"), desc: t("why.6.desc") },
    { num: "07", title: t("why.7.title"), desc: t("why.7.desc") },
  ];

  return (
    <section id="why-us" className={`${section} bg-white border-b border-[#E5E7EB]`}>
      <div className={container}>
        
        {/* Section Header */}
        <Reveal>
          <div className="max-w-xl mb-12 md:mb-16 text-left">
            <h2 className={h2}>{t("why.heading")}</h2>
          </div>
        </Reveal>

        {/* 7 Numbered Points in a 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-left">
          {reasons.map((item, idx) => (
            <Reveal
              key={item.num}
              delay={idx * 0.04}
              className={idx === 6 ? "md:col-span-2" : ""}
            >
              <div className="p-6 md:p-8 bg-[#FAF9F5] border border-[#E5E7EB] rounded-lg flex flex-col sm:flex-row items-start gap-5 h-full hover:border-[#111C2B] transition-colors duration-200">
                <div className="font-mono text-2xl font-bold text-[#007A9E] tracking-tight shrink-0">
                  {item.num}
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl text-[#111C2B] tracking-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans text-neutral-700 text-base leading-[1.6]">
                    {item.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
