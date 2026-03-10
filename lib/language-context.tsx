"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Language = "fr" | "ar"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  isRTL: boolean
}

const translations: Record<Language, Record<string, string>> = {
  fr: {
    // Navigation
    "nav.about": "À Propos",
    "nav.shop": "Boutique",
    "nav.lookbook": "Lookbook",
    "nav.contact": "Contact",
    
    // Hero
    "hero.tagline": "L'élégance du désert, tissée à la main",
    "hero.cta": "Découvrir la Collection",
    "hero.madeIn": "Fabriqué en Mauritanie",
    
    // About
    "about.title": "Notre Histoire",
    "about.description": "Ngalu-men célèbre l'héritage mauritanien à travers des créations contemporaines. Chaque pièce est le fruit d'un savoir-faire ancestral, transmis de génération en génération dans les ateliers de Nouakchott.",
    "about.value1.title": "Authenticité",
    "about.value1.desc": "Des tissus traditionnels sélectionnés avec soin",
    "about.value2.title": "Artisanat",
    "about.value2.desc": "Confectionné à la main par des artisans locaux",
    "about.value3.title": "Élégance",
    "about.value3.desc": "Un style intemporel qui transcende les modes",
    
    // Shop
    "shop.title": "Collection",
    "shop.all": "Tous",
    "shop.women": "Femme",
    "shop.men": "Homme",
    "shop.children": "Enfant",
    "shop.viewProduct": "Voir le produit",
    
    // Lookbook
    "lookbook.title": "Lookbook",
    "lookbook.subtitle": "Saison Printemps-Été 2026",
    
    // Contact
    "contact.title": "Contactez-nous",
    "contact.subtitle": "Nous serions ravis d'entendre parler de vous",
    "contact.name": "Nom",
    "contact.email": "Email",
    "contact.subject": "Sujet",
    "contact.message": "Message",
    "contact.send": "Envoyer",
    "contact.address": "Nouakchott, Mauritanie",
    "contact.phone": "+222 XX XX XX XX",
    
    // Footer
    "footer.rights": "Tous droits réservés",
    "footer.followUs": "Suivez-nous",
  },
  ar: {
    // Navigation
    "nav.about": "من نحن",
    "nav.shop": "المتجر",
    "nav.lookbook": "ألبوم الصور",
    "nav.contact": "اتصل بنا",
    
    // Hero
    "hero.tagline": "أناقة الصحراء، منسوجة يدوياً",
    "hero.cta": "اكتشف المجموعة",
    "hero.madeIn": "صُنع في موريتانيا",
    
    // About
    "about.title": "قصتنا",
    "about.description": "نغالو-من تحتفي بالتراث الموريتاني من خلال إبداعات معاصرة. كل قطعة هي ثمرة حرفية عريقة، تنتقل من جيل إلى جيل في ورش نواكشوط.",
    "about.value1.title": "الأصالة",
    "about.value1.desc": "أقمشة تقليدية مختارة بعناية",
    "about.value2.title": "الحرفية",
    "about.value2.desc": "مصنوعة يدوياً من قبل حرفيين محليين",
    "about.value3.title": "الأناقة",
    "about.value3.desc": "أسلوب خالد يتجاوز الموضة",
    
    // Shop
    "shop.title": "المجموعة",
    "shop.all": "الكل",
    "shop.women": "نساء",
    "shop.men": "رجال",
    "shop.children": "أطفال",
    "shop.viewProduct": "عرض المنتج",
    
    // Lookbook
    "lookbook.title": "ألبوم الصور",
    "lookbook.subtitle": "موسم ربيع-صيف ٢٠٢٦",
    
    // Contact
    "contact.title": "اتصل بنا",
    "contact.subtitle": "يسعدنا أن نسمع منك",
    "contact.name": "الاسم",
    "contact.email": "البريد الإلكتروني",
    "contact.subject": "الموضوع",
    "contact.message": "الرسالة",
    "contact.send": "إرسال",
    "contact.address": "نواكشوط، موريتانيا",
    "contact.phone": "+222 XX XX XX XX",
    
    // Footer
    "footer.rights": "جميع الحقوق محفوظة",
    "footer.followUs": "تابعنا",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("fr")

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  const isRTL = language === "ar"

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      <div dir={isRTL ? "rtl" : "ltr"} className={isRTL ? "font-arabic" : "font-serif"}>
        {children}
      </div>
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
