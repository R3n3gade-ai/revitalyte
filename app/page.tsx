"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Beaker, ShieldCheck, Truck, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getFeaturedProducts } from "@/lib/products"
import { ProductCard } from "@/components/product-card"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { FAQSection } from "@/components/faq-section"
import { PrescriptionDialog } from "@/components/prescription-dialog"

export default function HomePage() {
  const [prescriptionDialogOpen, setPrescriptionDialogOpen] = useState(false)
  const featuredProducts = getFeaturedProducts()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-secondary to-background">
        <div className="absolute inset-0 bg-[url('/hero-lab-background.jpg')] bg-cover bg-center opacity-20" />
        <div className="container relative z-10 py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
              Lab-Tested Peptides for <span className="text-primary">Optimal Performance</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-balance">
              Premium-grade peptides for longevity research. Fast shipping, verified purity, and expert guidance backed
              by third-party testing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" asChild className="text-base">
                <Link href="/products">
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base bg-transparent"
                onClick={() => setPrescriptionDialogOpen(true)}
              >
                Get a Prescription
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 md:py-16 bg-card">
        <div className="container max-w-6xl">
          <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">About Us</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Revitalyte Labs is a trusted supplier of high-quality, lab-tested peptides for research purposes. We
              offer GLP-certified compounds backed by verified lab reports, ensuring reliability and purity. With fast,
              secure shipping via USPS Priority Mail (USA) and FedEx Express (International), we ensure efficiency and
              customer satisfaction.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="overflow-hidden">
              <div className="aspect-video relative bg-secondary">
                <Image
                  src="/lab-facility-equipment.jpg"
                  alt="State-of-the-art laboratory facility"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">State-of-the-Art Facilities</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our peptides are manufactured in certified facilities using advanced technology and strict quality
                  control protocols.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <div className="aspect-video relative bg-secondary">
                <Image
                  src="/certificate-of-analysis.jpg"
                  alt="Certificate of analysis document"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">Certificates of Analysis</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Every batch comes with third-party verified certificates of analysis, ensuring transparency and
                  quality assurance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 md:py-16">
        <div className="container max-w-7xl">
          <div className="text-center space-y-3 mb-10">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Best Selling Products</h2>
            <p className="text-muted-foreground text-lg">
              Premium peptides backed by rigorous testing and quality assurance
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline" asChild>
              <Link href="/products">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-16 bg-card">
        <div className="container max-w-6xl">
          <div className="text-center space-y-3 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Why Choose Us</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We are committed to providing the highest quality peptides with unmatched service and support
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Premium Quality</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  All peptides undergo rigorous testing to ensure the highest standards of purity and potency for
                  research purposes.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Beaker className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Lab Verified</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Every batch includes third-party certificates of analysis, providing complete transparency and peace
                  of mind.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Fast Shipping</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We offer fast, secure shipping with tracking. Orders are processed quickly and delivered with care.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Expert Support</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our knowledgeable team is here to answer your questions and provide guidance on peptide research.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-secondary to-background">
        <div className="container">
          <NewsletterSignup />
        </div>
      </section>

      <PrescriptionDialog open={prescriptionDialogOpen} onOpenChange={setPrescriptionDialogOpen} />
    </div>
  )
}
