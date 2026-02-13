import { NextRequest, NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase"

export async function GET(request: NextRequest) {
    try {
        const { data, error } = await supabaseAdmin
            .from("subscriptions")
            .select("*")
            .order("created_at", { ascending: false })

        if (error) {
            return NextResponse.json({ error: "Failed to fetch subscriptions" }, { status: 500 })
        }

        return NextResponse.json({ subscriptions: data })
    } catch (error) {
        console.error("Error fetching subscriptions:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}
