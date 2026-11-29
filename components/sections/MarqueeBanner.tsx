"use client";

import { container } from "@/components/common/ui";
import { useLanguage } from "@/context/LanguageContext";

export default function MarqueeBanner() {
  const { t } = useLanguage();
  const items = t("services.items").split("|");

  return (
    <div
      className="bg-[#101824] border-y border-[#243042] py-4"
      aria-label={t("services.label")}
    >
      <div className={`${container} flex flex-wrap items-center justify-center md:justify-between gap-x-6 gap-y-2`}>
        {items.map((item) => (
          <div key={item} className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 bg-[#0097C2]" aria-hidden="true" />
            <span className="font-sans text-xs tracking-[0.16em] uppercase font-semibold text-slate-200">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
