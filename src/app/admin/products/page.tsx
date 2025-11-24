import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function AdminProductsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold font-headline mb-6">Manage Products</h1>
      <Card>
        <CardHeader>
          <CardTitle>All Products</CardTitle>
          <CardDescription>
            Add, edit, or delete products and their variants.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Product management interface coming soon.</p>
        </CardContent>
      </Card>
    </div>
  )
}
