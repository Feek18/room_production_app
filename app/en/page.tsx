import type { Metadata } from "next";
import Home from "../page";

export const metadata: Metadata = {
  alternates: {
    canonical: "/en",
    languages: {
      "id-ID": "/",
      "en-US": "/en",
      "x-default": "/",
    },
  },
  openGraph: {
    locale: "en_US",
    url: "/en",
  },
};

export default Home;
