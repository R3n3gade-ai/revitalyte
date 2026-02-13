import Link from "next/link"
import Image from "next/image"
import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/products"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/products/${product.slug}`}>
        <div className="aspect-square relative bg-secondary overflow-hidden">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {!product.inStock && (
            <Badge className="absolute top-3 right-3" variant="destructive">
              Out of Stock
            </Badge>
          )}
        </div>
      </Link>
      <CardContent className="p-4 space-y-2">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{product.name}</h3>
        </Link>
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{product.description}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-2xl font-bold">${product.price}</span>
          <Badge variant="secondary" className="text-xs">
            {product.purity} Pure
          </Badge>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full" asChild disabled={!product.inStock}>
          <Link href={`/products/${product.slug}`}>
            <ShoppingCart className="mr-2 h-4 w-4" />
            {product.inStock ? "View Details" : "Out of Stock"}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
