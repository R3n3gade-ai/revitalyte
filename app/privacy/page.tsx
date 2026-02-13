import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function PrivacyPolicyPage() {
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
                    <h1 className="text-4xl font-bold tracking-tight mb-4">Privacy Policy</h1>
                    <p className="text-muted-foreground">Last updated: February 13, 2025</p>
                </div>

                <div className="prose prose-gray dark:prose-invert max-w-none space-y-6">
                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">1. Information We Collect</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We collect information you provide directly to us, including when you create an account, place an order,
                            subscribe to our newsletter, or communicate with us. This may include:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Name, email address, phone number, and shipping address</li>
                            <li>Payment information (processed securely through Stripe)</li>
                            <li>Medical information provided through prescription surveys</li>
                            <li>Order history and preferences</li>
                            <li>Communications with our customer service team</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">2. How We Use Your Information</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We use the information we collect to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Process and fulfill your orders</li>
                            <li>Review and process prescription requests</li>
                            <li>Send you order confirmations and shipping updates</li>
                            <li>Respond to your questions and provide customer support</li>
                            <li>Send you marketing communications (with your consent)</li>
                            <li>Improve our products and services</li>
                            <li>Comply with legal obligations</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">3. Medical Information Privacy</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We take the privacy of your medical information seriously. All medical information collected through our
                            prescription surveys is:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Stored securely in encrypted databases</li>
                            <li>Only accessible to authorized medical personnel</li>
                            <li>Never sold or shared with third parties for marketing purposes</li>
                            <li>Retained only as long as necessary for medical and legal purposes</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">4. Information Sharing</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We do not sell your personal information. We may share your information with:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Service providers who assist with order fulfillment, payment processing, and shipping</li>
                            <li>Medical professionals who review prescription requests</li>
                            <li>Law enforcement when required by law</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">5. Data Security</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We implement appropriate technical and organizational measures to protect your personal information,
                            including:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>SSL/TLS encryption for data transmission</li>
                            <li>Secure database storage with encryption at rest</li>
                            <li>Regular security audits and updates</li>
                            <li>Restricted access to personal information</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">6. Your Rights</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            You have the right to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                            <li>Access the personal information we hold about you</li>
                            <li>Request correction of inaccurate information</li>
                            <li>Request deletion of your information (subject to legal requirements)</li>
                            <li>Opt-out of marketing communications</li>
                            <li>Object to processing of your information</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">7. Cookies and Tracking</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We use cookies and similar tracking technologies to improve your browsing experience, analyze site
                            traffic, and personalize content. You can control cookies through your browser settings.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">8. Children's Privacy</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Our services are not intended for individuals under 18 years of age. We do not knowingly collect
                            personal information from children.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">9. Changes to This Policy</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the
                            new Privacy Policy on this page and updating the "Last updated" date.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">10. Contact Us</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            If you have any questions about this Privacy Policy, please contact us:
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
