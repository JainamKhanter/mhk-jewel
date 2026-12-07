import ImagePlaceholder from "./ImagePlaceholder";
import Link from "next/link";

const collections = [
  {
    title: "Silver Jewellery",
    description: "Timeless pieces crafted for everyday elegance.",
    label: "SILVER",
    href: "/products?material=Silver",
  },
  {
    title: "Gold Jewellery",
    description: "Classic designs for moments worth celebrating.",
    label: "GOLD",
    href: "/products?material=Gold",
  },
  {
    title: "New Arrivals",
    description: "Discover the latest additions to the MHK collection.",
    label: "NEW",
    href: "/#featured",
  },
];



export default function Collections() {
  return (
    <section
      id="collections"
      className="px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-black/50">
              Explore
            </p>

            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
              Our Collections
            </h2>
          </div>

            <Link
                href="/collections"
                className="hidden border-b border-black pb-1 text-sm md:block"
                >
                View all
            </Link>
         </div>

        {/* Collection Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {collections.map((collection) => (
            <Link
                href={collection.href}
                key={collection.title}
                className="group"
            >
              <ImagePlaceholder
                label={collection.label}
                className="aspect-4/5 transition-transform duration-700 group-hover:scale-[1.02]"
              />

              <div className="pt-5">
                <h3 className="font-serif text-2xl">
                  {collection.title}
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-black/55">
                  {collection.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
