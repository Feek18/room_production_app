"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { container, btnPrimary, textLink, waLink } from "@/components/common/ui";
import Reveal from "@/components/common/Reveal";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28 bg-[#FAF9F5] border-b border-[#E5E7EB]">
      <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center`}>
        
        {/* Left Column: Title, Subtitle, Copy & Actions (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <Reveal>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 mb-4">
              {t("hero.location")}
            </p>
          </Reveal>

          <Reveal delay={0.04}>
            <h1 className="font-display font-black text-[44px] sm:text-[56px] lg:text-[64px] leading-[1.04] tracking-tight text-[#111C2B]">
              {t("hero.title")}
            </h1>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="font-display font-semibold text-lg sm:text-xl text-[#007A9E] tracking-[0.06em] mt-3">
              {t("hero.subtitle")}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="font-sans text-neutral-700 text-base md:text-lg leading-[1.65] mt-6 max-w-xl">
              {t("hero.desc")}
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-5">
              <a
                href={waLink(t("cta.wa"))}
                target="_blank"
                rel="noopener noreferrer"
                className={btnPrimary}
              >
                <span>{t("hero.cta.primary")}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href="#alur-produksi" className={textLink}>
                <span>{t("hero.cta.secondary")}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Studio Garment Photo (5 cols) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <Reveal delay={0.1} className="w-full max-w-[440px]">
            <div className="relative w-full aspect-[4/5] bg-neutral-900 overflow-hidden rounded-md border border-[#E5E7EB]">
              <Image
                src="/images/IMG_1241.JPG.jpeg"
                alt={t("hero.imgAlt")}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 640px) calc(100vw - 48px), 440px"
              />
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
