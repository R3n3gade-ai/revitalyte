import { products } from "@/lib/products"
import { ProductCard } from "@/components/product-card"

export const metadata = {
  title: "Products | Rejuvenate Life Labs",
  description: "Browse our complete catalog of premium lab-tested peptides for research purposes.",
}

export default function ProductsPage() {
  return (
    <div className="container py-12 md:py-20">
      <div className="space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Our Products</h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Browse our complete catalog of premium, lab-tested peptides. All products come with third-party certificates
          of analysis.
        </p>
      </div>

      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{products.length}</span> products
        </p>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
