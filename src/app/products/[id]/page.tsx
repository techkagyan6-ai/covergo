import { getProductById } from "@/lib/data";
import ProductPageClient from "@/components/product/product-page-client";
import { notFound } from "next/navigation";

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProductById(params.id);

  if (!product) {
    notFound();
  }

  return <ProductPageClient product={product} />;
}
