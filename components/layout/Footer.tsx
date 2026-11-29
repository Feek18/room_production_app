"use client";

import { ArrowRight, MessageCircle, MapPin, Clock, Phone } from "lucide-react";
import Logo from "@/components/common/Logo";
import { container, waLink } from "@/components/common/ui";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#101824] text-[#FAF9F5] pt-16 md:pt-24 pb-12">
      <div className={container}>

        {/* Closing CTA Band */}
        <div className="pb-16 md:pb-20 mb-14 border-b border-[#243042] text-left">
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
                className="w-full sm:w-auto min-h-12 px-7 rounded-md bg-white text-[#111C2B] hover:bg-[#0097C2] hover:text-white transition-colors duration-200 font-sans text-sm font-semibold tracking-wide inline-flex items-center justify-center gap-2.5"
              >
                <span>{t("cta.btn")}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#243042] text-left">
          
          {/* Brand Info (5 cols) */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <Logo light={true} className="h-8 w-auto mb-5" />
              <p className="font-sans text-neutral-300 text-[15px] leading-[1.6] max-w-sm mb-6">
                {t("foot.desc")}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 px-3.5 rounded-md border border-[#243042] inline-flex items-center gap-2 hover:bg-white hover:text-[#111C2B] transition-colors text-neutral-300 text-sm font-sans"
                title={t("foot.instagram")}
              >
                <svg
                  className="w-4 h-4 shrink-0"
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
                <span>{siteConfig.instagramHandle}</span>
              </a>
              <a
                href={waLink(t("cta.wa"))}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-md border border-[#243042] flex items-center justify-center hover:bg-[#0097C2] hover:text-white transition-colors text-neutral-300"
                aria-label={t("foot.whatsapp")}
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Links (3 cols) */}
          <div className="md:col-span-3">
            <h3 className="font-sans font-semibold text-xs uppercase tracking-wider text-neutral-400 mb-4">
              {t("foot.nav")}
            </h3>
            <ul className="space-y-2.5 font-sans text-[15px] text-neutral-300">
              <li><a href="#pilih-jalur" className="hover:text-white transition-colors">{t("nav.paths")}</a></li>
              <li><a href="#portofolio" className="hover:text-white transition-colors">{t("nav.portfolio")}</a></li>
              <li><a href="#alur-produksi" className="hover:text-white transition-colors">{t("nav.process")}</a></li>
              <li><a href="#kenapa-kami" className="hover:text-white transition-colors">{t("nav.whyUs")}</a></li>
              <li><a href="#layanan" className="hover:text-white transition-colors">{t("nav.products")}</a></li>
              <li><a href="#tentang-kami" className="hover:text-white transition-colors">{t("nav.vision")}</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">{t("nav.faq")}</a></li>
              <li><a href="#lokasi" className="hover:text-white transition-colors">{t("nav.contact")}</a></li>
            </ul>
          </div>

          {/* Workshop & Hours (4 cols) */}
          <div className="md:col-span-4">
            <h3 className="font-sans font-semibold text-xs uppercase tracking-wider text-neutral-400 mb-4">
              {t("foot.hq")}
            </h3>
            <div className="space-y-3 font-sans text-[15px] text-neutral-300">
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
                <a href={siteConfig.phoneHref} className="hover:text-white transition-colors">
                  {siteConfig.whatsappDisplay}
                </a>
              </p>
              <p className="text-xs text-neutral-400 pt-2">
                {t("foot.notice")}
              </p>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-neutral-400">
          <div>
            &copy; {new Date().getFullYear()} {t("foot.rights")}
          </div>
          <div>
            {siteConfig.brandName} · Instagram: {siteConfig.instagramHandle}
          </div>
        </div>

      </div>
    </footer>
  );
}
