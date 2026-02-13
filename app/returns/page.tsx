import Link from "next/link"
import { ArrowLeft, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function ReturnPolicyPage() {
    return (
        <div className="container max-w-4xl py-12">
            <Button variant="ghost" asChild className="mb-6">
                <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                </Link>
            </Button>

            <div className="space-y-8">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight mb-4">Return Policy</h1>
                    <p className="text-muted-foreground">Last updated: February 13, 2025</p>
                </div>

                <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        Due to the sensitive nature of our products and strict quality control requirements, we have specific
                        return guidelines. Please read this policy carefully before making a purchase.
                    </AlertDescription>
                </Alert>

                <div className="prose prose-gray dark:prose-invert max-w-none space-y-6">
                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">General Return Policy</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We want you to be completely satisfied with your purchase. However, due to the nature of our products,
                            returns are subject to specific conditions:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Returns must be requested within 30 days of delivery</li>
                            <li>Products must be unopened and in original packaging</li>
                            <li>Temperature-sensitive products must have been stored properly</li>
                            <li>Proof of purchase (order number) is required</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Non-Returnable Items</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            The following items cannot be returned:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Opened or used products</li>
                            <li>Products not stored at proper temperature</li>
                            <li>Prescription products (once approved and shipped)</li>
                            <li>Products purchased more than 30 days ago</li>
                            <li>Products without original packaging</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Damaged or Defective Products</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            If you receive a damaged or defective product:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Contact us within 48 hours of delivery</li>
                            <li>Provide photos of the damaged product and packaging</li>
                            <li>We will arrange for a replacement or full refund</li>
                            <li>No return shipping required for damaged items</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Subscription Cancellations</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            For monthly subscription services:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Cancel anytime from your account dashboard</li>
                            <li>Cancellation takes effect at the end of current billing period</li>
                            <li>No refunds for partial months</li>
                            <li>Already-shipped orders cannot be returned</li>
                            <li>You can pause your subscription instead of cancelling</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Return Process</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            To initiate a return:
                        </p>
                        <ol className="list-decimal pl-6 space-y-2 text-muted-foreground">
                            <li>Contact our customer service team at support@revitalytelabs.com</li>
                            <li>Provide your order number and reason for return</li>
                            <li>Wait for return authorization (RMA) number</li>
                            <li>Ship the product back with RMA number clearly marked</li>
                            <li>Refund will be processed within 5-7 business days of receiving the return</li>
                        </ol>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Return Shipping</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Return shipping guidelines:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Customer is responsible for return shipping costs (unless product is defective)</li>
                            <li>We recommend using a trackable shipping method</li>
                            <li>Products must be shipped with appropriate temperature control</li>
                            <li>Risk of loss during return shipping is borne by the customer</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Refund Method</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Approved refunds will be processed as follows:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Refunded to original payment method</li>
                            <li>Processing time: 5-7 business days after receipt</li>
                            <li>Bank processing may take additional 3-5 business days</li>
                            <li>Shipping costs are non-refundable (unless product is defective)</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Exchanges</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We do not offer direct exchanges. If you need a different product:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Return the original product following our return process</li>
                            <li>Place a new order for the desired product</li>
                            <li>Contact us for assistance with expedited processing</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Questions?</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            If you have questions about our return policy:
                        </p>
                        <ul className="list-none space-y-2 text-muted-foreground">
                            <li>Email: support@revitalytelabs.com</li>
                            <li>Phone: +1 (707) 200-8585</li>
                            <li>Hours: Mon-Fri 9:00-18:00, Sat-Sun 10:00-16:00</li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    )
}
