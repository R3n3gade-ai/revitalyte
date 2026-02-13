"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Download } from "lucide-react"

interface Prescription {
    id: string
    created_at: string
    full_name: string
    email: string
    phone: string
    selected_product: string
    status: string
    current_weight: number
    goal_weight: number
}

interface Subscription {
    id: string
    created_at: string
    customer_name: string
    customer_email: string
    product: string
    price: number
    status: string
    next_billing_date: string
}

export default function AdminPage() {
    const [prescriptions, setPrescriptions] = useState<Prescription[]>([])
    const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
    const [searchTerm, setSearchTerm] = useState("")
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        try {
            const [prescriptionsRes, subscriptionsRes] = await Promise.all([
                fetch("/api/prescriptions"),
                fetch("/api/subscriptions"),
            ])

            const prescriptionsData = await prescriptionsRes.json()
            const subscriptionsData = await subscriptionsRes.json()

            setPrescriptions(prescriptionsData.prescriptions || [])
            setSubscriptions(subscriptionsData.subscriptions || [])
        } catch (error) {
            console.error("Error fetching data:", error)
        } finally {
            setLoading(false)
        }
    }

    const filteredPrescriptions = prescriptions.filter(
        (p) =>
            p.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.email.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const filteredSubscriptions = subscriptions.filter(
        (s) =>
            s.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.customer_email.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const exportToCSV = (data: any[], filename: string) => {
        if (data.length === 0) return

        const headers = Object.keys(data[0])
        const csvContent = [
            headers.join(","),
            ...data.map((row) => headers.map((header) => JSON.stringify(row[header] || "")).join(",")),
        ].join("\n")

        const blob = new Blob([csvContent], { type: "text/csv" })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = filename
        a.click()
        window.URL.revokeObjectURL(url)
    }

    const getStatusBadge = (status: string) => {
        const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
            pending: "secondary",
            approved: "default",
            rejected: "destructive",
            active: "default",
            cancelled: "destructive",
            paused: "outline",
        }
        return <Badge variant={variants[status] || "default"}>{status}</Badge>
    }

    if (loading) {
        return (
            <div className="container py-12">
                <div className="flex items-center justify-center min-h-[400px]">
                    <p className="text-muted-foreground">Loading...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="container py-8 max-w-7xl">
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
                    <p className="text-muted-foreground">Manage prescriptions, subscriptions, and orders</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search by name or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                </div>

                <Tabs defaultValue="prescriptions" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="prescriptions">
                            Prescriptions ({prescriptions.length})
                        </TabsTrigger>
                        <TabsTrigger value="subscriptions">
                            Subscriptions ({subscriptions.length})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="prescriptions" className="space-y-4">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle>Prescription Requests</CardTitle>
                                    <CardDescription>All prescription survey submissions</CardDescription>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => exportToCSV(filteredPrescriptions, "prescriptions.csv")}
                                >
                                    <Download className="mr-2 h-4 w-4" />
                                    Export CSV
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Date</TableHead>
                                            <TableHead>Name</TableHead>
                                            <TableHead>Email</TableHead>
                                            <TableHead>Phone</TableHead>
                                            <TableHead>Product</TableHead>
                                            <TableHead>Weight</TableHead>
                                            <TableHead>Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredPrescriptions.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={7} className="text-center text-muted-foreground">
                                                    No prescriptions found
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            filteredPrescriptions.map((prescription) => (
                                                <TableRow key={prescription.id}>
                                                    <TableCell className="text-sm">
                                                        {new Date(prescription.created_at).toLocaleDateString()}
                                                    </TableCell>
                                                    <TableCell className="font-medium">{prescription.full_name}</TableCell>
                                                    <TableCell>{prescription.email}</TableCell>
                                                    <TableCell>{prescription.phone}</TableCell>
                                                    <TableCell className="capitalize">{prescription.selected_product}</TableCell>
                                                    <TableCell className="text-sm">
                                                        {prescription.current_weight} → {prescription.goal_weight} lbs
                                                    </TableCell>
                                                    <TableCell>{getStatusBadge(prescription.status)}</TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="subscriptions" className="space-y-4">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle>Active Subscriptions</CardTitle>
                                    <CardDescription>Monthly prescription subscriptions</CardDescription>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => exportToCSV(filteredSubscriptions, "subscriptions.csv")}
                                >
                                    <Download className="mr-2 h-4 w-4" />
                                    Export CSV
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Date</TableHead>
                                            <TableHead>Customer</TableHead>
                                            <TableHead>Email</TableHead>
                                            <TableHead>Product</TableHead>
                                            <TableHead>Price</TableHead>
                                            <TableHead>Next Billing</TableHead>
                                            <TableHead>Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredSubscriptions.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={7} className="text-center text-muted-foreground">
                                                    No subscriptions found
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            filteredSubscriptions.map((subscription) => (
                                                <TableRow key={subscription.id}>
                                                    <TableCell className="text-sm">
                                                        {new Date(subscription.created_at).toLocaleDateString()}
                                                    </TableCell>
                                                    <TableCell className="font-medium">{subscription.customer_name}</TableCell>
                                                    <TableCell>{subscription.customer_email}</TableCell>
                                                    <TableCell className="capitalize">{subscription.product}</TableCell>
                                                    <TableCell>${subscription.price}/mo</TableCell>
                                                    <TableCell className="text-sm">
                                                        {subscription.next_billing_date
                                                            ? new Date(subscription.next_billing_date).toLocaleDateString()
                                                            : "N/A"}
                                                    </TableCell>
                                                    <TableCell>{getStatusBadge(subscription.status)}</TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>

                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium">Total Prescriptions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{prescriptions.length}</div>
                            <p className="text-xs text-muted-foreground">
                                {prescriptions.filter((p) => p.status === "pending").length} pending approval
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {subscriptions.filter((s) => s.status === "active").length}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                ${subscriptions.filter((s) => s.status === "active").length * 240}/mo revenue
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                ${subscriptions.filter((s) => s.status === "active").reduce((sum, s) => sum + s.price, 0)}
                            </div>
                            <p className="text-xs text-muted-foreground">Monthly recurring revenue</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
