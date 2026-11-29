"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { container, section, h2, waLink } from "@/components/common/ui";
import Reveal from "@/components/common/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioItems } from "@/data/portfolioData";

export default function Portfolio() {
  const { t } = useLanguage();
  const items = getPortfolioItems(t);

  return (
    <section id="portfolio" className={`${section} bg-white border-b border-[#E5E7EB]`}>
      <div className={container}>
        
        {/* Section Header */}
        <Reveal>
          <div className="max-w-xl mb-12 md:mb-16 text-left">
            <h2 className={h2}>{t("port.title")}</h2>
            <p className="font-sans text-neutral-700 text-base md:text-lg mt-4 leading-[1.6]">
              {t("port.desc")}
            </p>
          </div>
        </Reveal>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <a
                href={waLink(item.waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col bg-[#FAF9F5] border border-[#E5E7EB] rounded-lg overflow-hidden text-left hover:border-[#111C2B] transition-colors duration-200 h-full"
              >
                <div className="relative aspect-[3/4] w-full bg-neutral-200 overflow-hidden border-b border-[#E5E7EB]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                <div className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <span className="font-sans text-xs uppercase tracking-wider font-bold text-[#007A9E] block mb-1">
                      {item.category}
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#111C2B] leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-[#007A9E] shrink-0 transition-colors" aria-hidden="true" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
