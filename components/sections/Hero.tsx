"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { container, btnPrimary, btnSecondary, waLink } from "@/components/common/ui";
import Reveal from "@/components/common/Reveal";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28 bg-[#FAF9F5] border-b border-[#E5E7EB]">
      <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center`}>
        
        {/* Left Column: Title, Subtitle, Copy & Actions (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <Reveal>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-[#007A9E]" aria-hidden="true" />
              <span className="text-sm font-sans tracking-wider text-neutral-600 uppercase">
                {t("hero.location")}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.04}>
            <h1 className="font-display font-black text-[48px] sm:text-[56px] lg:text-[64px] leading-[1.06] tracking-tight text-[#111C2B]">
              {t("hero.title")}
            </h1>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="font-display font-bold text-xl sm:text-2xl text-[#007A9E] tracking-tight mt-3">
              {t("hero.subtitle")}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="font-sans text-neutral-700 text-base md:text-lg leading-[1.6] mt-5 max-w-xl">
              {t("hero.desc")}
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={waLink(t("cta.wa"))}
                target="_blank"
                rel="noopener noreferrer"
                className={btnPrimary}
              >
                <span>{t("hero.cta.primary")}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href="#process" className={btnSecondary}>
                {t("hero.cta.secondary")}
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Workshop Photo (5 cols) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <Reveal delay={0.1} className="w-full max-w-[440px]">
            <div className="relative w-full aspect-[4/5] bg-neutral-200 overflow-hidden rounded-lg border border-[#E5E7EB]">
              <Image
                src="/images/SAVE_20260628_165959.jpg"
                alt={t("hero.imgAlt")}
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 440px"
              />
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
