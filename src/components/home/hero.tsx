import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero-banner");

  return (
    <section className="relative h-[60vh] md:h-[calc(100vh-4rem)] w-full">
      {heroImage && 
        <Image 
          src={heroImage.imageUrl} 
          alt={heroImage.description} 
          fill 
          className="object-cover" 
          priority
          data-ai-hint={heroImage.imageHint}
        />
      }
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
        <h1 className="text-4xl md:text-6xl font-extrabold font-headline leading-tight mb-4 animate-fade-in-down">
          Ultimate Protection, Unmatched Clarity
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mb-8 animate-fade-in-up">
          Discover our Anti-Yellow Magsafe Clear Cases. The perfect blend of style and durability for your device.
        </p>
        <Button size="lg" asChild className="animate-fade-in-up animation-delay-300">
          <Link href="/products/1">Shop The Case</Link>
        </Button>
      </div>
    </section>
  );
}
