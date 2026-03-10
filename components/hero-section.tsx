"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const { t } = useLanguage()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image Container */}
      <div className="absolute inset-0 transition-transform duration-[20s] ease-out scale-105 hover:scale-110">
        <Image
          src="/images/hero.jpg"
          alt="Ngalu-men Architecture Collection"
          fill
          className="object-cover object-center opacity-80"
          priority
          sizes="100vw"
        />
        {/* Refined gradient overlay for better text readability and premium feel */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 w-full max-w-5xl mx-auto flex flex-col items-center justify-center mt-20">
        
        <div className="relative mb-6">
          <div
            className={`relative inline-flex flex-col items-center transition-all duration-1000 delay-300 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            }`}
          >
            {/* Elegant Stylized Hanger SVG */}
            <div className="absolute -top-15 -right-8 md:-top-16 md:-right-16 lg:-top-20 lg:-right-20 w-32 h-32 md:w-48 md:h-48 text-white drop-shadow-md z-10 pointer-events-none transform rotate-12">
              <svg 
                viewBox="0 0 120 100"
                fill="none"
                stroke="currentColor"
                className="w-full h-full"
              >
                {/* Hook Dot */}
                <circle cx="68" cy="28" r="2.5" fill="currentColor" stroke="none" />
                {/* Wire Path */}
                <path 
                  d="M 68 28 
                     C 80 15, 60 5, 53 20 
                     C 48 30, 52 38, 55 42 
                     C 35 44, 15 55, 5 70 
                     L 105 70 
                     C 95 55, 75 44, 55 42" 
                  strokeWidth="1.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
              </svg>
            </div>

            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white font-serif tracking-tight z-0">
              Ngalu-men
            </h1>
          </div>
        </div>

        <div className="overflow-hidden mb-12">
          <p
            className={`text-white/80 text-xs sm:text-sm tracking-[0.4em] uppercase font-medium transition-all duration-1000 delay-500 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
          >
            {t("hero.madeIn")}
          </p>
        </div>


        <div className="overflow-hidden mb-12 max-w-2xl hidden md:block">
          <p
            className={`text-lg sm:text-xl md:text-2xl text-white/90 font-light leading-relaxed text-balance transition-all duration-1000 delay-500 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
          >
            {t("hero.tagline")}
          </p>
        </div>

        <div
          className={`transition-all duration-1000 delay-700 ease-out ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <Button
            asChild
            size="lg"
            className="rounded-none bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-black hover:scale-105 transition-all duration-300 px-8 py-7 h-auto text-sm tracking-[0.2em] uppercase"
          >
            <a href="#shop">{t("hero.cta")}</a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className={`absolute bottom-12 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 flex flex-col items-center gap-2 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <span className="text-white/50 text-[10px] uppercase tracking-widest font-medium">Scroll</span>
        <div className="animate-bounce">
          <ChevronDown className="text-white/50 w-5 h-5" strokeWidth={1.5} />
        </div>
      </div>
    </section>
  )
}
