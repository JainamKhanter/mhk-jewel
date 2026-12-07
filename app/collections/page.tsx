
import ImagePlaceholder from "../components/ImagePlaceholder";
import Link from "next/link";

const collections = [
  {
    title: "Silver Jewellery",
    description:
      "Timeless silver pieces designed for everyday elegance.",
    label: "SILVER",
    href: "/products?material=Silver",
  },
  {
    title: "Gold Jewellery",
    description:
      "Classic gold designs for celebrations and meaningful moments.",
    label: "GOLD",
    href: "/products?material=Gold",
  },
  {
    title: "New Arrivals",
    description:
      "Discover the latest additions to the MHK collection.",
    label: "NEW",
    href: "/#featured",
  },
];

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-[#faf9f6] px-6 py-24 text-[#1c1c1c] lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-black/50">
            Explore MHK
          </p>

          <h1 className="mt-4 font-serif text-5xl sm:text-6xl">
            Our Collections
          </h1>

          <p className="mt-6 text-base leading-7 text-black/60">
            Explore our selection of silver and gold jewellery,
            thoughtfully chosen for everyday elegance and special
            occasions.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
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
                <h2 className="font-serif text-2xl">
                  {collection.title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-black/55">
                  {collection.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
