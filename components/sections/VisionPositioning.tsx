"use client";

import Image from "next/image";
import { container } from "@/components/common/ui";
import Reveal from "@/components/common/Reveal";
import { useLanguage } from "@/context/LanguageContext";

export default function VisionPositioning() {
  const { t } = useLanguage();

  return (
    <section id="tentang-kami" className="py-12 md:py-16 bg-[#101824] text-[#FAF9F5] border-b border-[#243042]">
      <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`}>
        
        {/* Left Column: Compact About Block (8 cols) */}
        <div className="lg:col-span-8 text-left">
          <Reveal>
            <p className="text-xs font-sans tracking-[0.16em] uppercase text-[#38BDF8] font-semibold mb-2">
              {t("vision.sectionTitle")}
            </p>
            <h2 className="font-display font-bold text-[28px] md:text-[36px] leading-[1.15] tracking-tight text-white mb-4">
              {t("vision.heading")}
            </h2>
            <p className="font-sans text-neutral-300 text-base leading-[1.6] max-w-2xl mb-4">
              {t("vision.p1")} {t("vision.p2")}
            </p>
            <p className="font-display font-semibold text-base md:text-lg text-white/90 pt-4 border-t border-white/15">
              {t("vision.tagline")}
            </p>
          </Reveal>
        </div>

        {/* Right Column: Compact Workshop Detail Photo (4 cols) */}
        <div className="lg:col-span-4 flex justify-center lg:justify-end">
          <Reveal delay={0.08} className="w-full max-w-[340px]">
            <div className="relative w-full aspect-[4/3] bg-neutral-800 rounded-md overflow-hidden border border-[#243042]">
              <Image
                src="/images/SAVE_20260628_170030.jpg"
                alt={t("vision.imgAlt")}
                fill
                loading="lazy"
                className="object-cover"
                sizes="(max-width: 640px) calc(100vw - 48px), 340px"
              />
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
