import { useState, useEffect } from "react"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { useInView } from "@/hooks/use-in-view"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

export type Product = {
  id: number
  name: { fr: string; ar: string }
  price: number
  category: "women" | "men" | "children"
  image: string
  status: "available" | "out_of_stock"
}

type Category = "all" | "women" | "men" | "children"

export function ShopSection() {
  const { t, language } = useLanguage()
  const { ref, isInView } = useInView({ threshold: 0.1 })
  const { toast } = useToast()
  const [activeCategory, setActiveCategory] = useState<Category>("all")
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("/api/products")
        const data = await response.json()
        setProducts(data)
      } catch (error) {
        console.error("Failed to load products", error)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const categories: { key: Category; label: string }[] = [
    { key: "all", label: t("shop.all") },
    { key: "women", label: t("shop.women") },
    { key: "men", label: t("shop.men") },
    { key: "children", label: t("shop.children") },
  ]

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat(language === "ar" ? "ar-MR" : "fr-MR").format(price) + " MRU"
  }

  const handleCompleteCollectionClick = () => {
    toast({
      title: language === "ar" ? "قريباً" : "Bientôt disponible",
      description: language === "ar" 
        ? "ستتوفر المجموعة الكاملة قريباً جداً." 
        : "Notre catalogue complet sera mis en ligne très prochainement.",
    })
  }

  return (
    <section id="shop" className="py-32 md:py-48 bg-background relative">
      <div ref={ref} className="container mx-auto px-6 max-w-7xl">
        <div
          className={`text-center mb-24 transition-all duration-1000 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-secondary-foreground/60 text-xs sm:text-sm tracking-[0.4em] uppercase font-medium mb-4 block">
            Collections
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-foreground font-serif tracking-tight mb-12">
            {t("shop.title")}
          </h2>

          {/* Elegant Category Filters */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setActiveCategory(category.key)}
                className={`text-sm tracking-[0.2em] uppercase transition-all duration-300 relative py-2 ${
                  activeCategory === category.key
                    ? "text-primary font-medium"
                    : "text-foreground/50 hover:text-foreground"
                }`}
              >
                {category.label}
                {activeCategory === category.key && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-primary animate-in fade-in slide-in-from-left-4 duration-300" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-24">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className={`group cursor-pointer transition-all duration-1000 ease-out ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
                } ${product.status === "out_of_stock" ? "opacity-75" : ""}`}
                style={{ transitionDelay: `${(index % 3 + 1) * 150}ms` }}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-6">
                  <Image
                    src={product.image}
                    alt={product.name[language] || product.name.fr}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={`object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105 ${
                      product.status === "out_of_stock" ? "grayscale" : ""
                    }`}
                  />
                  
                  {/* Out of stock badge */}
                  {product.status === "out_of_stock" && (
                    <div className="absolute top-4 right-4 bg-destructive text-destructive-foreground px-4 py-1 text-xs tracking-widest uppercase z-10 font-bold">
                      {language === "ar" ? "نفذت الكمية" : "En rupture"}
                    </div>
                  )}

                  {/* Refined Hover Overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                    <span
                      className="bg-white/90 text-black px-8 py-4 text-xs tracking-[0.2em] uppercase transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 ease-out"
                    >
                      {product.status === "out_of_stock" ? (language === "ar" ? "نفذت الكمية" : "Rupture de stock") : t("shop.viewProduct")}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-center text-center">
                  <h3 className={`text-lg text-foreground font-serif tracking-wide mb-2 transition-colors ${
                    product.status === "out_of_stock" ? "" : "group-hover:text-primary"
                  }`}>
                     {product.name[language] || product.name.fr}
                  </h3>
                  <p className="text-secondary-foreground/70 text-sm tracking-widest">{formatPrice(product.price)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="mt-24 text-center">
             <Button
                variant="outline"
                className="rounded-none border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground px-12 py-8 text-sm tracking-[0.2em] uppercase transition-all duration-300"
                onClick={handleCompleteCollectionClick}
              >
                View Complete Collection
            </Button>
        </div>
      </div>
    </section>
  )
}
