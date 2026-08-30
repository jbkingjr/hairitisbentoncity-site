import Image from "next/image";
import { productBrands } from "@/lib/site";

function BrandCells({ clone = false }: { clone?: boolean }) {
  return (
    <ul
      className="flex"
      {...(clone
        ? { "aria-hidden": true, "data-marquee-clone": "" }
        : { "aria-label": "Professional brands used at Hair It Is" })}
    >
      {productBrands.map((brand) => (
        <li
          key={`${clone ? "clone-" : ""}${brand.file}`}
          className="brand-marquee-cell flex h-48 w-[100cqi] shrink-0 items-center justify-center px-3 py-4 sm:h-56 sm:w-[50cqi] lg:w-[calc(100cqi/3)]"
        >
          <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-sm border border-border bg-surface px-5 py-5">
            <div
              className="flex items-center justify-center"
              style={{
                width: `${brand.display.maxWidth * 100}%`,
                height: `${brand.display.maxHeight * 100}%`,
                transform: `scale(${brand.display.scale})`,
              }}
            >
              <Image
                src={`/images/product_brands/${brand.file}`}
                alt={clone ? "" : `${brand.name} logo`}
                width={brand.width}
                height={brand.height}
                unoptimized={brand.file.endsWith(".gif")}
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function BrandMarquee() {
  return (
    <section
      aria-labelledby="brands-heading"
      className="border-y border-border bg-surface-muted py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="brands-heading"
          className="text-center font-serif text-2xl tracking-tight text-foreground sm:text-3xl"
        >
          Professional Brands We Use
        </h2>
      </div>

      <div
        className="brand-marquee @container mt-8 overflow-hidden"
        tabIndex={0}
        aria-label="Professional brand logos. Movement pauses while this area is focused or hovered."
      >
        <div className="brand-marquee-track flex w-max">
          <BrandCells />
          <BrandCells clone />
        </div>
      </div>
    </section>
  );
}
