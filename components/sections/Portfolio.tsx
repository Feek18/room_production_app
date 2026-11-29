"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { container, section, h2, btnPrimary, waLink, isPlaceholder } from "@/components/common/ui";
import Reveal from "@/components/common/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { getPortfolioItems, PortfolioItem } from "@/data/portfolioData";

export default function Portfolio() {
  const { t } = useLanguage();
  const items = getPortfolioItems(t);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem]);

  return (
    <section id="portofolio" className={`${section} bg-white border-b border-[#E5E7EB]`}>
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
            <Reveal key={item.id} delay={index * 0.05}>
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                className="group block w-full text-left cursor-pointer"
              >
                <div className="relative aspect-[4/5] w-full bg-neutral-100 overflow-hidden rounded-md border border-[#E5E7EB] mb-3.5">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    loading="lazy"
                    className="object-cover"
                    sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 46vw, 370px"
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
              </button>
            </Reveal>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-[#111C2B]/75 backdrop-blur-xs flex items-center justify-center p-4 md:p-6"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
        >
          <div
            className="bg-white border border-[#E5E7EB] rounded-md w-full max-w-3xl max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute top-3 right-3 z-10 w-11 h-11 rounded-md bg-white/95 border border-[#E5E7EB] text-[#111C2B] hover:bg-[#111C2B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label={t("port.modal.close")}
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Large Photo */}
            <div className="md:col-span-7 relative aspect-[4/5] w-full bg-neutral-100 border-b md:border-b-0 md:border-r border-[#E5E7EB]">
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                fill
                loading="lazy"
                className="object-cover"
                sizes="(max-width: 768px) calc(100vw - 32px), 448px"
              />
            </div>

            {/* Details & CTA */}
            <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between text-left gap-6">
              <div>
                <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[#007A9E] block mb-2">
                  {selectedItem.category}
                </span>
                <h3
                  id="portfolio-modal-title"
                  className="font-display font-bold text-2xl text-[#111C2B] leading-snug mb-6"
                >
                  {selectedItem.title}
                </h3>

                <DetailList details={selectedItem.details} t={t} />
              </div>

              <a
                href={waLink(selectedItem.waText)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnPrimary} w-full`}
              >
                <span>{t("port.modal.cta")}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function DetailList({
  details,
  t,
}: {
  details?: PortfolioItem["details"];
  t: (key: string) => string;
}) {
  if (!details) return null;

  const rows = [
    { label: t("port.modal.material"), value: details.material },
    { label: t("port.modal.quantity"), value: details.quantity },
    { label: t("port.modal.client"), value: details.client },
  ].filter((row) => !isPlaceholder(row.value));

  if (rows.length === 0) return null;

  return (
    <dl className="border-y border-[#E5E7EB] divide-y divide-[#E5E7EB]">
      {rows.map((row) => (
        <div key={row.label} className="py-3 flex justify-between gap-4 text-sm">
          <dt className="font-sans text-neutral-500">{row.label}</dt>
          <dd className="font-sans font-semibold text-[#111C2B] text-right">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
