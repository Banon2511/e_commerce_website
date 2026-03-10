"use client"

import { useLanguage } from "@/lib/language-context"
import { useInView } from "@/hooks/use-in-view"
import { Sparkles, Hand, Crown } from "lucide-react"

export function AboutSection() {
  const { t } = useLanguage()
  const { ref, isInView } = useInView({ threshold: 0.2 })

  const values = [
    {
      icon: Sparkles,
      title: t("about.value1.title"),
      description: t("about.value1.desc"),
    },
    {
      icon: Hand,
      title: t("about.value2.title"),
      description: t("about.value2.desc"),
    },
    {
      icon: Crown,
      title: t("about.value3.title"),
      description: t("about.value3.desc"),
    },
  ]

  return (
    <section id="about" className="py-32 md:py-48 bg-muted relative">
      <div ref={ref} className="container mx-auto px-6 max-w-6xl">
        <div
          className={`max-w-3xl mx-auto text-center mb-32 transition-all duration-1000 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-secondary-foreground/60 text-xs sm:text-sm tracking-[0.4em] uppercase font-medium mb-6 block">
            Notre Héritage
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-foreground font-serif tracking-tight mb-12">
            {t("about.title")}
          </h2>
          <div className="w-12 h-[1px] bg-primary mx-auto mb-12" />
          <p className="text-lg md:text-xl text-secondary-foreground/80 leading-relaxed font-light text-balance">
            {t("about.description")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-16 md:gap-12 lg:gap-24">
          {values.map((value, index) => (
            <div
              key={value.title}
              className={`text-center flex flex-col items-center transition-all duration-1000 ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
              }`}
              style={{ transitionDelay: `${(index + 1) * 200}ms` }}
            >
              <div className="flex items-center justify-center w-20 h-20 rounded-full border border-primary/20 bg-background mb-8 group-hover:scale-110 transition-transform duration-500">
                <value.icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl text-foreground font-serif tracking-wide mb-4">
                {value.title}
              </h3>
              <p className="text-secondary-foreground/70 leading-relaxed font-light text-sm">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
