"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArticleForm, Product } from "@/components/admin/article-form"

export default function EditArticlePage() {
  const { id } = useParams()
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch("/api/products")
        const products: Product[] = await res.json()
        const found = products.find((p) => p.id === Number(id))
        
        if (found) {
          setProduct(found)
        } else {
          router.push("/admin/articles")
        }
      } catch (error) {
        console.error("Failed to load product", error)
      } finally {
        setLoading(false)
      }
    }
    
    if (id) {
      fetchProduct()
    }
  }, [id, router])

  if (loading) {
    return <div className="p-8 text-center text-muted-foreground">Chargement de l'article...</div>
  }

  if (!product) return null

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-serif text-foreground tracking-wide">Modifier l'Article</h1>
        <p className="text-sm text-muted-foreground mt-1">Mettez à jour les informations de: {product.name.fr}</p>
      </div>
      <ArticleForm initialData={product} />
    </div>
  )
}
