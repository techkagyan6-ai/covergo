"use client"

import { useMemo } from 'react';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import ProductPageClient from "@/components/product/product-page-client";
import { notFound } from "next/navigation";
import { doc } from 'firebase/firestore';
import type { Product } from '@/lib/types';


export default function ProductPage({ params }: { params: { id: string } }) {
  const firestore = useFirestore();
  const id = params.id;
  const productRef = useMemoFirebase(() => doc(firestore, 'products', id), [firestore, id]);
  const { data: product, isLoading } = useDoc<Product>(productRef);

  if (isLoading) {
    return <div>Loading product...</div>;
  }

  if (!product) {
    notFound();
  }

  return <ProductPageClient product={product} />;
}
