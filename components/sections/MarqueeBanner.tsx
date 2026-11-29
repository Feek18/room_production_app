"use client";

import { Palette, Layers, Truck } from "lucide-react";
import { container } from "@/components/common/ui";
import { useLanguage } from "@/context/LanguageContext";

export default function MarqueeBanner() {
  const { t } = useLanguage();

  const items = [
    { icon: Palette, text: t("hero.strip.1") },
    { icon: Layers, text: t("hero.strip.2") },
    { icon: Truck, text: t("hero.strip.3") },
  ].filter((item) => item.text.trim().length > 0);

  if (items.length === 0) return null;

  return (
    <div className="bg-white border-b border-[#E5E7EB] py-4 md:py-5">
      <div className={`${container} flex flex-wrap items-center justify-center gap-x-8 gap-y-3`}>
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.text} className="inline-flex items-center gap-2 text-neutral-700">
              <Icon className="w-4 h-4 text-[#007A9E] shrink-0" aria-hidden="true" />
              <span className="font-sans text-[15px] md:text-base font-medium">
                {item.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
