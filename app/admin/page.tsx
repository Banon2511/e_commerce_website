"use client"

import { useState, useEffect } from "react"
import { Package, TrendingUp, AlertTriangle, Users } from "lucide-react"

type Product = {
  id: number
  price: number
  category: string
  status: "available" | "out_of_stock"
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    outOfStock: 0,
    totalValue: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("/api/products")
        const products: Product[] = await res.json()

        const totalProducts = products.length
        const outOfStock = products.filter(p => p.status === "out_of_stock").length
        const totalValue = products.reduce((sum, p) => sum + p.price, 0)

        setStats({
          totalProducts,
          outOfStock,
          totalValue,
        })
      } catch (error) {
        console.error("Failed to fetch products for stats", error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-MR").format(price) + " MRU"
  }

  if (loading) {
    return <div className="p-8 text-center text-muted-foreground">Chargement des statistiques...</div>
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif text-foreground tracking-wide">Tableau de Bord</h1>
        <p className="text-sm text-muted-foreground mt-1">Aperçu global de votre boutique en ligne.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stat Card 1 */}
        <div className="block bg-background p-6 rounded-lg border border-border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">Total Articles</h3>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Package size={20} />
            </div>
          </div>
          <p className="text-3xl font-serif text-foreground">{stats.totalProducts}</p>
          <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
            <TrendingUp size={12} /> +2 ce mois-ci
          </p>
        </div>

        {/* Stat Card 2 */}
        <div className="block bg-background p-6 rounded-lg border border-border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">Valeur du Catalogue</h3>
            <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-600">
              <TrendingUp size={20} />
            </div>
          </div>
          <p className="text-3xl font-serif text-foreground">{formatPrice(stats.totalValue)}</p>
          <p className="text-xs text-muted-foreground mt-2">Prix total cumulé</p>
        </div>

        {/* Stat Card 3 */}
        <div className="block bg-background p-6 rounded-lg border border-border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">Articles en Rupture</h3>
            <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center text-destructive">
              <AlertTriangle size={20} />
            </div>
          </div>
          <p className="text-3xl font-serif text-foreground">{stats.outOfStock}</p>
          <p className="text-xs text-destructive mt-2">Nécessite votre attention</p>
        </div>

        {/* Stat Card 4 */}
        <div className="block bg-background p-6 rounded-lg border border-border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">Visites du Mois</h3>
            <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-600">
              <Users size={20} />
            </div>
          </div>
          <p className="text-3xl font-serif text-foreground">1,245</p>
          <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
            <TrendingUp size={12} /> +15% vs mois dernier
          </p>
        </div>
      </div>
      
      {/* Additional UI logic can go here like charts */}
      <div className="bg-background rounded-lg border border-border overflow-hidden shadow-sm p-8 text-center">
         <p className="text-muted-foreground text-sm">Les graphiques d'évolution des ventes seront disponibles prochainement.</p>
      </div>
    </div>
  )
}
