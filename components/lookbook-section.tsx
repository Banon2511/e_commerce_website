"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { useInView } from "@/hooks/use-in-view"

const lookbookImages = [
  { src: "/images/lookbook-1.jpg", alt: "Lookbook 1", span: "md:col-span-2 md:row-span-2", aspect: "aspect-[4/5] md:aspect-auto md:h-full" },
  { src: "/images/lookbook-2.jpg", alt: "Lookbook 2", span: "md:col-span-1 md:row-span-1", aspect: "aspect-[4/5]" },
  { src: "/images/lookbook-3.jpg", alt: "Lookbook 3", span: "md:col-span-1 md:row-span-1", aspect: "aspect-[4/5]" },
  { src: "/images/lookbook-4.jpg", alt: "Lookbook 4", span: "md:col-span-3", aspect: "aspect-[21/9]" },
]

export function LookbookSection() {
  const { t } = useLanguage()
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="lookbook" className="py-24 md:py-40 bg-card relative">
      <div ref={ref} className="container mx-auto px-6 max-w-7xl">
        <div
          className={`text-center mb-20 transition-all duration-1000 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-secondary-foreground/60 text-xs sm:text-sm tracking-[0.4em] uppercase font-medium mb-4 block">
            Éditorial
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl text-foreground font-serif tracking-tight mb-6">
            {t("lookbook.title")}
          </h2>
          <p className="text-secondary-foreground/80 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto">
            {t("lookbook.subtitle")}
          </p>
        </div>

        {/* Asymmetric Luxury Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 auto-rows-[300px] md:auto-rows-[400px]">
          {lookbookImages.map((image, index) => (
            <div
              key={image.src}
              className={`relative overflow-hidden group ${image.span} transition-all duration-1000 ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: `${(index + 1) * 200}ms` }}
            >
              <div className={`relative w-full h-full ${image.aspect} overflow-hidden bg-muted`}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
