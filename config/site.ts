export const siteConfig = {
  brandName: "Room Production",
  domain: "https://www.garmentbali.id",

  // Kontak & WhatsApp
  whatsappNumber: "6289644005097",
  whatsappDisplay: "+62 896-4400-5097",
  phoneHref: "tel:+6289644005097",
  whatsappDefaultMessage: {
    id: "Halo Room Production, saya ingin konsultasi produksi.",
    en: "Hello Room Production, I would like to consult about production.",
  },
  email: "Youniform.bali@gmail.com",

  // Lokasi & Jam Operasional
  address: {
    street: "Jalan Tukad Batanghari VII, Dauh Puri Klod",
    city: "Denpasar",
    region: "Bali",
    postalCode: "80232",
    country: "ID",
    full: {
      id: "Jalan Tukad Batanghari VII, Dauh Puri Klod, Kota Denpasar, Bali",
      en: "Jalan Tukad Batanghari VII, Dauh Puri Klod, Denpasar City, Bali",
    },
  },
  openingHours: {
    hours: "09.00 - 17.00",
    opens24h: "09:00",
    closes24h: "17:00",
    display: {
      id: "Senin - Sabtu, 09.00 - 17.00 WITA",
      en: "Monday - Saturday, 09.00 - 17.00 WITA (GMT+8)",
    },
  },

  // Media Sosial & Peta
  instagramHandle: "@youniform.bali",
  instagramUrl: "https://www.instagram.com/youniform.bali",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Konveksi+Bali+Youniform+Jalan+Tukad+Batanghari+VII+Dauh+Puri+Klod+Denpasar+Bali",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Konveksi%20Bali%20-%20Youniform%20konveksi%20office,%20Jalan%20Tukad%20Batanghari%20VII,%20Dauh%20Puri%20Klod,%20Kota%20Denpasar,%20Bali&t=&z=16&ie=UTF8&iwloc=&output=embed",

  // Placeholder data yang belum ada (mudah diganti di sini)
  MOQ_MIN: "[X]",
  TAHUN_BERDIRI: "[X]",
  DETAIL_GARANSI: "[X]",
  DETAIL_MAKLOON: "[X]",
  SYARAT_RESELLER: "[X]",
  DETAIL_BANTUAN_DESAIN: "[X]",
} as const;
