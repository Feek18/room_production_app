"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { container, section, h2, textLink, waLink } from "@/components/common/ui";
import Reveal from "@/components/common/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { getProducts } from "@/data/productsData";

export default function Products() {
  const { t } = useLanguage();
  const products = getProducts(t);

  return (
    <section id="layanan" className={`${section} bg-[#FAF9F5] border-b border-[#E5E7EB]`}>
      <div className={container}>
        
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6 text-left">
            <div className="max-w-xl">
              <h2 className={h2}>{t("prod.title")}</h2>
            </div>
            <p className="font-sans text-neutral-600 text-base max-w-md leading-[1.6]">
              {t("prod.desc")}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 items-stretch">
          {products.map((prod, index) => (
            <Reveal key={prod.title} delay={index * 0.06} className="h-full">
              <div className="flex flex-col h-full bg-white border border-[#E5E7EB] rounded-md overflow-hidden text-left">
                <div className="relative w-full aspect-[4/3] bg-neutral-100 overflow-hidden border-b border-[#E5E7EB]">
                  <Image
                    src={prod.image}
                    alt={prod.imgAlt}
                    fill
                    loading="lazy"
                    className="object-cover"
                    sizes="(max-width: 1024px) calc(100vw - 48px), 370px"
                  />
                </div>

                <div className="p-6 md:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-display font-bold text-2xl tracking-tight text-[#111C2B] mb-2">
                      {prod.title}
                    </h3>
                    <p className="font-sans text-neutral-600 text-[15px] leading-[1.6] mb-6">
                      {prod.description}
                    </p>

                    <ul className="divide-y divide-[#E5E7EB] border-t border-[#E5E7EB] mb-6">
                      {prod.items.map((item) => (
                        <li key={item} className="py-2.5 text-neutral-700 text-sm font-sans">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 mt-auto">
                    <a
                      href={waLink(prod.waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={textLink}
                    >
                      <span>{t("prod.cta")}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
