import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import StarRating from "./star-rating";
import { Badge } from "../ui/badge";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const image = PlaceHolderImages.find(p => p.id === product.images[0]);
  const averageRating = product.reviews.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;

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
            <div className="flex items-center gap-2">
                <StarRating rating={averageRating} />
                <span className="text-xs text-muted-foreground">({product.reviews.length})</span>
            </div>
            <p className="font-semibold text-primary">${product.basePrice.toFixed(2)}</p>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
