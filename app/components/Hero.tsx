import ImagePlaceholder from "./ImagePlaceholder";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative">
      <div className="grid min-h-170 lg:grid-cols-2">
        {/* Hero Content */}
        <div className="flex items-center px-6 py-20 lg:px-16 xl:px-24">
          <div className="max-w-xl">
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.35em] text-black/50">
              MHK Jewellery
            </p>

            <h1 className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Timeless
              <br />
              <span className="italic">Elegance.</span>
            </h1>

            <p className="mt-8 max-w-md text-base leading-7 text-black/60">
              Discover thoughtfully crafted silver and gold jewellery
              designed to become part of your everyday story.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
             
              <Link
                href="/products"
                className="bg-[#1c1c1c] px-8 py-4 text-sm tracking-wider text-white transition-colors hover:bg-black/80"
              > EXPOLRE JEWELLERY
              </Link>

              <Link
                href="/collections"
                className="border border-black/20 px-8 py-4 text-sm tracking-wider transition-colors hover:bg-black hover:text-white"
              > COLLECTIONS
              </Link>

              
            </div>
          </div>
        </div>

        {/* Hero Image Placeholder */}
        <div className="relative min-h-125">
          <ImagePlaceholder
            label="MHK"
            className="h-full min-h-125"
          />

          <div className="absolute bottom-8 left-8 bg-white/90 px-5 py-4 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-[0.25em] text-black/50">
              Featured Collection
            </p>

            <p className="mt-1 font-serif text-lg">
              Silver Essentials
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
