"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Lock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AdminLoginPage() {
  const [password, setPassword] = useState("")
  const [error, setError] = useState(false)
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple hardcoded password for demonstration
    if (password === "admin123") {
      // Very basic auth using localStorage (Not secure for production, but simple for now)
      localStorage.setItem("isAdminAuthed", "true")
      router.push("/admin/articles")
    } else {
      setError(true)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <div className="w-full max-w-md bg-background p-8 rounded-lg shadow-sm border border-border">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
            <Lock className="text-primary" size={24} />
          </div>
          <h1 className="text-2xl font-serif tracking-wide">Accès Administrateur</h1>
          <p className="text-sm text-muted-foreground mt-2">Veuillez entrer le mot de passe</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => {
                 setPassword(e.target.value)
                 setError(false)
              }}
              className="w-full h-12 px-4 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            {error && <p className="text-xs text-destructive mt-2">Mot de passe incorrect</p>}
          </div>
          <Button type="submit" className="w-full h-12 text-sm tracking-widest uppercase">
            Se Connecter
          </Button>
        </form>
      </div>
    </div>
  )
}
