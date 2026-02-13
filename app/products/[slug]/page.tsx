import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react"
import { getProductBySlug, products } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { ProductCard } from "@/components/product-card"

interface ProductPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export async function generateMetadata({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug)

  if (!product) {
    return {
      title: "Product Not Found",
    }
  }

  return {
    title: `${product.name} | Revitalyte Labs`,
    description: product.description,
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug)

  if (!product) {
    notFound()
  }

  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  return (
    <div className="container max-w-6xl py-6 md:py-10">
      <Button variant="ghost" asChild className="mb-4">
        <Link href="/products">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Link>
      </Button>

      <div className="grid lg:grid-cols-2 gap-8 md:gap-10 mb-12 md:mb-16">
        {/* Product Image */}
        <div className="space-y-4">
          <div className="aspect-square relative bg-secondary rounded-lg overflow-hidden">
            <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
          </div>
          <Card className="bg-secondary/50">
            <CardContent className="p-4 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold text-sm">Certificate of Analysis Included</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Every batch comes with third-party verified lab testing results
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Badge variant="secondary">{product.category}</Badge>
              {product.inStock ? (
                <Badge variant="outline" className="text-green-500 border-green-500">
                  In Stock
                </Badge>
              ) : (
                <Badge variant="destructive">Out of Stock</Badge>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{product.name}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{product.description}</p>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold">${product.price}</span>
              <span className="text-muted-foreground">per vial</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Purity:</span>
                <Badge variant="secondary" className="font-semibold">
                  {product.purity}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Dosage:</span>
                <span className="text-sm font-medium">{product.dosage}</span>
              </div>
            </div>

            <AddToCartButton product={product} />
          </div>

          <Separator />

          <div className="space-y-4">
            <h2 className="text-xl font-semibold">About This Product</h2>
            <p className="text-muted-foreground leading-relaxed">{product.longDescription}</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Research Benefits</h2>
            <ul className="space-y-3">
              {product.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <Card className="bg-muted/50">
            <CardContent className="p-6 space-y-3">
              <h3 className="font-semibold">Important Information</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This product is intended for research purposes only and is not for human consumption. Store in a freezer
                at -20°C or colder. Once reconstituted, refrigerate at 2-8°C and use within 30 days.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Related Products</h2>
            <p className="text-muted-foreground">Other peptides in the {product.category} category</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
