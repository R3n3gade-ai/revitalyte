import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

export default function FAQPage() {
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
                    <h1 className="text-4xl font-bold tracking-tight mb-4">Frequently Asked Questions</h1>
                    <p className="text-muted-foreground">Find answers to common questions about our products and services</p>
                </div>

                <div className="space-y-6">
                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">General Questions</h2>
                        <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="item-1">
                                <AccordionTrigger>What are peptides?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    Peptides are short chains of amino acids that serve as building blocks for proteins. They play
                                    crucial roles in various biological functions and are used in research for longevity, recovery, and
                                    wellness optimization.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-2">
                                <AccordionTrigger>Are your peptides safe?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    All our peptides are lab-tested for purity (99%+) and manufactured in certified facilities. They are
                                    intended for research purposes only. For prescription products, safety is evaluated by licensed
                                    medical professionals.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-3">
                                <AccordionTrigger>Do you offer third-party testing?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    Yes, all our peptides undergo third-party testing to verify purity and quality. Certificates of
                                    Analysis (COA) are available upon request for any product.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-4">
                                <AccordionTrigger>How should I store peptides?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    Unopened peptides should be stored in a refrigerator (2-8°C / 36-46°F). Once reconstituted, they
                                    should be used within the timeframe specified in the product documentation. Never freeze
                                    reconstituted peptides.
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Ordering & Shipping</h2>
                        <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="item-5">
                                <AccordionTrigger>How long does shipping take?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    Domestic orders (USA) typically arrive within 2-3 business days via USPS Priority Mail.
                                    International orders take 3-7 business days via FedEx Express. All orders are processed within 1-2
                                    business days.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-6">
                                <AccordionTrigger>Do you ship internationally?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    Yes, we ship to most countries via FedEx Express. Shipping costs are calculated at checkout.
                                    Customers are responsible for any customs fees or import duties. Some countries may have
                                    restrictions on peptide imports.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-7">
                                <AccordionTrigger>How are products packaged?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    All products are shipped in temperature-controlled packaging with ice packs to maintain product
                                    integrity. Packaging is discreet with no external product identification. Subscription orders come
                                    in specialized cooled storage containers.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-8">
                                <AccordionTrigger>Can I track my order?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    Yes, you'll receive a tracking number via email once your order ships. You can track your package
                                    in real-time through the carrier's website.
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Prescription Services</h2>
                        <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="item-9">
                                <AccordionTrigger>How does the prescription process work?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    Click "Get a Prescription" on our homepage to start a 7-step survey. You'll provide personal
                                    information, medical history, allergies, medications, and weight goals. Then select your product
                                    (Tirzepatide or Retatrutide) and complete the $240/month subscription checkout. A licensed medical
                                    professional will review your submission within 24-48 hours.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-10">
                                <AccordionTrigger>What's included in the monthly subscription?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    Your $240/month subscription includes: 4 weeks supply of pre-mixed needles, temperature-controlled
                                    cooled storage container, automatic monthly delivery, and dedicated customer support. You can cancel
                                    anytime.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-11">
                                <AccordionTrigger>Is my prescription guaranteed to be approved?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    Approval is not guaranteed. Licensed medical professionals review each application individually
                                    based on your medical history, current health status, and suitability for the selected product. If
                                    not approved, you will receive a full refund.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-12">
                                <AccordionTrigger>Can I cancel my subscription?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    Yes, you can cancel anytime from your account dashboard. Cancellation takes effect at the end of
                                    your current billing period. There are no cancellation fees, and you can also pause your
                                    subscription if needed.
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Payment & Returns</h2>
                        <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="item-13">
                                <AccordionTrigger>What payment methods do you accept?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    We accept all major credit cards (Visa, Mastercard, American Express, Discover) through our secure
                                    Stripe payment processor. All transactions are encrypted and secure.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-14">
                                <AccordionTrigger>Can I return a product?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    Returns are accepted within 30 days for unopened products in original packaging. Due to the nature
                                    of our products, opened items cannot be returned. Prescription products cannot be returned once
                                    approved and shipped. See our Return Policy for full details.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-15">
                                <AccordionTrigger>How long do refunds take?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    Approved refunds are processed within 5-7 business days of receiving the returned product. It may
                                    take an additional 3-5 business days for the refund to appear in your account, depending on your
                                    bank.
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold">Product Information</h2>
                        <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="item-16">
                                <AccordionTrigger>What's the difference between Tirzepatide and Retatrutide?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    Tirzepatide is a dual GLP-1/GIP agonist studied for metabolic health and weight management.
                                    Retatrutide is a triple agonist peptide that targets GLP-1, GIP, and glucagon receptors for
                                    potentially enhanced results. Both are available through our prescription service.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-17">
                                <AccordionTrigger>What purity level are your peptides?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    All our peptides are 99%+ purity, verified through third-party testing. Each product page lists the
                                    specific purity percentage, and Certificates of Analysis are available upon request.
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-18">
                                <AccordionTrigger>Do you offer bulk discounts?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground leading-relaxed">
                                    Yes, we offer box options (10 vials) at discounted prices for several products. Contact our sales
                                    team at support@revitalytelabs.com for information about larger bulk orders.
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </section>

                    <section className="space-y-4 pt-8 border-t">
                        <h2 className="text-2xl font-semibold">Still Have Questions?</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            If you couldn't find the answer you're looking for, please don't hesitate to contact us:
                        </p>
                        <ul className="list-none space-y-2 text-muted-foreground">
                            <li>
                                <strong>Email:</strong>{" "}
                                <a href="mailto:support@revitalytelabs.com" className="text-primary hover:underline">
                                    support@revitalytelabs.com
                                </a>
                            </li>
                            <li>
                                <strong>Phone:</strong>{" "}
                                <a href="tel:+17072008585" className="text-primary hover:underline">
                                    +1 (707) 200-8585
                                </a>
                            </li>
                            <li>
                                <strong>Hours:</strong> Mon-Fri 9:00-18:00, Sat-Sun 10:00-16:00
                            </li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    )
}
