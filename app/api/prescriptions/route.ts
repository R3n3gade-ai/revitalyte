import { NextRequest, NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase"

export async function POST(request: NextRequest) {
    try {
        const data = await request.json()

        const { error } = await supabaseAdmin.from("prescriptions").insert({
            full_name: data.fullName,
            email: data.email,
            phone: data.phone,
            address_line1: data.addressLine1,
            address_line2: data.addressLine2 || null,
            city: data.city,
            state: data.state,
            zip_code: data.zipCode,
            date_of_birth: data.dateOfBirth,
            medical_conditions: data.medicalConditions ? data.medicalConditions.split(",").map((c: string) => c.trim()) : [],
            current_health_status: data.currentHealthStatus || null,
            allergies: data.allergies ? data.allergies.split(",").map((a: string) => a.trim()) : [],
            past_medications: data.pastMedications ? data.pastMedications.split(",").map((m: string) => m.trim()) : [],
            current_weight: parseFloat(data.currentWeight),
            goal_weight: parseFloat(data.goalWeight),
            height: parseFloat(data.height),
            selected_product: data.selectedProduct,
            status: "pending",
        })

        if (error) {
            console.error("Supabase error:", error)
            return NextResponse.json({ error: "Failed to save prescription" }, { status: 500 })
        }

        // Get the inserted prescription ID
        const { data: prescription } = await supabaseAdmin
            .from("prescriptions")
            .select("id")
            .eq("email", data.email)
            .order("created_at", { ascending: false })
            .limit(1)
            .single()

        return NextResponse.json({ prescriptionId: prescription?.id })
    } catch (error) {
        console.error("Error saving prescription:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}

export async function GET(request: NextRequest) {
    try {
        const { data, error } = await supabaseAdmin
            .from("prescriptions")
            .select("*")
            .order("created_at", { ascending: false })

        if (error) {
            return NextResponse.json({ error: "Failed to fetch prescriptions" }, { status: 500 })
        }

        return NextResponse.json({ prescriptions: data })
    } catch (error) {
        console.error("Error fetching prescriptions:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}
