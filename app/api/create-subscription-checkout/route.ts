import { NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"
import { supabaseAdmin } from "@/lib/supabase"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2024-12-18.acacia",
})

export async function POST(request: NextRequest) {
    try {
        const { prescriptionId, product, customerEmail, customerName } = await request.json()

        // Create or retrieve Stripe customer
        let customer
        const existingCustomers = await stripe.customers.list({
            email: customerEmail,
            limit: 1,
        })

        if (existingCustomers.data.length > 0) {
            customer = existingCustomers.data[0]
        } else {
            customer = await stripe.customers.create({
                email: customerEmail,
                name: customerName,
            })
        }

        // Create subscription checkout session
        const session = await stripe.checkout.sessions.create({
            customer: customer.id,
            mode: "subscription",
            payment_method_types: ["card"],
            line_items: [
                {
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: `${product === "tirzepatide" ? "Tirzepatide" : "Retatrutide"} Monthly Subscription`,
                            description: "4 weeks of pre-mixed needles in cooled storage container",
                        },
                        recurring: {
                            interval: "month",
                        },
                        unit_amount: 24000, // $240.00
                    },
                    quantity: 1,
                },
            ],
            success_url: `${request.headers.get("origin")}/subscription-success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${request.headers.get("origin")}/`,
            metadata: {
                prescriptionId,
                product,
            },
        })

        // Save subscription record
        await supabaseAdmin.from("subscriptions").insert({
            prescription_id: prescriptionId,
            customer_email: customerEmail,
            customer_name: customerName,
            product,
            price: 240,
            status: "active",
            stripe_customer_id: customer.id,
            next_billing_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        })

        return NextResponse.json({ sessionId: session.id })
    } catch (error) {
        console.error("Error creating checkout session:", error)
        return NextResponse.json({ error: "Failed to create checkout session" }, { status: 500 })
    }
}
