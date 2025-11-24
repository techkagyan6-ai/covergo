"use client";

import { useMemo } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, limit, query } from 'firebase/firestore';
import ProductCard from "@/components/product/product-card";
import { Button } from "../ui/button";
import Link from "next/link";
import type { Product } from '@/lib/types';

export default function FeaturedProducts() {
  const firestore = useFirestore();
  const productsQuery = useMemoFirebase(() => query(collection(firestore, 'products'), limit(4)), [firestore]);
  const { data: products, isLoading } = useCollection<Product>(productsQuery);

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
          {isLoading && Array.from({length: 4}).map((_, i) => <ProductCard key={i} />)}
          {!isLoading && products?.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
