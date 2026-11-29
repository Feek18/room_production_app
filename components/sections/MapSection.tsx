"use client";

import { container, section, h2 } from "@/components/common/ui";
import Reveal from "@/components/common/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { getContactDetails } from "@/data/mapData";

export default function MapSection() {
  const { t } = useLanguage();
  const contactDetails = getContactDetails(t);

  return (
    <section id="contact" className={`${section} bg-white border-b border-[#E5E7EB]`}>
      <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center text-left`}>
        
        {/* Contact Info (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <Reveal>
            <h2 className={`${h2} mb-4`}>{t("map.title")}</h2>
            <p className="font-sans text-neutral-700 text-base md:text-lg leading-[1.6] mb-8">
              {t("map.desc")}
            </p>

            <div className="flex flex-col gap-4 border-t border-[#E5E7EB] pt-6">
              {contactDetails.map((detail, index) => {
                const Icon = detail.icon;
                const inner = (
                  <>
                    <div className="w-10 h-10 rounded-lg bg-[#FAF9F5] border border-[#E5E7EB] flex items-center justify-center text-[#111C2B] shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <span className="font-sans font-bold text-xs tracking-wider text-neutral-600 uppercase block mb-0.5">
                        {detail.title}
                      </span>
                      <span className="font-sans text-base text-[#111C2B] font-semibold leading-[1.5] block group-hover:text-[#007A9E] transition-colors">
                        {detail.content}
                      </span>
                    </div>
                  </>
                );

                if (detail.link) {
                  return (
                    <a
                      key={index}
                      href={detail.link}
                      target={detail.link.startsWith("http") ? "_blank" : undefined}
                      rel={detail.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-4 group py-1 rounded-lg"
                    >
                      {inner}
                    </a>
                  );
                }

                return (
                  <div key={index} className="flex items-start gap-4 py-1">
                    {inner}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Map Embed (7 cols) */}
        <div className="lg:col-span-7 w-full">
          <Reveal delay={0.1}>
            <div className="w-full h-[360px] md:h-[440px] bg-[#FAF9F5] border border-[#E5E7EB] rounded-lg p-2">
              <div className="w-full h-full overflow-hidden rounded-lg">
                <iframe
                  src="https://maps.google.com/maps?q=Konveksi%20Bali%20-%20Youniform%20konveksi%20office,%20Jalan%20Tukad%20Batanghari%20VII,%20Dauh%20Puri%20Klod,%20Kota%20Denpasar,%20Bali&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                  title={t("map.frameTitle")}
                />
              </div>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
