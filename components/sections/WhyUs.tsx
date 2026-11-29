"use client";

import Image from "next/image";
import { container, section, h2 } from "@/components/common/ui";
import Reveal from "@/components/common/Reveal";
import { useLanguage } from "@/context/LanguageContext";

export default function WhyUs() {
  const { t } = useLanguage();

  const reasons = [
    { num: "01", title: t("why.1.title"), desc: t("why.1.desc") },
    { num: "02", title: t("why.2.title"), desc: t("why.2.desc") },
    { num: "03", title: t("why.3.title"), desc: t("why.3.desc") },
    { num: "04", title: t("why.4.title"), desc: t("why.4.desc") },
    { num: "05", title: t("why.5.title"), desc: t("why.5.desc") },
    { num: "06", title: t("why.6.title"), desc: t("why.6.desc") },
    { num: "07", title: t("why.7.title"), desc: t("why.7.desc") },
  ];

  return (
    <section id="why-us" className={`${section} bg-white border-b border-[#E5E7EB]`}>
      <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start`}>
        
        {/* Left Sticky Column: Heading + Studio Photo (4 cols) */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 text-left">
          <Reveal>
            <h2 className={`${h2} mb-8`}>{t("why.heading")}</h2>
            <div className="hidden lg:block relative w-full aspect-[4/5] bg-neutral-900 rounded-md overflow-hidden border border-[#E5E7EB]">
              <Image
                src="/images/SAVE_20260628_165952.jpg"
                alt={t("port.2.title")}
                fill
                className="object-cover"
                sizes="380px"
              />
            </div>
          </Reveal>
        </div>

        {/* Right Column: Clean Hairline-Divided 01-07 List (8 cols) */}
        <div className="lg:col-span-8">
          <Reveal>
            <ol className="border-y border-[#E5E7EB] divide-y divide-[#E5E7EB] text-left">
              {reasons.map((item) => (
                <li
                  key={item.num}
                  className="py-6 md:py-7 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-2 font-mono text-sm font-bold text-[#007A9E]">
                    {item.num}
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display font-bold text-lg md:text-xl text-[#111C2B] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="font-sans text-neutral-700 text-base leading-[1.6]">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
