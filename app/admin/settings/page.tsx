"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

export default function AdminSettingsPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate save
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Paramètres enregistrés",
        description: "Vos modifications ont été prises en compte avec succès.",
      })
    }, 1000)
  }

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-serif text-foreground tracking-wide">Paramètres</h1>
        <p className="text-sm text-muted-foreground mt-1">Gérez les préférences de votre boutique.</p>
      </div>

      <div className="bg-background rounded-lg border border-border shadow-sm p-6 md:p-8">
        <h2 className="text-xl font-serif mb-6">Profil Administrateur</h2>
        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Nom de la boutique</label>
              <input
                type="text"
                defaultValue="Ngalu-men"
                className="w-full h-10 px-3 py-2 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email de contact</label>
              <input
                type="email"
                defaultValue="contact@ngalu-men.com"
                className="w-full h-10 px-3 py-2 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div className="pt-6 border-t border-border">
            <h3 className="text-sm font-medium mb-4">Sécurité</h3>
            <div className="space-y-4">
               <div className="space-y-2">
                <label className="text-sm font-medium">Nouveau mot de passe</label>
                <input
                  type="password"
                  placeholder="Laisser vide pour ne pas changer"
                  className="w-full h-10 px-3 py-2 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </div>

          <div className="pt-6 flex justify-end">
             <Button type="submit" disabled={loading}>
                {loading ? "Enregistrement..." : "Enregistrer les modifications"}
             </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
