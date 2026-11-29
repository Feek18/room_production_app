// Shared layout + component class tokens so every section follows the same system.
// Spacing is on an 8px grid; radius is 8px (rounded-lg) everywhere.

export const container = "mx-auto w-full max-w-[1200px] px-6 md:px-10";

// Vertical rhythm: 64px mobile, 96px tablet, 112px desktop.
export const section = "py-16 md:py-24 lg:py-28";

export const h2 =
  "font-display text-[32px] md:text-[40px] font-bold leading-[1.15] tracking-tight text-[#111C2B]";

export const btnPrimary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#111C2B] px-6 text-base font-semibold text-white transition-colors duration-200 hover:bg-[#007A9E]";

export const btnSecondary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#111C2B] px-6 text-base font-semibold text-[#111C2B] transition-colors duration-200 hover:bg-[#111C2B]/5";

export const textLink =
  "inline-flex min-h-11 items-center gap-2 text-base font-semibold text-[#007A9E] underline-offset-4 hover:underline";

export const WHATSAPP_NUMBER = "6289644005097";

export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
