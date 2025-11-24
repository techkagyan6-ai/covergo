import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import StarRating from "./star-rating";
import { Badge } from "../ui/badge";
import { Skeleton } from "../ui/skeleton";

interface ProductCardProps {
  product?: Product & { id: string };
}

export default function ProductCard({ product }: ProductCardProps) {
  if (!product) {
    return (
      <Card>
        <CardContent className="p-0">
          <Skeleton className="aspect-square w-full" />
          <div className="p-4 space-y-2">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-6 w-1/4" />
          </div>
        </CardContent>
      </Card>
    );
  }

  const image = PlaceHolderImages.find(p => p.id === (product.images?.[0] || 'case-front'));
  const averageRating = product.reviews && product.reviews?.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;
  const reviewCount = product.reviews?.length || 0;

  return (
    <Card className="overflow-hidden transition-shadow duration-300 hover:shadow-xl">
      <Link href={`/products/${product.id}`} className="block">
        <CardContent className="p-0">
          <div className="relative aspect-square w-full">
            {image && (
              <Image
                src={image.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
              />
            )}
          </div>
          <div className="p-4 space-y-2">
            <h3 className="font-headline font-semibold text-lg truncate">{product.name}</h3>
            {reviewCount > 0 && (
                <div className="flex items-center gap-2">
                    <StarRating rating={averageRating} />
                    <span className="text-xs text-muted-foreground">({reviewCount})</span>
                </div>
            )}
            <p className="font-semibold text-primary">${product.basePrice.toFixed(2)}</p>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
