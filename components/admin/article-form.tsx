"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export type Product = {
  id?: number
  name: { fr: string; ar: string }
  price: number
  category: "women" | "men" | "children"
  image: string
  status: "available" | "out_of_stock"
}

interface ArticleFormProps {
  initialData?: Product
}

export function ArticleForm({ initialData }: ArticleFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<Product>(
    initialData || {
      name: { fr: "", ar: "" },
      price: 0,
      category: "women",
      image: "/images/placeholder.jpg",
      status: "available",
    }
  )

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    if (name === "name.fr") {
      setFormData({ ...formData, name: { ...formData.name, fr: value } })
    } else if (name === "name.ar") {
      setFormData({ ...formData, name: { ...formData.name, ar: value } })
    } else if (name === "price") {
      setFormData({ ...formData, price: Number(value) })
    } else {
      setFormData({ ...formData, [name]: value })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const url = initialData?.id ? `/api/products/${initialData.id}` : "/api/products"
      const method = initialData?.id ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        router.push("/admin/articles")
        router.refresh()
      } else {
        alert("Une erreur est survenue.")
      }
    } catch (error) {
      console.error(error)
      alert("Erreur réseau.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl bg-background p-6 md:p-8 rounded-lg border border-border">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Nom (Français)</label>
          <input
            required
            type="text"
            name="name.fr"
            value={formData.name.fr}
            onChange={handleChange}
            className="w-full h-10 px-3 py-2 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Nom (Arabe)</label>
          <input
            required
            type="text"
            name="name.ar"
            value={formData.name.ar}
            onChange={handleChange}
            dir="rtl"
            className="w-full h-10 px-3 py-2 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Prix (MRU)</label>
          <input
            required
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            min="0"
            className="w-full h-10 px-3 py-2 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Catégorie</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full h-10 px-3 py-2 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="women">Femmes</option>
            <option value="men">Hommes</option>
            <option value="children">Enfants</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">URL de l'image</label>
        <input
          required
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="/images/product-X.jpg"
          className="w-full h-10 px-3 py-2 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        <p className="text-xs text-muted-foreground mt-1">Exemple: /images/product-1.jpg</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Statut</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full h-10 px-3 py-2 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
        >
          <option value="available">Disponible</option>
          <option value="out_of_stock">En rupture de stock</option>
        </select>
      </div>

      <div className="pt-4 flex items-center justify-end gap-3 border-t border-border">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/articles")}
          disabled={loading}
        >
          Annuler
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Enregistrement..." : initialData ? "Mettre à jour" : "Ajouter l'article"}
        </Button>
      </div>
    </form>
  )
}
