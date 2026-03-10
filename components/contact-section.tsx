"use client"

import { useLanguage } from "@/lib/language-context"
import { useInView } from "@/hooks/use-in-view"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail } from "lucide-react"

export function ContactSection() {
  const { t } = useLanguage()
  const { ref, isInView } = useInView({ threshold: 0.1 })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
  }

  return (
    <section id="contact" className="py-32 md:py-48 bg-background relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div ref={ref} className="container mx-auto px-6">
        <div
          className={`text-center mb-24 transition-all duration-1000 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-secondary-foreground/60 text-xs sm:text-sm tracking-[0.4em] uppercase font-medium mb-6 block">
            Nous Contacter
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-foreground font-serif tracking-tight mb-6">
            {t("contact.title")}
          </h2>
          <p className="text-secondary-foreground/80 text-lg font-light max-w-2xl mx-auto">
            {t("contact.subtitle")}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div
            className={`transition-all duration-1000 delay-200 ease-out ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="space-y-12">
              <div className="flex gap-6 items-start group">
                <div className="flex-shrink-0 mt-1">
                  <MapPin className="w-6 h-6 text-primary/70 group-hover:text-primary transition-colors" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-base text-xs tracking-[0.2em] uppercase text-foreground mb-3 font-medium">Adresse</h3>
                  <p className="text-secondary-foreground/80 font-light leading-relaxed text-lg">{t("contact.address")}</p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="flex-shrink-0 mt-1">
                  <Phone className="w-6 h-6 text-primary/70 group-hover:text-primary transition-colors" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-base text-xs tracking-[0.2em] uppercase text-foreground mb-3 font-medium">Téléphone</h3>
                  <p className="text-secondary-foreground/80 font-light leading-relaxed text-lg">{t("contact.phone")}</p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="flex-shrink-0 mt-1">
                  <Mail className="w-6 h-6 text-primary/70 group-hover:text-primary transition-colors" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-base text-xs tracking-[0.2em] uppercase text-foreground mb-3 font-medium">Email</h3>
                  <p className="text-secondary-foreground/80 font-light leading-relaxed text-lg tracking-wide hover:text-primary transition-colors cursor-pointer">
                    contact@ngalu-men.mr
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className={`space-y-8 transition-all duration-1000 delay-400 ease-out ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="space-y-6 flex flex-col items-start w-full">
              <div className="w-full relative group">
                <Input
                  id="name"
                  type="text"
                  required
                  placeholder={t("contact.name")}
                  className="bg-transparent border-0 border-b border-border/60 rounded-none px-0 py-4 focus-visible:ring-0 focus-visible:border-primary text-foreground placeholder:text-muted-foreground/50 transition-colors w-full"
                />
              </div>

              <div className="w-full relative group">
                <Input
                  id="email"
                  type="email"
                  required
                  placeholder={t("contact.email")}
                  className="bg-transparent border-0 border-b border-border/60 rounded-none px-0 py-4 focus-visible:ring-0 focus-visible:border-primary text-foreground placeholder:text-muted-foreground/50 transition-colors w-full"
                />
              </div>

              <div className="w-full relative group">
                <Input
                  id="subject"
                  type="text"
                  required
                  placeholder={t("contact.subject")}
                  className="bg-transparent border-0 border-b border-border/60 rounded-none px-0 py-4 focus-visible:ring-0 focus-visible:border-primary text-foreground placeholder:text-muted-foreground/50 transition-colors w-full"
                />
              </div>

              <div className="w-full relative group pt-2">
                <Textarea
                  id="message"
                  rows={4}
                  required
                  placeholder={t("contact.message")}
                  className="bg-transparent border-0 border-b border-border/60 rounded-none px-0 py-4 focus-visible:ring-0 focus-visible:border-primary text-foreground placeholder:text-muted-foreground/50 resize-none transition-colors w-full"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full md:w-auto bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.02] px-12 py-7 rounded-none tracking-[0.2em] uppercase text-sm transition-all duration-300 shadow-md hover:shadow-xl"
            >
              {t("contact.send")}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
