"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { Instagram, Facebook, MessageCircle } from "lucide-react"
import Link from "next/link"

export function Footer() {
  const { t } = useLanguage()

  const navLinks = [
    { href: "#about", label: t("nav.about") },
    { href: "#shop", label: t("nav.shop") },
    { href: "#lookbook", label: t("nav.lookbook") },
    { href: "#contact", label: t("nav.contact") },
  ]

  const socialLinks = [
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: MessageCircle, href: "https://wa.me", label: "WhatsApp" },
  ]

  return (
    <footer className="bg-foreground text-background py-20 md:py-32">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-12 gap-16 md:gap-8 items-start mb-24">
          
          {/* Logo & Brand */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <Link href="/" className="mb-6 block group">
              <span className="text-3xl font-serif tracking-widest uppercase transition-colors duration-300 text-white group-hover:text-primary">
                Ngalu-men
              </span>
            </Link>
            <p className="text-background/60 text-sm tracking-[0.2em] uppercase font-light leading-relaxed max-w-xs">
              Luxury Mauritanian Fashion
              <br />
              <span className="block mt-2 opacity-70">Made in Mauritania</span>
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4 flex flex-col items-center">
            <h3 className="text-xs uppercase tracking-[0.3em] font-medium text-background/50 mb-8">Navigation</h3>
            <nav className="flex flex-col items-center gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-background/80 hover:text-white transition-colors text-sm tracking-widest uppercase relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full group-hover:left-0" />
                </a>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div className="md:col-span-4 flex flex-col items-center md:items-end">
            <h3 className="text-xs uppercase tracking-[0.3em] font-medium text-background/50 mb-8">{t("footer.followUs")}</h3>
            <div className="flex gap-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border border-background/20 flex items-center justify-center hover:bg-background hover:text-foreground hover:scale-110 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" strokeWidth={1.5} />
                </a>
              ))}
            </div>
            <Link
              href="/admin"
              className="text-xs text-background/50 hover:text-primary transition-colors mt-8 block"
            >
              Administration
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/40 text-xs tracking-widest uppercase">
            © {new Date().getFullYear()} Ngalu-men.
          </p>
          <p className="text-background/40 text-xs tracking-widest uppercase">
            {t("footer.rights")}.
          </p>
        </div>
      </div>
    </footer>
  )
}
