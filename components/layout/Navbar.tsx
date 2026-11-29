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
    const handleScroll = () => setScrolled(window.scrollY > 20);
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
          ? "bg-[#FAF9F5] border-[#E5E7EB] py-3"
          : "bg-[#FAF9F5] lg:bg-[#FAF9F5]/95 border-transparent py-4"
      }`}
    >
      <div className={`${container} flex items-center justify-between`}>
        {/* Brand Logo */}
        <a href="#" className="flex items-center py-1" aria-label={t("nav.home")}>
          <Logo className="h-8 w-auto" />
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-xs tracking-wider uppercase font-semibold text-neutral-700 hover:text-[#111C2B] transition-colors py-2"
            >
              {link.name}
            </a>
          ))}

          {/* Language Switcher */}
          <div
            className="flex items-center gap-1 border-l border-[#E5E7EB] pl-4 ml-1"
            role="group"
            aria-label={t("nav.langGroup")}
          >
            <button
              type="button"
              onClick={() => setLanguage("id")}
              className={`min-h-11 px-3 rounded-lg text-xs font-sans tracking-wider uppercase font-semibold transition-colors ${
                language === "id"
                  ? "bg-[#111C2B] text-white"
                  : "text-neutral-600 hover:text-[#111C2B] hover:bg-neutral-200/60"
              }`}
              title={t("nav.langId")}
              aria-pressed={language === "id"}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`min-h-11 px-3 rounded-lg text-xs font-sans tracking-wider uppercase font-semibold transition-colors ${
                language === "en"
                  ? "bg-[#111C2B] text-white"
                  : "text-neutral-600 hover:text-[#111C2B] hover:bg-neutral-200/60"
              }`}
              title={t("nav.langEn")}
              aria-pressed={language === "en"}
            >
              EN
            </button>
          </div>

          {/* Primary CTA */}
          <a
            href={waLink(t("cta.wa"))}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 px-4 rounded-lg bg-[#111C2B] text-white hover:bg-[#007A9E] transition-colors font-sans text-xs tracking-wider uppercase font-semibold inline-flex items-center justify-center"
          >
            {t("nav.cta")}
          </a>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <div className="flex items-center gap-1" role="group" aria-label={t("nav.langGroup")}>
            <button
              type="button"
              onClick={() => setLanguage("id")}
              className={`min-h-11 min-w-11 px-2.5 text-xs font-sans font-bold uppercase rounded-lg transition-colors ${
                language === "id" ? "bg-[#111C2B] text-white" : "text-neutral-600"
              }`}
              aria-label={t("nav.langId")}
              aria-pressed={language === "id"}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`min-h-11 min-w-11 px-2.5 text-xs font-sans font-bold uppercase rounded-lg transition-colors ${
                language === "en" ? "bg-[#111C2B] text-white" : "text-neutral-600"
              }`}
              aria-label={t("nav.langEn")}
              aria-pressed={language === "en"}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="min-h-11 min-w-11 flex items-center justify-center text-[#111C2B] hover:bg-neutral-200/60 rounded-lg transition-colors"
            aria-label={isOpen ? t("nav.menuClose") : t("nav.menuOpen")}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#FAF9F5] border-t border-[#E5E7EB] py-4 px-6 flex flex-col gap-2 max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-sans text-sm tracking-wider uppercase text-neutral-700 hover:text-[#111C2B] font-semibold min-h-11 flex items-center border-b border-neutral-200/70"
            >
              {link.name}
            </a>
          ))}

          <a
            href={waLink(t("cta.wa"))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="font-sans text-xs tracking-widest uppercase bg-[#111C2B] text-white min-h-12 flex items-center justify-center hover:bg-[#007A9E] transition-colors font-semibold rounded-lg mt-2"
          >
            {t("nav.cta")}
          </a>
        </div>
      )}
    </nav>
  );
}
