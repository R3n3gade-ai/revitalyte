import Link from "next/link"
import { ArrowLeft, Package, Truck, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function ShippingPolicyPage() {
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
                    <h1 className="text-4xl font-bold tracking-tight mb-4">Shipping Policy</h1>
                    <p className="text-muted-foreground">Last updated: February 13, 2025</p>
                </div>

                <div className="grid gap-6 md:grid-cols-3 mb-8">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex flex-col items-center text-center space-y-2">
                                <Package className="h-8 w-8 text-primary" />
                                <h3 className="font-semibold">Secure Packaging</h3>
                                <p className="text-sm text-muted-foreground">
                                    Temperature-controlled packaging for all shipments
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex flex-col items-center text-center space-y-2">
                                <Truck className="h-8 w-8 text-primary" />
                                <h3 className="font-semibold">Fast Shipping</h3>
                                <p className="text-sm text-muted-foreground">
                                    USPS Priority Mail (USA) & FedEx Express (International)
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex flex-col items-center text-center space-y-2">
                                <Clock className="h-8 w-8 text-primary" />
                                <h3 className="font-semibold">Quick Processing</h3>
                                <p className="text-sm text-muted-foreground">
                                    Orders processed within 1-2 business days
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="prose prose-gray dark:prose-invert max-w-none space-y-6">
                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Domestic Shipping (USA)</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            All domestic orders are shipped via USPS Priority Mail with tracking.
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li><strong>Processing Time:</strong> 1-2 business days</li>
                            <li><strong>Delivery Time:</strong> 2-3 business days after processing</li>
                            <li><strong>Shipping Cost:</strong> Free on orders over $100, otherwise $9.99</li>
                            <li><strong>Tracking:</strong> Provided via email once shipped</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">International Shipping</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            International orders are shipped via FedEx Express for fast, reliable delivery.
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li><strong>Processing Time:</strong> 1-2 business days</li>
                            <li><strong>Delivery Time:</strong> 3-7 business days depending on destination</li>
                            <li><strong>Shipping Cost:</strong> Calculated at checkout based on destination</li>
                            <li><strong>Customs:</strong> Customer is responsible for any customs fees or duties</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Subscription Shipments</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Monthly subscription orders are automatically processed and shipped:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>First shipment: 3-5 business days after prescription approval</li>
                            <li>Recurring shipments: Sent automatically each month on your billing date</li>
                            <li>Shipped in temperature-controlled cooled storage containers</li>
                            <li>Includes 4 weeks supply of pre-mixed needles</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Packaging and Handling</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We take special care in packaging all orders:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>All peptides are shipped in temperature-controlled packaging</li>
                            <li>Ice packs or cooling elements included when necessary</li>
                            <li>Discreet packaging with no external product identification</li>
                            <li>Secure packaging to prevent damage during transit</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Order Tracking</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Once your order ships, you will receive:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Email confirmation with tracking number</li>
                            <li>Real-time tracking updates</li>
                            <li>Estimated delivery date</li>
                            <li>Delivery confirmation upon receipt</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Shipping Restrictions</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Please note the following restrictions:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>We do not ship to PO boxes for temperature-sensitive products</li>
                            <li>Signature may be required for delivery</li>
                            <li>Some international destinations may have import restrictions</li>
                            <li>We cannot ship to addresses in countries where peptides are prohibited</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Delayed or Lost Shipments</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            If your order is delayed or lost:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Contact us immediately at support@revitalytelabs.com</li>
                            <li>We will investigate with the carrier</li>
                            <li>Replacement or refund will be provided for lost packages</li>
                            <li>Claims must be filed within 30 days of shipment</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Contact Us</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            For shipping questions or concerns:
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
