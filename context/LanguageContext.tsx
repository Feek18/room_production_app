"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { content, Language } from "@/data/content";

export type { Language };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const isEnRoute = pathname === "/en" || pathname.startsWith("/en/");

  const [language, setLanguageState] = useState<Language>(isEnRoute ? "en" : "id");

  useEffect(() => {
    if (isEnRoute) {
      setLanguageState("en");
      return;
    }

    const savedLang = localStorage.getItem("lang") as Language | null;
    if (savedLang === "en" || savedLang === "id") {
      setLanguageState(savedLang);
    } else {
      setLanguageState("id");
    }
  }, [isEnRoute]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem("lang", lang);
    } catch {
      // Ignore localStorage access issues in restricted modes
    }

    if (lang === "en" && !isEnRoute) {
      router.push("/en");
    } else if (lang === "id" && isEnRoute) {
      router.push("/");
    }
  };

  const t = (key: string): string => {
    const translationSet = content[language];
    return translationSet?.[key] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
