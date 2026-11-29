"use client";

import Image from "next/image";
import { container, section } from "@/components/common/ui";
import Reveal from "@/components/common/Reveal";
import { useLanguage } from "@/context/LanguageContext";

export default function VisionPositioning() {
  const { t } = useLanguage();

  return (
    <section id="vision" className={`${section} bg-[#101824] text-[#FAF9F5] border-b border-[#243042]`}>
      <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center`}>
        
        {/* Left Column: Section Title, Heading, Copy & Tagline (7 cols) */}
        <div className="lg:col-span-7 text-left">
          <Reveal>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-[#0097C2]" aria-hidden="true" />
              <span className="text-sm font-sans tracking-wide text-[#38BDF8] font-bold">
                {t("vision.sectionTitle")}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.04}>
            <h2 className="font-display font-bold text-[32px] md:text-[40px] leading-[1.15] tracking-tight text-white mb-6">
              {t("vision.heading")}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="space-y-4 font-sans text-neutral-300 text-base md:text-lg leading-[1.6]">
              <p>{t("vision.p1")}</p>
              <p>{t("vision.p2")}</p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-8 p-6 bg-[#182232] border-l-4 border-[#0097C2] rounded-r-lg">
              <p className="font-display font-bold text-xl md:text-2xl text-white tracking-tight">
                {t("vision.tagline")}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Finishing Detail Photo (5 cols) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <Reveal delay={0.1} className="w-full max-w-[440px]">
            <div className="relative w-full aspect-[4/3] bg-neutral-800 rounded-lg overflow-hidden border border-[#243042]">
              <Image
                src="/images/SAVE_20260628_170030.jpg"
                alt={t("vision.imgAlt")}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 440px"
              />
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
