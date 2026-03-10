"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { Package, LayoutDashboard, Settings, LogOut } from "lucide-react"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    // Basic client-side auth check
    const isAuthed = localStorage.getItem("isAdminAuthed")
    
    // Allow access to login page without auth
    if (pathname === "/admin/login") {
      setIsReady(true)
      return
    }

    if (!isAuthed) {
      router.push("/admin/login")
    } else {
      setIsReady(true)
    }
  }, [router, pathname])

  const handleLogout = () => {
    localStorage.removeItem("isAdminAuthed")
    router.push("/")
  }

  // Prevent layout flicker while checking auth
  if (!isReady) return null

  // Don't show sidebar on login page
  if (pathname === "/admin/login") {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-background border-r border-border md:min-h-screen flex flex-col">
        <div className="p-6 border-b border-border">
          <Link href="/admin/articles" className="font-serif text-2xl tracking-widest text-primary">
            NGALU<span className="text-foreground">MEN</span>
            <span className="block text-[0.6rem] text-muted-foreground uppercase tracking-[0.3em] mt-1">
              Admin Panel
            </span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link
            href="/admin/articles"
            className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition-colors ${
              pathname === "/admin/articles" || pathname.startsWith("/admin/articles/") 
              ? "bg-secondary text-secondary-foreground" 
              : "text-foreground/70 hover:bg-secondary/50 hover:text-foreground"
            }`}
          >
            <Package size={18} />
            Articles
          </Link>
          <Link
            href="/admin"
            className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition-colors ${
              pathname === "/admin" 
              ? "bg-secondary text-secondary-foreground" 
              : "text-foreground/70 hover:bg-secondary/50 hover:text-foreground"
            }`}
          >
            <LayoutDashboard size={18} />
            Statistiques
          </Link>
          <Link
            href="/admin/settings"
            className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition-colors ${
              pathname === "/admin/settings" || pathname.startsWith("/admin/settings/") 
              ? "bg-secondary text-secondary-foreground" 
              : "text-foreground/70 hover:bg-secondary/50 hover:text-foreground"
            }`}
          >
            <Settings size={18} />
            Paramètres
          </Link>
        </nav>
        <div className="p-4 border-t border-border mt-auto flex flex-col gap-2">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md text-foreground/70 transition-colors hover:bg-secondary/30 w-full text-left"
          >
            <LogOut size={18} />
            Déconnexion
          </button>
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md text-primary transition-colors hover:bg-primary/5 border border-primary/20"
          >
            Retour au site public
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
