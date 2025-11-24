"use client";

import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircle, Trash2 } from "lucide-react";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc, serverTimestamp } from "firebase/firestore";
import { useRouter, useParams } from "next/navigation";
import type { Product } from "@/lib/types";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";

const modelSchema = z.object({
  name: z.string().min(1, "Model name is required."),
  priceModifier: z.coerce.number(),
});

const seriesSchema = z.object({
  name: z.string().min(1, "Series name is required."),
  models: z.array(modelSchema).min(1, "At least one model is required."),
});

const brandSchema = z.object({
  name: z.string().min(1, "Brand name is required."),
  series: z.array(seriesSchema).min(1, "At least one series is required."),
});

const variantSchema = z.object({
  type: z.enum(["MagSafe", "Non-MagSafe"]),
  brands: z.array(brandSchema).min(1, "At least one brand is required."),
});

const productFormSchema = z.object({
  name: z.string().min(3, "Product name must be at least 3 characters."),
  description: z.string().optional(),
  basePrice: z.coerce.number().min(0, "Base price must be non-negative."),
  details: z.string().optional(),
  variants: z.array(variantSchema).min(1, "At least one product variant is required."),
  images: z.array(z.string()).optional(),
});

type ProductFormData = z.infer<typeof productFormSchema>;

export default function ProductEditPage() {
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const isNewProduct = id === "new";
  
  const productRef = useMemoFirebase(() => isNewProduct ? null : doc(firestore, 'products', id), [isNewProduct, firestore, id]);
  const { data: product, isLoading: isLoadingProduct } = useDoc<Product>(productRef);

  const form = useForm<ProductFormData>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: "",
      description: "",
      basePrice: 0,
      details: "",
      variants: [{ type: "MagSafe", brands: [{ name: "", series: [{ name: "", models: [{ name: "", priceModifier: 0 }] }] }] }],
      images: [],
    },
  });

  const { fields: variantFields, append: appendVariant, remove: removeVariant } = useFieldArray({ control: form.control, name: "variants" });

  useEffect(() => {
    if (product) {
      form.reset(product as ProductFormData);
    }
  }, [product, form]);

  const onSubmit = (data: ProductFormData) => {
    const docId = isNewProduct ? doc(firestore, 'products', 'new-id').id : id;
    const docRef = doc(firestore, 'products', docId);

    const dataWithTimestamp = {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    }

    if (isNewProduct) {
        setDocumentNonBlocking(docRef, dataWithTimestamp, {});
    } else {
        setDocumentNonBlocking(docRef, data, { merge: true });
    }
    router.push("/admin/products");
  };

  if (isLoadingProduct) {
      return <div>Loading...</div>
  }

  return (
    <Card>
        <CardHeader>
            <CardTitle>{isNewProduct ? "Add New Product" : "Edit Product"}</CardTitle>
            <CardDescription>Fill in the details below. Click save when you're done.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField control={form.control} name="name" render={({ field }) => (
                        <FormItem><FormLabel>Product Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="description" render={({ field }) => (
                        <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="basePrice" render={({ field }) => (
                        <FormItem><FormLabel>Base Price</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="details" render={({ field }) => (
                        <FormItem><FormLabel>Details (HTML)</FormLabel><FormControl><Textarea rows={6} {...field} /></FormControl><FormMessage /></FormItem>
                    )} />

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Variants</h3>
                        {variantFields.map((variantItem, variantIndex) => (
                            <VariantForm key={variantItem.id} form={form} variantIndex={variantIndex} removeVariant={removeVariant} />
                        ))}
                         <Button type="button" variant="outline" size="sm" onClick={() => appendVariant({ type: "Non-MagSafe", brands: [{ name: "", series: [{ name: "", models: [{ name: "", priceModifier: 0 }] }] }] })}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Variant Type
                        </Button>
                    </div>

                    <Button type="submit">Save Product</Button>
                </form>
            </Form>
        </CardContent>
    </Card>
  );
}

// Helper components for nested fields

function VariantForm({ form, variantIndex, removeVariant }: { form: any, variantIndex: number, removeVariant: (index: number) => void }) {
    const { fields: brandFields, append: appendBrand, remove: removeBrand } = useFieldArray({ control: form.control, name: `variants.${variantIndex}.brands` });
    return (
        <Card className="p-4 mb-4 border-dashed">
            <div className="flex justify-between items-center mb-4">
                <FormField control={form.control} name={`variants.${variantIndex}.type`} render={({ field }) => (
                    <FormItem><FormLabel>Variant Type</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <Button type="button" variant="ghost" size="icon" onClick={() => removeVariant(variantIndex)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
            </div>
            {brandFields.map((brandItem, brandIndex) => (
                <BrandForm key={brandItem.id} form={form} variantIndex={variantIndex} brandIndex={brandIndex} removeBrand={removeBrand} />
            ))}
            <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => appendBrand({ name: "", series: [{ name: "", models: [{ name: "", priceModifier: 0 }] }] })}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add Brand
            </Button>
        </Card>
    );
}


function BrandForm({ form, variantIndex, brandIndex, removeBrand }: { form: any, variantIndex: number, brandIndex: number, removeBrand: (index: number) => void }) {
    const { fields: seriesFields, append: appendSeries, remove: removeSeries } = useFieldArray({ control: form.control, name: `variants.${variantIndex}.brands.${brandIndex}.series` });
    return (
        <Card className="p-4 mb-2 bg-muted/30">
             <div className="flex justify-between items-center mb-4">
                <FormField control={form.control} name={`variants.${variantIndex}.brands.${brandIndex}.name`} render={({ field }) => (
                    <FormItem className="flex-1"><FormLabel>Brand</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <Button type="button" variant="ghost" size="icon" onClick={() => removeBrand(brandIndex)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
            </div>
            {seriesFields.map((seriesItem, seriesIndex) => (
                <SeriesForm key={seriesItem.id} form={form} variantIndex={variantIndex} brandIndex={brandIndex} seriesIndex={seriesIndex} removeSeries={removeSeries} />
            ))}
            <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => appendSeries({ name: "", models: [{ name: "", priceModifier: 0 }] })}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add Series
            </Button>
        </Card>
    );
}

function SeriesForm({ form, variantIndex, brandIndex, seriesIndex, removeSeries }: { form: any, variantIndex: number, brandIndex: number, seriesIndex: number, removeSeries: (index: number) => void }) {
    const { fields: modelFields, append: appendModel, remove: removeModel } = useFieldArray({ control: form.control, name: `variants.${variantIndex}.brands.${brandIndex}.series.${seriesIndex}.models` });
    return (
        <Card className="p-4 mb-2 bg-background">
             <div className="flex justify-between items-center mb-4">
                <FormField control={form.control} name={`variants.${variantIndex}.brands.${brandIndex}.series.${seriesIndex}.name`} render={({ field }) => (
                    <FormItem className="flex-1"><FormLabel>Series</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                 <Button type="button" variant="ghost" size="icon" onClick={() => removeSeries(seriesIndex)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
            </div>
            {modelFields.map((modelItem, modelIndex) => (
                <div key={modelItem.id} className="flex gap-2 items-end mb-2">
                    <FormField control={form.control} name={`variants.${variantIndex}.brands.${brandIndex}.series.${seriesIndex}.models.${modelIndex}.name`} render={({ field }) => (
                        <FormItem className="flex-1"><FormLabel>Model</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name={`variants.${variantIndex}.brands.${brandIndex}.series.${seriesIndex}.models.${modelIndex}.priceModifier`} render={({ field }) => (
                        <FormItem><FormLabel>Price Modifier</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeModel(modelIndex)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </div>
            ))}
            <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => appendModel({ name: "", priceModifier: 0 })}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add Model
            </Button>
        </Card>
    );
}
