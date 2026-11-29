"use client";

import { ArrowUpRight } from "lucide-react";
import { container, section, h2, textLink, waLink } from "@/components/common/ui";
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
    <section id="pilih-jalur" className={`${section} bg-[#FAF9F5] border-b border-[#E5E7EB]`}>
      <div className={container}>
        
        <Reveal>
          <div className="max-w-xl mb-12 md:mb-16 text-left">
            <h2 className={h2}>{t("paths.heading")}</h2>
          </div>
        </Reveal>

        {/* Unified 3-column hairline-divided grid */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 bg-white border border-[#E5E7EB] rounded-md divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
            {paths.map((path) => (
              <div
                key={path.num}
                className="p-8 lg:p-10 flex flex-col justify-between h-full text-left"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-[#E5E7EB]">
                    <span className="font-mono text-xs font-bold text-neutral-400">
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

                  <p className="font-sans text-neutral-700 text-base leading-[1.65] mb-8">
                    {path.desc}
                  </p>
                </div>

                <div className="pt-4 mt-auto">
                  <a
                    href={waLink(path.waText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={textLink}
                  >
                    <span>{path.cta}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  );
}
