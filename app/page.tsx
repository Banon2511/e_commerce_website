"use client"

import { LanguageProvider } from "@/lib/language-context"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ShopSection } from "@/components/shop-section"
import { LookbookSection } from "@/components/lookbook-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <LanguageProvider>
      <main className="min-h-screen">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <ShopSection />
        <LookbookSection />
        <ContactSection />
        <Footer />
      </main>
    </LanguageProvider>
  )
}
