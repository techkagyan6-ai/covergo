"use client"

import * as React from "react"
import Image from "next/image"

import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { cn } from "@/lib/utils"

interface ProductImageSliderProps {
  imageIds: string[];
}

export default function ProductImageSlider({ imageIds }: ProductImageSliderProps) {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
  const [count, setCount] = React.useState(0)
  
  const images = imageIds.map(id => PlaceHolderImages.find(p => p.id === id)).filter(Boolean);

  React.useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])
  
  const handleThumbnailClick = (index: number) => {
    api?.scrollTo(index);
  }

  return (
    <div className="flex flex-col gap-4">
      <Carousel setApi={setApi} className="w-full">
        <CarouselContent>
          {images.map((image, index) => (
            image && (
              <CarouselItem key={index}>
                <Card className="overflow-hidden">
                  <CardContent className="relative aspect-square p-0">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </CardContent>
                </Card>
              </CarouselItem>
            )
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
        <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
      </Carousel>
      <div className="grid grid-cols-5 gap-2">
        {images.map((image, index) => (
          image && (
            <button key={index} onClick={() => handleThumbnailClick(index)} className={cn("overflow-hidden rounded-md border-2", current === index + 1 ? 'border-primary' : 'border-transparent')}>
               <div className="relative aspect-square">
                <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                    sizes="100px"
                />
              </div>
            </button>
          )
        ))}
      </div>
    </div>
  )
}
