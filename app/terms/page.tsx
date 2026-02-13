import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TermsOfServicePage() {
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
                    <h1 className="text-4xl font-bold tracking-tight mb-4">Terms of Service</h1>
                    <p className="text-muted-foreground">Last updated: February 13, 2025</p>
                </div>

                <div className="prose prose-gray dark:prose-invert max-w-none space-y-6">
                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">1. Acceptance of Terms</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            By accessing and using Revitalyte Labs' website and services, you accept and agree to be bound by these
                            Terms of Service. If you do not agree to these terms, please do not use our services.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">2. Research Use Only</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            All peptides sold by Revitalyte Labs are intended for research purposes only and are not for human
                            consumption. By purchasing our products, you confirm that you understand and agree to use them solely
                            for research purposes.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">3. Prescription Services</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Our prescription services are provided through licensed medical professionals. By submitting a
                            prescription request:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>You confirm that all information provided is accurate and complete</li>
                            <li>You understand that approval is not guaranteed</li>
                            <li>You agree to follow all medical guidance provided</li>
                            <li>You acknowledge that results may vary</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">4. Account Responsibilities</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            You are responsible for:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Maintaining the confidentiality of your account credentials</li>
                            <li>All activities that occur under your account</li>
                            <li>Notifying us immediately of any unauthorized use</li>
                            <li>Ensuring your contact information is current and accurate</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">5. Orders and Payment</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any
                            order. Payment is processed securely through Stripe. By placing an order, you authorize us to charge
                            your payment method for the total amount.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">6. Subscription Services</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Monthly subscription services:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Automatically renew each month unless cancelled</li>
                            <li>Can be cancelled at any time from your account dashboard</li>
                            <li>Cancellations take effect at the end of the current billing period</li>
                            <li>No refunds for partial months</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">7. Shipping and Delivery</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We ship via USPS Priority Mail (USA) and FedEx Express (International). Delivery times are estimates
                            and not guaranteed. Risk of loss passes to you upon delivery to the carrier.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">8. Returns and Refunds</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Due to the nature of our products, we have a strict return policy. Please see our Return Policy page
                            for detailed information.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">9. Intellectual Property</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            All content on this website, including text, graphics, logos, and images, is the property of Revitalyte
                            Labs and protected by copyright laws. You may not reproduce, distribute, or create derivative works
                            without our written permission.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">10. Limitation of Liability</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Revitalyte Labs shall not be liable for any indirect, incidental, special, or consequential damages
                            arising from your use of our products or services. Our total liability shall not exceed the amount you
                            paid for the product or service.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">11. Disclaimer of Warranties</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Our products and services are provided "as is" without warranties of any kind, either express or
                            implied. We do not guarantee specific results from the use of our products.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">12. Governing Law</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            These Terms of Service are governed by the laws of the United States. Any disputes shall be resolved in
                            the courts of the United States.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">13. Changes to Terms</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We reserve the right to modify these terms at any time. Changes will be effective immediately upon
                            posting. Your continued use of our services constitutes acceptance of the modified terms.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">14. Contact Information</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            For questions about these Terms of Service, contact us:
                        </p>
                        <ul className="list-none space-y-2 text-muted-foreground">
                            <li>Email: support@revitalytelabs.com</li>
                            <li>Phone: +1 (707) 200-8585</li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    )
}
