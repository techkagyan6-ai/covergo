"use client";

import { useMemo, useState } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";
import { Edit, PlusCircle, Trash2, Upload } from "lucide-react";
import type { Product } from '@/lib/types';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { doc } from 'firebase/firestore';
import { BulkUploadDialog } from './bulk-upload-dialog';

function ProductRow({ product }: { product: Product & { id: string } }) {
    const firestore = useFirestore();

    const deleteProduct = () => {
        if (confirm(`Are you sure you want to delete "${product.name}"?`)) {
            const productRef = doc(firestore, 'products', product.id);
            deleteDocumentNonBlocking(productRef);
        }
    };

    const getBrands = () => {
        if (!product.variants) return 'N/A';
        const brands = new Set<string>();
        product.variants.forEach(v => v.brands.forEach(b => brands.add(b.name)));
        return Array.from(brands).join(', ');
    }

    return (
        <TableRow>
            <TableCell className="font-medium">{product.name}</TableCell>
            <TableCell>{getBrands()}</TableCell>
            <TableCell>${product.basePrice.toFixed(2)}</TableCell>
            <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                    <Button variant="outline" size="icon" asChild>
                        <Link href={`/admin/products/edit/${product.id}`}>
                            <Edit className="h-4 w-4" />
                        </Link>
                    </Button>
                    <Button variant="destructive" size="icon" onClick={deleteProduct}>
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            </TableCell>
        </TableRow>
    );
}

export default function AdminProductsPage() {
    const firestore = useFirestore();
    const [isBulkUploadOpen, setIsBulkUploadOpen] = useState(false);
    const productsQuery = useMemoFirebase(() => collection(firestore, 'products'), [firestore]);
    const { data: products, isLoading } = useCollection<Product>(productsQuery);

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold font-headline">Manage Products</h1>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setIsBulkUploadOpen(true)}>
                        <Upload className="mr-2 h-4 w-4" /> Bulk Upload
                    </Button>
                    <Button asChild>
                        <Link href="/admin/products/edit/new">
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Product
                        </Link>
                    </Button>
                </div>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>All Products</CardTitle>
                    <CardDescription>
                        Add, edit, or delete products and their variants.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Brands</TableHead>
                                <TableHead>Base Price</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading && (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center">Loading products...</TableCell>
                                </TableRow>
                            )}
                            {!isLoading && products && products.map((product) => (
                                <ProductRow key={product.id} product={product} />
                            ))}
                            {!isLoading && (!products || products.length === 0) && (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center">No products found.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
             <BulkUploadDialog isOpen={isBulkUploadOpen} onClose={() => setIsBulkUploadOpen(false)} />
        </div>
    );
}
