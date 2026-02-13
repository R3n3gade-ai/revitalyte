import Link from "next/link"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function SubscriptionSuccessPage() {
    return (
        <div className="container max-w-2xl py-20">
            <Card>
                <CardHeader className="text-center space-y-4">
                    <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-500" />
                    </div>
                    <CardTitle className="text-3xl">Subscription Confirmed!</CardTitle>
                    <CardDescription className="text-base">
                        Thank you for subscribing to our prescription service
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-4 text-sm">
                        <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                            <h3 className="font-semibold">What happens next?</h3>
                            <ul className="space-y-2 text-muted-foreground">
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                                    <span>Your prescription will be reviewed by our medical team within 24-48 hours</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                                    <span>Once approved, your first shipment will be prepared</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                                    <span>You'll receive 4 weeks of pre-mixed needles in a temperature-controlled container</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                                    <span>Automatic monthly deliveries will continue until you cancel</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                            <p className="text-sm">
                                <strong>Important:</strong> You'll receive a confirmation email with your subscription details and tracking
                                information once your first shipment is sent.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                        <Button asChild className="flex-1">
                            <Link href="/">Return Home</Link>
                        </Button>
                        <Button asChild variant="outline" className="flex-1">
                            <Link href="/products">Browse Products</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
