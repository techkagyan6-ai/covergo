import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function AdminOrdersPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold font-headline mb-6">Manage Orders</h1>
      <Card>
        <CardHeader>
          <CardTitle>All Orders</CardTitle>
          <CardDescription>
            View and manage all customer orders.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Order management table coming soon.</p>
        </CardContent>
      </Card>
    </div>
  )
}
