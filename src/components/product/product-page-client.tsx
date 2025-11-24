"use client";

import type { Product } from "@/lib/types";
import { useState, useEffect } from "react";
import ProductImageSlider from "./product-image-slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "../ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import StarRating from "./star-rating";
import { useCart } from "@/context/cart-context";
import { CheckCircle, ShieldCheck, Tag, ThumbsUp } from "lucide-react";
import ReviewSummary from "./review-summary";
import { cn } from "@/lib/utils";

export default function ProductPageClient({ product }: { product: Product }) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants?.[0]?.type);
  const [selectedBrand, setSelectedBrand] = useState<string | undefined>(product.variants?.[0]?.brands[0].name);
  const [selectedSeries, setSelectedSeries] = useState<string | undefined>(product.variants?.[0]?.brands[0].series[0].name);
  const [selectedModel, setSelectedModel] = useState<string | undefined>(product.variants?.[0]?.brands[0].series[0].models[0].name);
  const [purchaseOption, setPurchaseOption] = useState(1);
  const [currentPrice, setCurrentPrice] = useState(product.basePrice);

  const { addToCart } = useCart();
  
  const hasVariants = product.variants && product.variants.length > 0;
  
  const variantOptions = hasVariants ? product.variants.map(v => v.type) : [];
  const brandOptions = hasVariants ? product.variants?.find(v => v.type === selectedVariant)?.brands || [] : [];
  const seriesOptions = hasVariants ? brandOptions.find(b => b.name === selectedBrand)?.series || [] : [];
  const modelOptions = hasVariants ? seriesOptions.find(s => s.name === selectedSeries)?.models || [] : [];

  useEffect(() => {
    if (!hasVariants) {
        setCurrentPrice(product.basePrice);
        return;
    }
    const variantData = product.variants.find(v => v.type === selectedVariant);
    const brandData = variantData?.brands.find(b => b.name === selectedBrand);
    const seriesData = brandData?.series.find(s => s.name === selectedSeries);
    const modelData = seriesData?.models.find(m => m.name === selectedModel);

    if(modelData) {
      setCurrentPrice(product.basePrice + modelData.priceModifier);
    }
  }, [selectedVariant, selectedBrand, selectedSeries, selectedModel, product.basePrice, product.variants, hasVariants]);
  
  useEffect(() => {
      if (!hasVariants) return;
      const currentVariant = product.variants.find(v => v.type === selectedVariant);
      if (currentVariant && !currentVariant.brands.find(b => b.name === selectedBrand)) {
          setSelectedBrand(currentVariant.brands[0]?.name);
      }
  }, [selectedVariant, selectedBrand, product.variants, hasVariants]);

  useEffect(() => {
      if (!hasVariants) return;
      const currentBrand = product.variants.find(v => v.type === selectedVariant)?.brands.find(b => b.name === selectedBrand);
      if (currentBrand && !currentBrand.series.find(s => s.name === selectedSeries)) {
          setSelectedSeries(currentBrand.series[0]?.name);
      }
  }, [selectedBrand, selectedSeries, selectedVariant, product.variants, hasVariants]);
  
  useEffect(() => {
      if (!hasVariants) return;
      const currentSeries = product.variants.find(v => v.type === selectedVariant)?.brands.find(b => b.name === selectedBrand)?.series.find(s => s.name === selectedSeries);
      if (currentSeries && !currentSeries.models.find(m => m.name === selectedModel)) {
          setSelectedModel(currentSeries.models[0]?.name);
      }
  }, [selectedSeries, selectedModel, selectedBrand, selectedVariant, product.variants, hasVariants, seriesOptions]);


  const handleAddToCart = () => {
    const itemToAdd = {
        productId: product.id,
        name: product.name,
        image: product.images?.[0] || 'default-case',
        variant: selectedVariant || 'Standard',
        model: selectedModel || 'One Size',
        price: currentPrice
    };
    addToCart(itemToAdd, purchaseOption);
  };

  const averageRating = product.reviews && product.reviews.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;

  const priceOptions = [
      { quantity: 1, discount: 0, label: "Buy 1" },
      { quantity: 2, discount: 0.1, label: "Buy 2, Get 10% OFF" },
      { quantity: 3, discount: 0.15, label: "Buy 3, Get 15% OFF" },
  ];

  const getPriceForOption = (quantity: number) => {
    const option = priceOptions.find(p => p.quantity === quantity);
    const total = currentPrice * quantity;
    if (option) {
        return total * (1 - option.discount);
    }
    return total;
  };
  
  return (
    <div className="container py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <ProductImageSlider imageIds={product.images || []} />

        <div className="flex flex-col gap-6">
          <h1 className="font-headline text-3xl md:text-4xl font-bold">{product.name}</h1>
          
          {product.reviews && product.reviews.length > 0 && (
            <div className="flex items-center gap-2">
                <StarRating rating={averageRating} />
                <span className="text-sm text-muted-foreground">({product.reviews.length} reviews)</span>
            </div>
          )}
          
          <p className="text-gray-500 dark:text-gray-400">{product.description}</p>
          
          {/* Purchase Options */}
          <RadioGroup value={String(purchaseOption)} onValueChange={(val) => setPurchaseOption(Number(val))} className="grid grid-cols-1 gap-4">
              {priceOptions.map(opt => (
                <Label key={opt.quantity} htmlFor={`q-${opt.quantity}`} className={cn("flex items-center justify-between rounded-lg border p-4 cursor-pointer transition-all", purchaseOption === opt.quantity && "border-primary ring-2 ring-primary")}>
                    <div className="flex items-center gap-4">
                        <RadioGroupItem value={String(opt.quantity)} id={`q-${opt.quantity}`} />
                        <div>
                            <span className="font-semibold">{opt.label}</span>
                            {opt.discount > 0 && <span className="ml-2 text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{`SAVE ${opt.discount * 100}%`}</span>}
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="font-bold text-lg text-primary">${(getPriceForOption(opt.quantity) / opt.quantity).toFixed(2)}/each</span>
                        <p className="text-sm text-muted-foreground line-through">${(currentPrice * opt.quantity).toFixed(2)}</p>
                    </div>
                </Label>
              ))}
          </RadioGroup>

          <div className="bg-primary/10 border-l-4 border-primary text-primary-foreground p-4 rounded-r-lg">
                <p className="font-bold flex items-center gap-2"><Tag className="h-5 w-5 text-primary" /> Extra 10% OFF on UPI Payment</p>
          </div>
          
          {hasVariants && (
            <>
                {/* Variant Selection */}
                <div className="space-y-4">
                    <h3 className="font-semibold font-headline">Type</h3>
                    <RadioGroup value={selectedVariant} onValueChange={setSelectedVariant} className="flex gap-4">
                        {variantOptions.map(v => (
                            <Label key={v} htmlFor={v} className={cn("flex-1 text-center rounded-md border p-3 cursor-pointer transition-all", selectedVariant === v && "border-primary ring-2 ring-primary")}>
                                <RadioGroupItem value={v} id={v} className="sr-only" />
                                {v}
                            </Label>
                        ))}
                    </RadioGroup>
                </div>
                
                {/* Model Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                        <SelectTrigger><SelectValue placeholder="Brand" /></SelectTrigger>
                        <SelectContent>{brandOptions.map(b => <SelectItem key={b.name} value={b.name}>{b.name}</SelectItem>)}</SelectContent>
                    </Select>
                    <Select value={selectedSeries} onValueChange={setSelectedSeries}>
                        <SelectTrigger><SelectValue placeholder="Series" /></SelectTrigger>
                        <SelectContent>{seriesOptions.map(s => <SelectItem key={s.name} value={s.name}>{s.name}</SelectItem>)}</SelectContent>
                    </Select>
                    <Select value={selectedModel} onValueChange={setSelectedModel}>
                        <SelectTrigger><SelectValue placeholder="Model" /></SelectTrigger>
                        <SelectContent>{modelOptions.map(m => <SelectItem key={m.name} value={m.name}>{m.name}</SelectItem>)}</SelectContent>
                    </Select>
                </div>
            </>
          )}
          
          <div className="sticky bottom-0 py-4 bg-background/90 backdrop-blur-sm md:static md:p-0">
             <Button size="lg" className="w-full text-lg" onClick={handleAddToCart} disabled={hasVariants && !selectedModel}>
                Add to Cart - ${getPriceForOption(purchaseOption).toFixed(2)}
            </Button>
          </div>
          
          <div className="flex justify-around text-center text-sm text-muted-foreground mt-4">
              <div className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-primary"/> 30-Day Money Back</div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-primary"/> 1-Year Warranty</div>
              <div className="flex items-center gap-2"><ThumbsUp className="h-5 w-5 text-primary"/> 10,000+ Happy Customers</div>
          </div>
          
          <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
            {product.details && (
                <AccordionItem value="item-1">
                <AccordionTrigger className="font-headline text-lg">Why You’ll Love It</AccordionTrigger>
                <AccordionContent>
                    <div className="prose dark:prose-invert" dangerouslySetInnerHTML={{ __html: product.details }} />
                </AccordionContent>
                </AccordionItem>
            )}
            {product.reviews && product.reviews.length > 0 && (
                <AccordionItem value="item-2">
                <AccordionTrigger className="font-headline text-lg">Reviews</AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-6">
                        <ReviewSummary reviews={product.reviews} />
                        {product.reviews.map(review => (
                            <div key={review.id} className="border-b pb-4">
                                <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-semibold font-headline">{review.author}</h4>
                                    <StarRating rating={review.rating} />
                                </div>
                                <h5 className="font-semibold mb-1">{review.title}</h5>
                                <p className="text-sm text-muted-foreground">{review.text}</p>
                                <p className="text-xs text-muted-foreground mt-2">{review.date}</p>
                            </div>
                        ))}
                    </div>
                </AccordionContent>
                </AccordionItem>
            )}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
