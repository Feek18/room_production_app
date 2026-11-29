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
        
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6 text-left">
            <h2 className={h2}>{t("port.title")}</h2>
            <p className="font-sans text-neutral-600 text-base max-w-md leading-[1.6]">
              {t("port.desc")}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <a
                href={waLink(item.waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="group block text-left"
              >
                <div className="relative aspect-[4/5] w-full bg-neutral-100 overflow-hidden rounded-md border border-[#E5E7EB] mb-3.5">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-sans text-xs font-semibold text-[#007A9E] block mb-0.5">
                      {item.category}
                    </span>
                    <h3 className="font-display font-bold text-base text-[#111C2B] group-hover:text-[#007A9E] transition-colors leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#007A9E] shrink-0 mt-1 transition-colors" aria-hidden="true" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
