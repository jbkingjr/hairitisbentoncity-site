import Image from "next/image";
import { showcaseImages } from "@/lib/site";

export function ImageShowcase() {
  return (
    <section aria-label="Salon photography" className="px-4 pt-4 sm:px-6 sm:pt-5">
      <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
        {showcaseImages.map((image) => (
          <li key={image.src}>
            <div className="relative aspect-[5/4] overflow-hidden rounded-sm border border-border bg-surface">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                priority
                className="object-cover"
                style={{ objectPosition: image.objectPosition }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
