"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { container, section, h2 } from "@/components/common/ui";
import Reveal from "@/components/common/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { trustedData } from "@/data/trustedData";

export default function TrustedBy() {
  const { t } = useLanguage();
  const { testimonials, clientLogos, googleRating } = trustedData;

  const hasTestimonials = testimonials.length > 0;
  const hasLogos = clientLogos.length > 0;
  const hasRating = Boolean(googleRating && googleRating.score.trim().length > 0);

  if (!hasTestimonials && !hasLogos && !hasRating) {
    return null;
  }

  return (
    <section id="dipercaya-oleh" className={`${section} bg-[#FAF9F5] border-b border-[#E5E7EB]`}>
      <div className={container}>
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-left">
            <h2 className={h2}>{t("trusted.heading")}</h2>

            {hasRating && googleRating && (
              <div className="inline-flex items-center gap-3 px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-md">
                <Star className="w-4 h-4 text-[#007A9E] fill-[#007A9E] shrink-0" aria-hidden="true" />
                <div className="text-sm font-sans">
                  <span className="font-bold text-[#111C2B]">{googleRating.score}</span>
                  <span className="text-neutral-600">
                    {" "}· {googleRating.reviewCount} {t("trusted.reviews")}
                  </span>
                </div>
                {googleRating.url && (
                  <a
                    href={googleRating.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#007A9E] underline underline-offset-4 ml-1"
                  >
                    Google
                  </a>
                )}
              </div>
            )}
          </div>
        </Reveal>

        {hasLogos && (
          <Reveal className={hasTestimonials ? "mb-12" : ""}>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 items-center py-6 border-y border-[#E5E7EB]">
              {clientLogos.map((logo) => (
                <div key={logo.id} className="relative h-12 w-full flex items-center justify-center">
                  <Image
                    src={logo.image}
                    alt={logo.alt}
                    fill
                    loading="lazy"
                    className="object-contain"
                    sizes="(max-width: 640px) 45vw, 180px"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        )}

        {hasTestimonials && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05} className="h-full">
                <blockquote className="bg-white border border-[#E5E7EB] rounded-md p-6 md:p-8 flex flex-col justify-between h-full text-left">
                  <p className="font-sans text-neutral-700 text-base leading-[1.6] mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="pt-4 border-t border-[#E5E7EB]">
                    <div className="font-display font-bold text-sm text-[#111C2B]">{item.author}</div>
                    {item.role && (
                      <div className="font-sans text-xs text-neutral-500 mt-0.5">{item.role}</div>
                    )}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
