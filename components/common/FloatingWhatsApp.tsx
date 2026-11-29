"use client";

import { MessageCircle } from "lucide-react";
import { waLink } from "@/components/common/ui";
import { useLanguage } from "@/context/LanguageContext";

export default function FloatingWhatsApp() {
  const { t } = useLanguage();

  return (
    <a
      href={waLink(t("cta.wa"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("foot.whatsapp")}
      style={{
        bottom: "max(1.25rem, env(safe-area-inset-bottom))",
        right: "max(1.25rem, env(safe-area-inset-right))",
      }}
      className="fixed z-40 min-h-12 px-4 rounded-full bg-[#111C2B] text-white border border-white/15 shadow-md hover:bg-[#007A9E] transition-colors duration-200 inline-flex items-center gap-2 font-sans text-xs font-semibold tracking-wide"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
