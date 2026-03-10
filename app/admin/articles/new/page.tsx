import { ArticleForm } from "@/components/admin/article-form"

export default function NewArticlePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-serif text-foreground tracking-wide">Ajouter un Article</h1>
        <p className="text-sm text-muted-foreground mt-1">Créez un nouveau produit pour votre boutique.</p>
      </div>
      <ArticleForm />
    </div>
  )
}
