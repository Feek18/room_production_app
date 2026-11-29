"use client";

import { container } from "@/components/common/ui";
import { useLanguage } from "@/context/LanguageContext";

export default function MarqueeBanner() {
  const { t } = useLanguage();
  const items = t("services.items").split("|");

  return (
    <div
      className="bg-white border-b border-[#E5E7EB] py-3.5"
      aria-label={t("services.label")}
    >
      <div className={`${container} flex flex-wrap items-center justify-center md:justify-between gap-x-6 gap-y-2`}>
        {items.map((item) => (
          <span
            key={item}
            className="font-sans text-xs tracking-[0.14em] uppercase font-semibold text-neutral-600"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
