import { getProducts } from "@/lib/data";
import ProductCard from "@/components/product/product-card";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold font-headline mb-8">All Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
