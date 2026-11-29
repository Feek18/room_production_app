"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Logo from "@/components/common/Logo";
import { container, waLink } from "@/components/common/ui";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t("nav.vision"), href: "#vision" },
    { name: t("nav.process"), href: "#process" },
    { name: t("nav.paths"), href: "#paths" },
    { name: t("nav.whyUs"), href: "#why-us" },
    { name: t("nav.products"), href: "#products" },
    { name: t("nav.portfolio"), href: "#portfolio" },
    { name: t("nav.faq"), href: "#faq" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b ${
        scrolled
          ? "bg-[#FAF9F5]/95 backdrop-blur-sm border-[#E5E7EB]"
          : "bg-[#FAF9F5] border-transparent"
      }`}
    >
      <div className={`${container} h-16 md:h-[72px] flex items-center justify-between gap-4`}>
        {/* Brand Logo */}
        <a href="#" className="flex items-center shrink-0" aria-label={t("nav.home")}>
          <Logo className="h-7 md:h-8 w-auto" />
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-[13px] font-medium text-neutral-600 hover:text-[#111C2B] transition-colors py-2 whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <div
            className="flex items-center text-xs font-sans font-semibold border border-[#E5E7EB] rounded-md bg-white p-0.5"
            role="group"
            aria-label={t("nav.langGroup")}
          >
            <button
              type="button"
              onClick={() => setLanguage("id")}
              className={`min-h-9 px-2.5 rounded text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                language === "id"
                  ? "bg-[#111C2B] text-white"
                  : "text-neutral-600 hover:text-[#111C2B]"
              }`}
              title={t("nav.langId")}
              aria-pressed={language === "id"}
            >
              <IndonesiaFlag className="w-3.5 h-3.5 shrink-0" />
              <span>ID</span>
            </button>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`min-h-9 px-2.5 rounded text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                language === "en"
                  ? "bg-[#111C2B] text-white"
                  : "text-neutral-600 hover:text-[#111C2B]"
              }`}
              title={t("nav.langEn")}
              aria-pressed={language === "en"}
            >
              <UKFlag className="w-3.5 h-3.5 shrink-0" />
              <span>EN</span>
            </button>
          </div>

          <a
            href={waLink(t("cta.wa"))}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-10 px-4 rounded-md bg-[#111C2B] text-white hover:bg-[#007A9E] transition-colors font-sans text-xs font-semibold tracking-wide inline-flex items-center justify-center whitespace-nowrap"
          >
            {t("nav.cta")}
          </a>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <div
            className="flex items-center text-xs font-sans font-semibold border border-[#E5E7EB] rounded-md bg-white p-0.5"
            role="group"
            aria-label={t("nav.langGroup")}
          >
            <button
              type="button"
              onClick={() => setLanguage("id")}
              className={`min-h-9 px-2 rounded text-xs inline-flex items-center gap-1 transition-colors cursor-pointer ${
                language === "id" ? "bg-[#111C2B] text-white" : "text-neutral-600"
              }`}
              aria-label={t("nav.langId")}
              aria-pressed={language === "id"}
            >
              <IndonesiaFlag className="w-3.5 h-3.5 shrink-0" />
              <span>ID</span>
            </button>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`min-h-9 px-2 rounded text-xs inline-flex items-center gap-1 transition-colors cursor-pointer ${
                language === "en" ? "bg-[#111C2B] text-white" : "text-neutral-600"
              }`}
              aria-label={t("nav.langEn")}
              aria-pressed={language === "en"}
            >
              <UKFlag className="w-3.5 h-3.5 shrink-0" />
              <span>EN</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="min-h-11 min-w-11 flex items-center justify-center text-[#111C2B] hover:bg-neutral-200/60 rounded-md transition-colors"
            aria-label={isOpen ? t("nav.menuClose") : t("nav.menuOpen")}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#FAF9F5] border-t border-[#E5E7EB] py-4 px-6 flex flex-col gap-1 max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-sans text-sm text-neutral-700 hover:text-[#111C2B] font-medium min-h-11 flex items-center border-b border-[#E5E7EB]/60"
            >
              {link.name}
            </a>
          ))}

          <a
            href={waLink(t("cta.wa"))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="font-sans text-sm bg-[#111C2B] text-white min-h-12 flex items-center justify-center hover:bg-[#007A9E] transition-colors font-semibold rounded-md mt-3"
          >
            {t("nav.cta")}
          </a>
        </div>
      )}
    </nav>
  );
}

function IndonesiaFlag({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`rounded-full overflow-hidden ${className}`} aria-hidden="true">
      <rect width="24" height="12" fill="#D7141A" />
      <rect y="12" width="24" height="12" fill="#FFFFFF" />
      <circle cx="12" cy="12" r="11.5" stroke="#D1D5DB" strokeWidth="1" fill="none" />
    </svg>
  );
}

function UKFlag({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`rounded-full overflow-hidden ${className}`} aria-hidden="true">
      <rect width="24" height="24" fill="#0A1B72" />
      <path d="M0 0 L24 24 M0 24 L24 0" stroke="#FFFFFF" strokeWidth="2.5" />
      <path d="M0 0 L24 24 M0 24 L24 0" stroke="#D7141A" strokeWidth="1.2" />
      <path d="M12 0 V24 M0 12 H24" stroke="#FFFFFF" strokeWidth="4.5" />
      <path d="M12 0 V24 M0 12 H24" stroke="#D7141A" strokeWidth="2.5" />
      <circle cx="12" cy="12" r="11.5" stroke="#D1D5DB" strokeWidth="1" fill="none" />
    </svg>
  );
}
