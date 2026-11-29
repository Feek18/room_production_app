export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role?: string;
}

export interface ClientLogoItem {
  id: string;
  name: string;
  image: string;
  alt: string;
}

export interface GoogleRatingInfo {
  score: string;
  reviewCount: string;
  url?: string;
}

export interface TrustedSectionData {
  testimonials: TestimonialItem[];
  clientLogos: ClientLogoItem[];
  googleRating: GoogleRatingInfo | null;
}

/**
 * Data untuk section "Dipercaya oleh".
 * Dikosongkan secara default agar tidak menampilkan data palsu.
 * Section atau masing-masing blok akan otomatis tampil begitu datanya diisi.
 */
export const trustedData: TrustedSectionData = {
  testimonials: [],
  clientLogos: [],
  googleRating: null,
};
