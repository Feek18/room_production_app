"use client";

import { ArrowRight, MessageCircle, MapPin, Clock, Phone } from "lucide-react";
import Logo from "@/components/common/Logo";
import { container, waLink } from "@/components/common/ui";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#101824] text-[#FAF9F5] pt-16 md:pt-24 pb-12 border-t border-[#243042]">
      <div className={container}>

        {/* Closing CTA Card */}
        <div className="mb-16 md:mb-20">
          <div className="bg-[#182232] border border-[#243042] rounded-lg p-8 md:p-12 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <h2 className="font-display font-bold text-[32px] md:text-[40px] leading-[1.15] text-white tracking-tight mb-3">
                  {t("cta.title")}
                </h2>
                <p className="font-sans text-neutral-300 text-base md:text-lg leading-[1.6] max-w-xl">
                  {t("cta.desc")}
                </p>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <a
                  href={waLink(t("cta.wa"))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-12 px-7 rounded-lg bg-[#FAF9F5] text-[#111C2B] hover:bg-[#0097C2] hover:text-white transition-colors duration-200 font-sans text-base font-semibold inline-flex items-center justify-center gap-2.5"
                >
                  <span>{t("cta.btn")}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#243042] text-left">
          
          {/* Brand Info (5 cols) */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <Logo light={true} className="h-8 md:h-9 w-auto mb-5" />
              <p className="font-sans text-neutral-300 text-base leading-[1.6] max-w-sm mb-6">
                {t("foot.desc")}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/youniform.bali"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-lg bg-[#182232] border border-[#243042] flex items-center justify-center hover:bg-[#FAF9F5] hover:text-[#111C2B] transition-colors text-neutral-300"
                aria-label={t("foot.instagram")}
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={waLink(t("cta.wa"))}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-lg bg-[#182232] border border-[#243042] flex items-center justify-center hover:bg-[#0097C2] hover:text-white transition-colors text-neutral-300"
                aria-label={t("foot.whatsapp")}
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Links (3 cols) */}
          <div className="md:col-span-3">
            <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-[#38BDF8] mb-4">
              {t("foot.nav")}
            </h3>
            <ul className="space-y-2.5 font-sans text-base text-neutral-300">
              <li><a href="#vision" className="hover:text-white transition-colors">{t("nav.vision")}</a></li>
              <li><a href="#process" className="hover:text-white transition-colors">{t("nav.process")}</a></li>
              <li><a href="#paths" className="hover:text-white transition-colors">{t("nav.paths")}</a></li>
              <li><a href="#why-us" className="hover:text-white transition-colors">{t("nav.whyUs")}</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">{t("nav.products")}</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">{t("nav.portfolio")}</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">{t("nav.faq")}</a></li>
            </ul>
          </div>

          {/* Workshop & Hours (4 cols) */}
          <div className="md:col-span-4">
            <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-[#38BDF8] mb-4">
              {t("foot.hq")}
            </h3>
            <div className="space-y-3 font-sans text-base text-neutral-300">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-1" aria-hidden="true" />
                <span>{t("foot.address")}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
                <span>{t("foot.hoursVal")}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
                <a href="tel:+6289644005097" className="hover:text-white transition-colors">
                  +62 896-4400-5097
                </a>
              </p>
              <p className="text-sm text-neutral-400 pt-2 border-t border-[#243042]">
                {t("foot.notice")}
              </p>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-sm text-neutral-400">
          <div>
            &copy; {new Date().getFullYear()} {t("foot.rights")}
          </div>
          <div className="text-xs tracking-widest uppercase text-neutral-400">
            {t("foot.location")}
          </div>
        </div>

      </div>
    </footer>
  );
}
