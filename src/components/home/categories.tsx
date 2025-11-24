import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";

const categories = [
  { name: 'Samsung', imageId: 'category-samsung' },
  { name: 'iPhone', imageId: 'category-iphone' },
  { name: 'Google', imageId: 'category-google' },
];

export default function Categories() {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container">
        <h2 className="text-3xl font-bold text-center font-headline mb-8">Shop by Brand</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.map(category => {
            const image = PlaceHolderImages.find(p => p.id === category.imageId);
            return (
              <Link href="#" key={category.name} className="group relative overflow-hidden rounded-lg shadow-md">
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    width={400}
                    height={300}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={image.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-2xl font-bold text-white font-headline">{category.name}</h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
