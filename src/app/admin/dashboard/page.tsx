import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold font-headline mb-6">Admin Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle>Welcome, Admin!</CardTitle>
          <CardDescription>
            This is your control center. Manage products, orders, and view analytics.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>More widgets and stats coming soon!</p>
        </CardContent>
      </Card>
    </div>
  )
}
