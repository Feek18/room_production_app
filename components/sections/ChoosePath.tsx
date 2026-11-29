"use client";

import { ArrowUpRight } from "lucide-react";
import { container, section, h2, btnPrimary, waLink } from "@/components/common/ui";
import Reveal from "@/components/common/Reveal";
import { useLanguage } from "@/context/LanguageContext";

export default function ChoosePath() {
  const { t } = useLanguage();

  const paths = [
    {
      num: "01",
      label: t("paths.1.label"),
      tagline: t("paths.1.tagline"),
      desc: t("paths.1.desc"),
      cta: t("paths.1.cta"),
      waText: t("paths.1.wa"),
    },
    {
      num: "02",
      label: t("paths.2.label"),
      tagline: t("paths.2.tagline"),
      desc: t("paths.2.desc"),
      cta: t("paths.2.cta"),
      waText: t("paths.2.wa"),
    },
    {
      num: "03",
      label: t("paths.3.label"),
      tagline: t("paths.3.tagline"),
      desc: t("paths.3.desc"),
      cta: t("paths.3.cta"),
      waText: t("paths.3.wa"),
    },
  ];

  return (
    <section id="paths" className={`${section} bg-[#FAF9F5] border-b border-[#E5E7EB]`}>
      <div className={container}>
        
        {/* Section Header */}
        <Reveal>
          <div className="max-w-xl mb-12 md:mb-16 text-left">
            <h2 className={h2}>{t("paths.heading")}</h2>
          </div>
        </Reveal>

        {/* 3 Equal-Height Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {paths.map((path, idx) => (
            <Reveal key={path.num} delay={idx * 0.06} className="h-full">
              <div className="bg-white border border-[#E5E7EB] rounded-lg p-6 md:p-8 flex flex-col justify-between h-full text-left hover:border-[#111C2B] transition-colors duration-200">
                <div>
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-neutral-100">
                    <span className="font-mono text-sm font-bold text-neutral-500">
                      {path.num}
                    </span>
                    <span className="font-sans text-xs font-bold tracking-wider text-[#007A9E]">
                      {path.label}
                    </span>
                  </div>

                  {path.tagline && (
                    <h3 className="font-display font-bold text-2xl text-[#111C2B] tracking-tight mb-3">
                      {path.tagline}
                    </h3>
                  )}

                  <p className="font-sans text-neutral-700 text-base leading-[1.6] mb-6">
                    {path.desc}
                  </p>
                </div>

                <div className="pt-5 border-t border-neutral-100 mt-auto">
                  <a
                    href={waLink(path.waText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btnPrimary} w-full justify-between px-5`}
                  >
                    <span>{path.cta}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
