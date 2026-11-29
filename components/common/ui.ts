// Shared layout + component class tokens.
// Editorial atelier system: hairline borders, generous whitespace, 8px grid, max 1200px container.

export const container = "mx-auto w-full max-w-[1200px] px-6 md:px-10";

// Vertical rhythm: 64px mobile, 96px tablet, 112px desktop.
export const section = "py-16 md:py-24 lg:py-28";

export const h2 =
  "font-display text-[32px] md:text-[40px] font-bold leading-[1.15] tracking-tight text-[#111C2B]";

export const btnPrimary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#111C2B] px-6 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#007A9E]";

export const btnSecondary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#D1D5DB] bg-white px-6 text-sm font-semibold tracking-wide text-[#111C2B] transition-colors duration-200 hover:border-[#111C2B]";

export const textLink =
  "inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#111C2B] underline decoration-[#D1D5DB] underline-offset-4 transition-colors hover:text-[#007A9E] hover:decoration-[#007A9E]";

import { siteConfig } from "@/config/site";

export const WHATSAPP_NUMBER = siteConfig.whatsappNumber;

export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/** Returns true when a value is empty or still an unreplaced "[...]" placeholder. */
export const isPlaceholder = (value?: string | null): boolean => {
  if (!value) return true;
  const trimmed = value.trim();
  return trimmed.length === 0 || /\[[^\]]*\]/.test(trimmed);
};
