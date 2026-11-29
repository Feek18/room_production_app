import { siteConfig } from "@/config/site";
import { isPlaceholder } from "@/components/common/ui";

export type Language = "id" | "en";

export interface TranslationDictionary {
  [key: string]: string;
}

/**
 * Single source of truth for all on-page copy (ID / EN).
 * Indonesian copy for Sections 1-5 follows the approved revision document verbatim.
 */
export const content: Record<Language, TranslationDictionary> = {
  id: {
    // Navbar (urutan mengikuti halaman; Proses & Kenapa Kami digabung di nav)
    "nav.paths": "Pilih Jalurmu",
    "nav.portfolio": "Portofolio",
    "nav.processWhy": "Proses & Keunggulan",
    "nav.products": "Layanan",
    "nav.vision": "Tentang Kami",
    "nav.process": "Alur Produksi",
    "nav.whyUs": "Kenapa Kami",
    "nav.faq": "FAQ",
    "nav.contact": "Lokasi",
    "nav.cta": "Hubungi Kami",
    "nav.home": "Room Production, kembali ke atas",
    "nav.menuOpen": "Buka menu",
    "nav.menuClose": "Tutup menu",
    "nav.langGroup": "Pilih bahasa",
    "nav.langId": "Bahasa Indonesia",
    "nav.langEn": "English",

    // Hero trust strip
    "hero.strip.1": "Gratis desain",
    "hero.strip.2": "150+ pilihan model & bahan",
    "hero.strip.3": "Kirim ke seluruh Indonesia",

    // [SECTION 1 — HERO]
    "hero.title": "ROOM PRODUCTION",
    "hero.subtitle": "YOUR PRODUCTION PARTNER",
    "hero.location": "Denpasar, Bali",
    "hero.desc": "Kami membantu kamu memproduksi kebutuhan seragammu, membuka peluang usaha apparel, hingga membangun brandmu sendiri melalui partner produksi yang bisa diandalkan.",
    "hero.cta.primary": "Konsultasi via WhatsApp",
    "hero.cta.secondary": "Lihat Proses Kerja",
    "hero.imgAlt": "Kemeja seragam hitam dengan aksen kain tenun di bagian bahu, dipajang di depan rak pakaian workshop Room Production",

    // [SECTION — TENTANG KAMI]
    "vision.sectionTitle": "Tentang Kami",
    "vision.heading": "One Stop Garment Solution",
    "vision.p1": "Room Production hadir untuk memproduksi seragam bisnismu, mengubah jaringanmu menjadi peluang usaha, dan mewujudkan brand apparel milikmu sendiri.",
    "vision.p2": "Serahkan proses produksinya ke kami. Kamu cukup fokus ke marketing.",
    "vision.tagline": "Let's grow together and make your dream come true.",
    "vision.imgAlt": "Detail bordir logo warna-warni pada seragam hijau tua, di samping setrika saat proses finishing",

    // [SECTION 3 — ALUR PRODUKSI]
    "process.heading": "Alur Produksi",
    "process.step": "Phase",
    "process.1.title": "Pencarian Ide & Konsultasi",
    "process.1.desc": "Diskusi gratis soal konsep produk, pilihan bahan kain, dan desain.",
    "process.2.title": "Desain Visual",
    "process.2.desc": "Mockup visual lengkap dengan detail ukuran, sablon, dan bordir sebelum produksi.",
    "process.3.title": "Proses Produksi",
    "process.3.desc": "Pemotongan bahan, penjahitan, sablon/bordir sesuai work order dan deadline yang disepakati.",
    "process.4.title": "Quality Control",
    "process.4.desc": "Setiap produk dicek agar sesuai standar kualitas sebelum sampai ke tanganmu.",
    "process.5.title": "Pengiriman",
    "process.5.desc": "Melayani pengiriman ke seluruh Indonesia, gratis untuk area Bali.",

    // [SECTION 4 — PILIH JALURMU]
    "paths.heading": "Pilih Jalurmu",
    "paths.1.label": "Buat Seragam",
    "paths.1.tagline": "Bisnismu. Identitasmu.",
    "paths.1.desc": "Produksi seragam untuk hotel, villa, restoran, kafe, perusahaan, konstruksi, rumah sakit, universitas, komunitas, hingga klub olahraga.",
    "paths.1.cta": "Pesan seragam",
    "paths.1.wa": "Halo Room Production, saya ingin memesan seragam.",
    "paths.2.label": "Bertumbuh Bersama",
    "paths.2.tagline": "Ubah Jaringanmu Jadi Peluang",
    "paths.2.desc": "Mulai usaha apparel tanpa risiko lewat program reseller. Kamu tawarkan jasa pembuatan seragam ke jaringanmu, produksinya kami yang urus.",
    "paths.2.cta": "Daftar jadi reseller",
    "paths.2.wa": "Halo Room Production, saya tertarik untuk bergabung menjadi reseller.",
    "paths.3.label": "Bangun Brand Sendiri",
    "paths.3.tagline": "Brand Impianmu, Kami yang Produksi",
    "paths.3.desc": "Dari konsep, pemilihan bahan, sampling, sampai produksi, kami bantu wujudkan brand apparel impianmu.",
    "paths.3.cta": "Mulai bangun brand",
    "paths.3.wa": "Halo Room Production, saya tertarik untuk membangun brand apparel sendiri.",

    // [SECTION 5 — KENAPA KAMI]
    "why.heading": "Kenapa Kami",
    "why.1.title": "Gratis Desain",
    "why.1.desc": "Tim desain kami bantu mewujudkan konsep seragammu sebelum produksi dimulai.",
    "why.2.title": "Harga & Kualitas",
    "why.2.desc": "Kualitas jadi prioritas, dengan harga yang kompetitif untuk setiap proyek.",
    "why.3.title": "Tim Profesional",
    "why.3.desc": isPlaceholder(siteConfig.TAHUN_BERDIRI)
      ? "Dikerjakan tim berpengalaman dengan dukungan mesin produksi modern."
      : `Dikerjakan tim berpengalaman ${siteConfig.TAHUN_BERDIRI} dengan dukungan mesin produksi modern.`,
    "why.4.title": "150+ Pilihan Model & Bahan",
    "why.4.desc": "Bisa disesuaikan dengan kebutuhanmu.",
    "why.5.title": "Garansi Produk",
    "why.5.desc": "Setiap hasil produksi diberikan garansi sesuai ketentuan untuk memastikan kualitas dan kepuasan customer.",
    "why.5.termsLink": "Lihat ketentuan",
    "why.5.modalTitle": "Ketentuan Garansi Produk",
    "why.5.modalClose": "Tutup ketentuan garansi",
    "why.6.title": "Service & Repeat Order",
    "why.6.desc": "Setelah proyek selesai, kamu tetap bisa repeat order di bawah MOQ.",
    "why.7.title": "Peluang Usaha",
    "why.7.desc": "Mulai usaha seragam atau brand apparel tanpa modal produksi lewat program kemitraan kami.",

    // Products
    "prod.title": "Kategori Produk Utama",
    "prod.desc": "Seragam, pakaian untuk brand, dan merchandise. Semua diproduksi di workshop kami di Denpasar.",
    "prod.cta": "Konsultasi sekarang",
    "prod.1.title": "Seragam",
    "prod.1.desc": "Seragam kustom dengan desain fungsional dan bahan yang tahan dipakai harian.",
    "prod.1.items": "Seragam kantor & perusahaan|Kemeja PDL / PDH komunitas|Apron & seragam koki / barista|Kaos polo & kaos acara",
    "prod.1.wa": "Halo Room Production, saya ingin konsultasi produksi seragam.",
    "prod.1.imgAlt": "Kaos polo seragam hijau tua dengan motif kain tenun dan bordir logo",
    "prod.2.title": "Pakaian Brand",
    "prod.2.desc": "Produksi pakaian dengan potongan modern (oversized, boxy, dan lainnya) untuk brand pakaian milikmu.",
    "prod.2.items": "Kaos oversized|Hoodie & crewneck fleece|Kemeja & celana linen|Kemeja kustom & jaket kerja",
    "prod.2.wa": "Halo Room Production, saya ingin konsultasi produksi pakaian brand.",
    "prod.2.imgAlt": "Bagian belakang kaos putih dengan sablon desain Strong in Faith warna pink dan hijau",
    "prod.3.title": "Merchandise & Suvenir",
    "prod.3.desc": "Produk tekstil kustom untuk kebutuhan branding perusahaan, kampus, maupun suvenir acara.",
    "prod.3.items": "Tas kanvas (totebag)|Topi bordir|Tas belanja kustom|Merchandise tekstil lainnya",
    "prod.3.wa": "Halo Room Production, saya ingin konsultasi produksi merchandise.",
    "prod.3.imgAlt": "Kaos ungu dengan sablon logo Fakultas Pariwisata warna kuning di bagian dada",

    // Portfolio
    "port.title": "Hasil Produksi Kami",
    "port.desc": "Beberapa pesanan yang sudah kami kerjakan untuk brand, kampus, komunitas, dan perusahaan.",
    "port.wa": "Halo Room Production, saya tertarik dengan produksi seperti \"{title}\".",
    "port.modal.cta": "Tanya produksi serupa",
    "port.modal.close": "Tutup detail portofolio",
    "port.modal.material": "Bahan",
    "port.modal.quantity": "Jumlah",
    "port.modal.client": "Klien",
    "port.1.title": "Kaos sablon \"Strong in Faith\"",
    "port.1.cat": "Pakaian Brand",
    "port.2.title": "Jaket bordir DPM FTP Universitas Udayana",
    "port.2.cat": "Komunitas",
    "port.3.title": "Kemeja hitam dengan aksen kain tenun",
    "port.3.cat": "Seragam",
    "port.4.title": "Detail bordir logo SATU Team",
    "port.4.cat": "Bordir",
    "port.5.title": "Polo seragam motif tenun dengan bordir logo",
    "port.5.cat": "Seragam",
    "port.6.title": "Kaos sablon Fakultas Pariwisata",
    "port.6.cat": "Merchandise & Suvenir",

    // Trusted By
    "trusted.heading": "Dipercaya oleh",
    "trusted.reviews": "ulasan Google",

    // FAQ
    "faq.title": "Pertanyaan Umum",
    "faq.desc": "Seputar jumlah minimal pemesanan (MOQ), jasa jahit (makloon), program reseller, dan bantuan desain.",
    "faq.1.q": "Berapa jumlah minimal pemesanan (MOQ) untuk produksi?",
    "faq.1.a": isPlaceholder(siteConfig.MOQ_MIN)
      ? ""
      : `Minimum order di Room Production adalah ${siteConfig.MOQ_MIN} pcs per desain/warna, dan ukurannya boleh dicampur sesuai kebutuhanmu.`,
    "faq.2.q": "Apakah Room Production menerima jasa jahit saja (makloon)?",
    "faq.2.a": isPlaceholder(siteConfig.DETAIL_MAKLOON)
      ? "Ya, kami menerima jasa jahit saja atau makloon sesuai permintaan dan spesifikasi desain darimu."
      : `Ya, kami menerima jasa jahit saja atau makloon sesuai permintaan dan spesifikasi desain darimu. Ketentuan makloon: ${siteConfig.DETAIL_MAKLOON}.`,
    "faq.3.q": "Apa syarat untuk menjadi reseller?",
    "faq.3.a": isPlaceholder(siteConfig.SYARAT_RESELLER)
      ? "Kamu cukup mendaftar melalui WhatsApp dan mengirimkan detail pesanan klienmu."
      : `Kamu cukup mendaftar melalui WhatsApp, mengirimkan detail pesanan klienmu, dan mengikuti ketentuan program reseller kami: ${siteConfig.SYARAT_RESELLER}.`,
    "faq.4.q": "Apakah Room Production bisa membantu desain?",
    "faq.4.a": isPlaceholder(siteConfig.DETAIL_BANTUAN_DESAIN)
      ? "Tim desain kami membantu dalam bentuk mockup visual sebelum produksi."
      : `Tim desain kami membantu dalam bentuk mockup visual sebelum produksi. Ketentuan file desain: ${siteConfig.DETAIL_BANTUAN_DESAIN}.`,
    "faq.help.title": "Pertanyaanmu belum terjawab?",
    "faq.help.desc": "Tanyakan langsung soal bahan, ukuran, atau estimasi waktu pengerjaan ke tim kami.",
    "faq.help.btn": "Tanya via WhatsApp",
    "faq.help.wa": "Halo Room Production, saya punya pertanyaan mengenai produksi.",

    // Map & Contact
    "map.title": "Kunjungi Workshop Kami",
    "map.desc": "Datang langsung untuk konsultasi, melihat contoh bahan kain, dan mengecek sampel produksi kami. Buat janji dulu lewat WhatsApp, ya.",
    "map.addr.title": "Alamat Workshop",
    "map.addr.content": siteConfig.address.full.id,
    "map.phone.title": "Telepon / WhatsApp",
    "map.email.title": "E-mail",
    "map.hours.title": "Jam Operasional",
    "map.hours.content": siteConfig.openingHours.display.id,
    "map.frameTitle": "Peta lokasi workshop Room Production di Denpasar",

    // Closing CTA
    "cta.title": "Siap mulai produksi?",
    "cta.desc": "Ceritakan kebutuhan seragam, brand, atau rencana reseller kamu. Tim kami akan bantu dari konsultasi sampai pengiriman.",
    "cta.btn": "Hubungi via WhatsApp",
    "cta.wa": siteConfig.whatsappDefaultMessage.id,

    // Footer
    "foot.desc": "Serahkan proses produksinya ke kami. Kamu cukup fokus ke bagian paling seru dalam bisnis: marketing.",
    "foot.nav": "Navigasi",
    "foot.hq": "Workshop",
    "foot.address": siteConfig.address.full.id,
    "foot.hoursVal": siteConfig.openingHours.display.id,
    "foot.notice": "Kunjungan ke workshop dengan janji temu lewat WhatsApp.",
    "foot.rights": "Room Production. Hak cipta dilindungi.",
    "foot.location": "Denpasar, Bali",
    "foot.instagram": "Instagram Room Production",
    "foot.whatsapp": "WhatsApp Room Production"
  },

  en: {
    // Navbar (order follows page; Process & Why Us combined in nav)
    "nav.paths": "Choose Your Path",
    "nav.portfolio": "Portfolio",
    "nav.processWhy": "Process & Advantages",
    "nav.products": "Services",
    "nav.vision": "About Us",
    "nav.process": "Our Process",
    "nav.whyUs": "Why Choose Us",
    "nav.faq": "FAQ",
    "nav.contact": "Location",
    "nav.cta": "Contact Us",
    "nav.home": "Room Production, back to top",
    "nav.menuOpen": "Open menu",
    "nav.menuClose": "Close menu",
    "nav.langGroup": "Choose language",
    "nav.langId": "Bahasa Indonesia",
    "nav.langEn": "English",

    // Hero trust strip
    "hero.strip.1": "Free design",
    "hero.strip.2": "150+ models & fabrics",
    "hero.strip.3": "Nationwide shipping",

    // [SECTION 1 — HERO]
    "hero.title": "ROOM PRODUCTION",
    "hero.subtitle": "YOUR PRODUCTION PARTNER",
    "hero.location": "Denpasar, Bali",
    "hero.desc": "We help you produce your uniforms, open up apparel business opportunities, and build your own brand through a production partner you can rely on.",
    "hero.cta.primary": "Chat on WhatsApp",
    "hero.cta.secondary": "See Our Process",
    "hero.imgAlt": "Black uniform shirt with a woven fabric panel across the shoulders, displayed in front of the Room Production garment rack",

    // [SECTION — ABOUT US]
    "vision.sectionTitle": "About Us",
    "vision.heading": "One Stop Garment Solution",
    "vision.p1": "Room Production is here to produce your business uniforms, turn your network into business opportunities, and bring your own apparel brand to life.",
    "vision.p2": "Leave the production process to us. You just focus on marketing.",
    "vision.tagline": "Let's grow together and make your dream come true.",
    "vision.imgAlt": "Close-up of a colourful embroidered logo on a dark green uniform, next to an iron during finishing",

    // [SECTION 3 — ALUR PRODUKSI]
    "process.heading": "Our Process",
    "process.step": "Phase",
    "process.1.title": "Idea Discovery & Consultation",
    "process.1.desc": "Free discussion on product concept, fabric options, and design.",
    "process.2.title": "Visual Design",
    "process.2.desc": "Visual mockups complete with size, screen printing, and embroidery details before production.",
    "process.3.title": "Production",
    "process.3.desc": "Fabric cutting, sewing, and screen printing/embroidery according to the agreed work order and deadline.",
    "process.4.title": "Quality Control",
    "process.4.desc": "Every product is inspected to meet our quality standards before reaching your hands.",
    "process.5.title": "Delivery",
    "process.5.desc": "Shipping across Indonesia, free for the Bali area.",

    // [SECTION 4 — CHOOSE YOUR PATH]
    "paths.heading": "Choose Your Path",
    "paths.1.label": "Make Your Uniform",
    "paths.1.tagline": "Your Business. Your Identity.",
    "paths.1.desc": "Uniform production for hotels, villas, restaurants, cafés, companies, construction, hospitals, universities, communities, and sports clubs.",
    "paths.1.cta": "Order uniforms",
    "paths.1.wa": "Hello Room Production, I would like to order uniforms.",
    "paths.2.label": "Grow With Us",
    "paths.2.tagline": "Turn Your Network Into Opportunity",
    "paths.2.desc": "Start an apparel business without risk through our reseller program. You offer uniform-making services to your network, and we handle the production.",
    "paths.2.cta": "Become a reseller",
    "paths.2.wa": "Hello Room Production, I am interested in becoming a reseller.",
    "paths.3.label": "Build Your Own Brand",
    "paths.3.tagline": "Your Dream Brand, Produced by Us",
    "paths.3.desc": "From concept and material selection to sampling and production, we help bring your dream apparel brand to life.",
    "paths.3.cta": "Start your brand",
    "paths.3.wa": "Hello Room Production, I am interested in building my own apparel brand.",

    // [SECTION 5 — WHY CHOOSE US]
    "why.heading": "Why Choose Us",
    "why.1.title": "Free Design",
    "why.1.desc": "Our design team helps bring your uniform concept to life before production begins.",
    "why.2.title": "Price & Quality",
    "why.2.desc": "Quality comes first, with competitive pricing for every project.",
    "why.3.title": "Professional Team",
    "why.3.desc": isPlaceholder(siteConfig.TAHUN_BERDIRI)
      ? "Handled by an experienced team, supported by modern production machinery."
      : `Handled by a team with ${siteConfig.TAHUN_BERDIRI} of experience, supported by modern production machinery.`,
    "why.4.title": "150+ Model & Fabric Options",
    "why.4.desc": "Customizable to match your needs.",
    "why.5.title": "Product Warranty",
    "why.5.desc": "Every finished production comes with a warranty according to our terms to ensure quality and customer satisfaction.",
    "why.5.termsLink": "View terms",
    "why.5.modalTitle": "Product Warranty Terms",
    "why.5.modalClose": "Close warranty terms",
    "why.6.title": "Service & Repeat Order",
    "why.6.desc": "After your project is completed, you can still place repeat orders below the MOQ.",
    "why.7.title": "Business Opportunity",
    "why.7.desc": "Start a uniform or apparel brand business with zero production capital through our partnership program.",

    // Products
    "prod.title": "Main Product Categories",
    "prod.desc": "Uniforms, apparel for brands, and merchandise. All produced in our workshop in Denpasar.",
    "prod.cta": "Consult now",
    "prod.1.title": "Uniforms",
    "prod.1.desc": "Custom uniforms with functional design and fabrics made for daily wear.",
    "prod.1.items": "Office & company uniforms|Community PDL / PDH shirts|Aprons & barista / cook wear|Polo shirts & event tees",
    "prod.1.wa": "Hello Room Production, I would like to consult about uniform production.",
    "prod.1.imgAlt": "Dark green uniform polo shirt with woven fabric pattern and logo embroidery",
    "prod.2.title": "Brand Apparel",
    "prod.2.desc": "Clothing production with modern cuts (oversized, boxy, and more) for your clothing brand.",
    "prod.2.items": "Oversized tees|Fleece hoodies & crewnecks|Linen shirts & pants|Custom shirts & utility jackets",
    "prod.2.wa": "Hello Room Production, I would like to consult about brand apparel production.",
    "prod.2.imgAlt": "Back of a white T-shirt screen printed with a pink and green Strong in Faith design",
    "prod.3.title": "Merchandise",
    "prod.3.desc": "Custom textile products for company and campus branding or event souvenirs.",
    "prod.3.items": "Canvas tote bags|Embroidered caps (cap / bucket hat)|Custom shopping bags|Other textile merchandise",
    "prod.3.wa": "Hello Room Production, I would like to consult about merchandise production.",
    "prod.3.imgAlt": "Purple T-shirt with a yellow Faculty of Tourism logo printed on the chest",

    // Portfolio
    "port.title": "Our Work",
    "port.desc": "A few orders we have produced for brands, campuses, communities, and companies.",
    "port.wa": "Hello Room Production, I am interested in an order like \"{title}\".",
    "port.modal.cta": "Ask about similar production",
    "port.modal.close": "Close portfolio details",
    "port.modal.material": "Material",
    "port.modal.quantity": "Quantity",
    "port.modal.client": "Client",
    "port.1.title": "\"Strong in Faith\" screen-printed tee",
    "port.1.cat": "Brand Apparel",
    "port.2.title": "Embroidered jacket for DPM FTP Universitas Udayana",
    "port.2.cat": "Community",
    "port.3.title": "Black shirt with woven fabric panel",
    "port.3.cat": "Uniform",
    "port.4.title": "SATU Team logo embroidery detail",
    "port.4.cat": "Embroidery",
    "port.5.title": "Woven-pattern uniform polo with embroidered logo",
    "port.5.cat": "Uniform",
    "port.6.title": "Faculty of Tourism screen-printed tee",
    "port.6.cat": "Merchandise",

    // Trusted By
    "trusted.heading": "Trusted by",
    "trusted.reviews": "Google reviews",

    // FAQ
    "faq.title": "Frequently Asked Questions",
    "faq.desc": "About MOQ, sewing-only (CMT) services, the reseller program, and design help.",
    "faq.1.q": "What is the minimum order quantity (MOQ)?",
    "faq.1.a": isPlaceholder(siteConfig.MOQ_MIN)
      ? ""
      : `The minimum order at Room Production is ${siteConfig.MOQ_MIN} pcs per design/colour, and you can mix sizes as you need.`,
    "faq.2.q": "Do you accept sewing-only (CMT) jobs?",
    "faq.2.a": isPlaceholder(siteConfig.DETAIL_MAKLOON)
      ? "Yes, we accept sewing-only or CMT work based on your request and design specifications."
      : `Yes, we accept sewing-only or CMT work based on your request and design specifications. CMT terms: ${siteConfig.DETAIL_MAKLOON}.`,
    "faq.3.q": "What do I need to become a reseller?",
    "faq.3.a": isPlaceholder(siteConfig.SYARAT_RESELLER)
      ? "Simply register via WhatsApp and send your client's order details."
      : `Simply register via WhatsApp, send your client's order details, and follow our reseller program terms: ${siteConfig.SYARAT_RESELLER}.`,
    "faq.4.q": "Can Room Production help with design?",
    "faq.4.a": isPlaceholder(siteConfig.DETAIL_BANTUAN_DESAIN)
      ? "Our design team helps with visual mockups before production."
      : `Our design team helps with visual mockups before production. Design file guidelines: ${siteConfig.DETAIL_BANTUAN_DESAIN}.`,
    "faq.help.title": "Still have a question?",
    "faq.help.desc": "Ask our team directly about fabrics, sizing, or production time.",
    "faq.help.btn": "Ask on WhatsApp",
    "faq.help.wa": "Hello Room Production, I have a question about production.",

    // Map & Contact
    "map.title": "Visit Our Workshop",
    "map.desc": "Drop by to consult in person, see fabric samples, and check our production samples. Please book a visit on WhatsApp first.",
    "map.addr.title": "Workshop Address",
    "map.addr.content": siteConfig.address.full.en,
    "map.phone.title": "Phone / WhatsApp",
    "map.email.title": "E-mail",
    "map.hours.title": "Opening Hours",
    "map.hours.content": siteConfig.openingHours.display.en,
    "map.frameTitle": "Map of the Room Production workshop in Denpasar",

    // Closing CTA
    "cta.title": "Ready to start production?",
    "cta.desc": "Tell us about your uniform, brand, or reseller plans. Our team will help you from consultation to delivery.",
    "cta.btn": "Chat on WhatsApp",
    "cta.wa": siteConfig.whatsappDefaultMessage.en,

    // Footer
    "foot.desc": "Leave the production process to us. You just focus on the most exciting part of business: marketing.",
    "foot.nav": "Navigation",
    "foot.hq": "Workshop",
    "foot.address": siteConfig.address.full.en,
    "foot.hoursVal": siteConfig.openingHours.display.en,
    "foot.notice": "Workshop visits by appointment via WhatsApp.",
    "foot.rights": "Room Production. All rights reserved.",
    "foot.location": "Denpasar, Bali",
    "foot.instagram": "Room Production on Instagram",
    "foot.whatsapp": "Room Production on WhatsApp"
  }
};
