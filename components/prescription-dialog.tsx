"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ChevronLeft, ChevronRight, Check } from "lucide-react"
import { loadStripe } from "@stripe/stripe-js"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface PrescriptionDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

interface FormData {
    // Personal Info
    fullName: string
    email: string
    phone: string
    addressLine1: string
    addressLine2: string
    city: string
    state: string
    zipCode: string
    dateOfBirth: string

    // Medical History
    medicalConditions: string
    currentHealthStatus: string

    // Allergies
    allergies: string

    // Past Medications
    pastMedications: string

    // Weight Info
    currentWeight: string
    goalWeight: string
    height: string

    // Product Selection
    selectedProduct: "tirzepatide" | "retatrutide" | ""
}

export function PrescriptionDialog({ open, onOpenChange }: PrescriptionDialogProps) {
    const [step, setStep] = useState(1)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState<FormData>({
        fullName: "",
        email: "",
        phone: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        zipCode: "",
        dateOfBirth: "",
        medicalConditions: "",
        currentHealthStatus: "",
        allergies: "",
        pastMedications: "",
        currentWeight: "",
        goalWeight: "",
        height: "",
        selectedProduct: "",
    })

    const totalSteps = 7

    const updateFormData = (field: keyof FormData, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }))
    }

    const handleNext = () => {
        if (step < totalSteps) {
            setStep(step + 1)
        }
    }

    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1)
        }
    }

    const handleSubmit = async () => {
        setIsSubmitting(true)
        try {
            // Save prescription data
            const prescriptionResponse = await fetch("/api/prescriptions", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            })

            const { prescriptionId } = await prescriptionResponse.json()

            // Create Stripe checkout session
            const checkoutResponse = await fetch("/api/create-subscription-checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    prescriptionId,
                    product: formData.selectedProduct,
                    customerEmail: formData.email,
                    customerName: formData.fullName,
                }),
            })

            const { sessionId } = await checkoutResponse.json()

            // Redirect to Stripe Checkout
            const stripe = await stripePromise
            await stripe?.redirectToCheckout({ sessionId })
        } catch (error) {
            console.error("Error submitting prescription:", error)
            alert("There was an error processing your request. Please try again.")
        } finally {
            setIsSubmitting(false)
        }
    }

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="fullName">Full Name *</Label>
                            <Input
                                id="fullName"
                                value={formData.fullName}
                                onChange={(e) => updateFormData("fullName", e.target.value)}
                                placeholder="John Doe"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email *</Label>
                            <Input
                                id="email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => updateFormData("email", e.target.value)}
                                placeholder="john@example.com"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number *</Label>
                            <Input
                                id="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => updateFormData("phone", e.target.value)}
                                placeholder="(555) 123-4567"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                            <Input
                                id="dateOfBirth"
                                type="date"
                                value={formData.dateOfBirth}
                                onChange={(e) => updateFormData("dateOfBirth", e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="addressLine1">Address Line 1 *</Label>
                            <Input
                                id="addressLine1"
                                value={formData.addressLine1}
                                onChange={(e) => updateFormData("addressLine1", e.target.value)}
                                placeholder="123 Main St"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="addressLine2">Address Line 2</Label>
                            <Input
                                id="addressLine2"
                                value={formData.addressLine2}
                                onChange={(e) => updateFormData("addressLine2", e.target.value)}
                                placeholder="Apt 4B"
                            />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="city">City *</Label>
                                <Input
                                    id="city"
                                    value={formData.city}
                                    onChange={(e) => updateFormData("city", e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="state">State *</Label>
                                <Input
                                    id="state"
                                    value={formData.state}
                                    onChange={(e) => updateFormData("state", e.target.value)}
                                    placeholder="CA"
                                    maxLength={2}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="zipCode">ZIP Code *</Label>
                                <Input
                                    id="zipCode"
                                    value={formData.zipCode}
                                    onChange={(e) => updateFormData("zipCode", e.target.value)}
                                    placeholder="12345"
                                    required
                                />
                            </div>
                        </div>
                    </div>
                )

            case 2:
                return (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="medicalConditions">Current Medical Conditions</Label>
                            <Textarea
                                id="medicalConditions"
                                value={formData.medicalConditions}
                                onChange={(e) => updateFormData("medicalConditions", e.target.value)}
                                placeholder="List any current medical conditions (e.g., diabetes, hypertension, thyroid issues)"
                                rows={4}
                            />
                            <p className="text-sm text-muted-foreground">Separate multiple conditions with commas</p>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="currentHealthStatus">Current Health Status</Label>
                            <Textarea
                                id="currentHealthStatus"
                                value={formData.currentHealthStatus}
                                onChange={(e) => updateFormData("currentHealthStatus", e.target.value)}
                                placeholder="Describe your current overall health status"
                                rows={3}
                            />
                        </div>
                    </div>
                )

            case 3:
                return (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="allergies">Allergies</Label>
                            <Textarea
                                id="allergies"
                                value={formData.allergies}
                                onChange={(e) => updateFormData("allergies", e.target.value)}
                                placeholder="List any known allergies (medications, foods, environmental)"
                                rows={5}
                            />
                            <p className="text-sm text-muted-foreground">
                                Include medication allergies, food allergies, and environmental allergies. Separate with commas.
                            </p>
                        </div>
                    </div>
                )

            case 4:
                return (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="pastMedications">Past and Current Medications</Label>
                            <Textarea
                                id="pastMedications"
                                value={formData.pastMedications}
                                onChange={(e) => updateFormData("pastMedications", e.target.value)}
                                placeholder="List all medications you are currently taking or have taken in the past year"
                                rows={6}
                            />
                            <p className="text-sm text-muted-foreground">
                                Include prescription medications, over-the-counter drugs, and supplements. Separate with commas.
                            </p>
                        </div>
                    </div>
                )

            case 5:
                return (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="currentWeight">Current Weight (lbs) *</Label>
                            <Input
                                id="currentWeight"
                                type="number"
                                value={formData.currentWeight}
                                onChange={(e) => updateFormData("currentWeight", e.target.value)}
                                placeholder="180"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="goalWeight">Goal Weight (lbs) *</Label>
                            <Input
                                id="goalWeight"
                                type="number"
                                value={formData.goalWeight}
                                onChange={(e) => updateFormData("goalWeight", e.target.value)}
                                placeholder="160"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="height">Height (inches) *</Label>
                            <Input
                                id="height"
                                type="number"
                                value={formData.height}
                                onChange={(e) => updateFormData("height", e.target.value)}
                                placeholder="70"
                                required
                            />
                            <p className="text-sm text-muted-foreground">Example: 5'10" = 70 inches</p>
                        </div>
                    </div>
                )

            case 6:
                return (
                    <div className="space-y-4">
                        <div className="space-y-3">
                            <Label>Select Your Product *</Label>
                            <RadioGroup
                                value={formData.selectedProduct}
                                onValueChange={(value) => updateFormData("selectedProduct", value)}
                            >
                                <div className="flex items-start space-x-3 space-y-0 rounded-md border p-4 hover:bg-accent">
                                    <RadioGroupItem value="tirzepatide" id="tirzepatide" />
                                    <div className="flex-1">
                                        <Label htmlFor="tirzepatide" className="font-semibold cursor-pointer">
                                            Tirzepatide
                                        </Label>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            GLP-1/GIP dual agonist for metabolic health and weight management
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3 space-y-0 rounded-md border p-4 hover:bg-accent">
                                    <RadioGroupItem value="retatrutide" id="retatrutide" />
                                    <div className="flex-1">
                                        <Label htmlFor="retatrutide" className="font-semibold cursor-pointer">
                                            Retatrutide
                                        </Label>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            Triple agonist peptide for advanced metabolic research and enhanced results
                                        </p>
                                    </div>
                                </div>
                            </RadioGroup>
                        </div>
                    </div>
                )

            case 7:
                return (
                    <div className="space-y-4">
                        <div className="rounded-lg border-2 border-primary p-6 space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-2xl font-bold">Monthly Subscription</h3>
                                <div className="text-right">
                                    <p className="text-3xl font-bold">$240</p>
                                    <p className="text-sm text-muted-foreground">per month</p>
                                </div>
                            </div>

                            <div className="space-y-2 pt-4 border-t">
                                <div className="flex items-start gap-2">
                                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                    <p className="text-sm">
                                        4 weeks supply of pre-mixed {formData.selectedProduct === "tirzepatide" ? "Tirzepatide" : "Retatrutide"} needles
                                    </p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                    <p className="text-sm">Shipped in temperature-controlled cooled storage container</p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                    <p className="text-sm">Automatic monthly delivery</p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                    <p className="text-sm">Cancel anytime - no commitments</p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                    <p className="text-sm">Dedicated customer support</p>
                                </div>
                            </div>

                            <div className="pt-4 border-t">
                                <p className="text-xs text-muted-foreground">
                                    Your subscription will renew automatically each month. You can cancel at any time from your account dashboard.
                                    First shipment will be sent within 3-5 business days after approval.
                                </p>
                            </div>
                        </div>

                        <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                            <h4 className="font-semibold">Order Summary</h4>
                            <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                    <span>Product:</span>
                                    <span className="font-medium capitalize">{formData.selectedProduct}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Name:</span>
                                    <span className="font-medium">{formData.fullName}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Email:</span>
                                    <span className="font-medium">{formData.email}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )

            default:
                return null
        }
    }

    const getStepTitle = () => {
        switch (step) {
            case 1:
                return "Personal Information"
            case 2:
                return "Medical History"
            case 3:
                return "Allergies"
            case 4:
                return "Medications"
            case 5:
                return "Weight Information"
            case 6:
                return "Product Selection"
            case 7:
                return "Subscription Checkout"
            default:
                return ""
        }
    }

    const getStepDescription = () => {
        switch (step) {
            case 1:
                return "Please provide your contact and address information"
            case 2:
                return "Tell us about your current medical conditions"
            case 3:
                return "List any allergies you may have"
            case 4:
                return "Provide information about your current and past medications"
            case 5:
                return "Share your current weight and goals"
            case 6:
                return "Choose the product that's right for you"
            case 7:
                return "Review and complete your subscription"
            default:
                return ""
        }
    }

    const canProceed = () => {
        switch (step) {
            case 1:
                return (
                    formData.fullName &&
                    formData.email &&
                    formData.phone &&
                    formData.dateOfBirth &&
                    formData.addressLine1 &&
                    formData.city &&
                    formData.state &&
                    formData.zipCode
                )
            case 5:
                return formData.currentWeight && formData.goalWeight && formData.height
            case 6:
                return formData.selectedProduct !== ""
            default:
                return true
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{getStepTitle()}</DialogTitle>
                    <DialogDescription>{getStepDescription()}</DialogDescription>
                </DialogHeader>

                <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">
                            Step {step} of {totalSteps}
                        </span>
                        <span className="text-sm font-medium">{Math.round((step / totalSteps) * 100)}% Complete</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                        <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${(step / totalSteps) * 100}%` }}
                        />
                    </div>
                </div>

                {renderStep()}

                <div className="flex items-center justify-between pt-6 border-t">
                    <Button variant="outline" onClick={handleBack} disabled={step === 1}>
                        <ChevronLeft className="mr-2 h-4 w-4" />
                        Back
                    </Button>

                    {step < totalSteps ? (
                        <Button onClick={handleNext} disabled={!canProceed()}>
                            Next
                            <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                    ) : (
                        <Button onClick={handleSubmit} disabled={isSubmitting || !canProceed()}>
                            {isSubmitting ? "Processing..." : "Proceed to Checkout"}
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}
