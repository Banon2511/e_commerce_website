"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Navbar() {
  const { language, setLanguage, t } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#about", label: t("nav.about") },
    { href: "#shop", label: t("nav.shop") },
    { href: "#lookbook", label: t("nav.lookbook") },
    { href: "#contact", label: t("nav.contact") },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 will-change-transform ${
        isScrolled
          ? "py-3"
          : "py-6 bg-gradient-to-b from-black/20 to-transparent"
      }`}
    >
      <div className={`absolute inset-0 transition-opacity duration-500 ${isScrolled ? 'opacity-100 glass' : 'opacity-0'}`} />
      
      <nav className="container relative mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="relative z-10 block group">
          <span className={`text-2xl md:text-3xl font-serif tracking-widest uppercase transition-colors duration-300 ${isScrolled ? 'text-primary' : 'text-white drop-shadow-md'}`}>
            Ngalu-men
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm uppercase tracking-widest relative overflow-hidden group py-2
                  ${isScrolled ? 'text-foreground/80 hover:text-primary' : 'text-white/90 hover:text-white drop-shadow-sm'}
                  transition-colors duration-300`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-0 w-full h-[1px] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ${isScrolled ? 'bg-primary' : 'bg-white'}`} />
              </a>
            ))}
          </div>
          
          <div className="w-px h-4 bg-border/50 mx-2" />
          
          <button
            onClick={() => setLanguage(language === "fr" ? "ar" : "fr")}
            className={`text-xs uppercase tracking-widest font-medium transition-colors duration-300
              ${isScrolled ? 'text-foreground/70 hover:text-primary' : 'text-white/80 hover:text-white drop-shadow-sm'}`}
          >
            {language === "fr" ? "AR" : "FR"}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`md:hidden relative z-50 p-2 -mr-2 transition-colors duration-300 ${
            isMobileMenuOpen || isScrolled ? "text-primary" : "text-white"
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 bg-background/95 backdrop-blur-xl md:hidden transition-all duration-500 ease-in-out ${
            isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        >
          <div className="flex flex-col items-center justify-center h-full gap-8 p-6">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-foreground text-3xl font-serif tracking-widest uppercase hover:text-primary transition-all duration-500 transform ${
                  isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${i * 100 + 100}ms` }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className={`mt-8 transition-all duration-500 transform ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`} style={{ transitionDelay: '500ms' }}>
              <Button
                variant="outline"
                className="rounded-full px-8 tracking-widest uppercase border-primary/20 hover:border-primary"
                onClick={() => {
                  setLanguage(language === "fr" ? "ar" : "fr")
                  setIsMobileMenuOpen(false)
                }}
              >
                {language === "fr" ? "العربية" : "Français"}
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
