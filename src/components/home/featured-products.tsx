import { getProducts } from "@/lib/data";
import ProductCard from "@/components/product/product-card";
import { Button } from "../ui/button";
import Link from "next/link";

export default async function FeaturedProducts() {
  const products = await getProducts();

  return (
    <section className="py-12 md:py-20 bg-muted/40">
      <div className="container">
        <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold font-headline">Top Products</h2>
            <Button variant="outline" asChild>
                <Link href="/products">View All</Link>
            </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
