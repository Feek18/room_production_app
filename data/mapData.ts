import { MapPin, Phone, Mail, Clock, LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { waLink } from "@/components/common/ui";

export interface ContactDetail {
  icon: LucideIcon;
  title: string;
  content: string;
  link?: string;
}

export const getContactDetails = (t: (key: string) => string): ContactDetail[] => [
  {
    icon: MapPin,
    title: t("map.addr.title"),
    content: t("map.addr.content"),
    link: siteConfig.googleMapsUrl,
  },
  {
    icon: Phone,
    title: t("map.phone.title"),
    content: siteConfig.whatsappDisplay,
    link: waLink(t("cta.wa")),
  },
  {
    icon: Mail,
    title: t("map.email.title"),
    content: siteConfig.email,
    link: `mailto:${siteConfig.email}`,
  },
  {
    icon: Clock,
    title: t("map.hours.title"),
    content: t("map.hours.content"),
  },
];
