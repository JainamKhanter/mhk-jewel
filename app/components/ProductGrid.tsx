
import Link from "next/link";
import ProductImage from "./ProductImage";
import { getNewArrivalsFromDatabase } from "../lib/db/queries";

export default async function ProductGrid() {
  const products = await getNewArrivalsFromDatabase();

  return (
    <section
      id="featured"
      className="bg-[#f1eee8] px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-black/50">
            Curated for you
          </p>

          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
            New Arrivals
          </h2>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-6">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group"
              >
                <ProductImage
                  imageUrl={product.imageUrl}
                  name={product.name}
                  placeholderLabel={
                    product.subcategory ?? product.category
                  }
                  className="aspect-square"
                />

                <div className="pt-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-black/45">
                    {product.category}
                  </p>

                  <h3 className="mt-1 font-serif text-lg">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm">
                    Enquire about price
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="py-12 text-sm text-black/55">
            New arrivals will be available soon.
          </p>
        )}
      </div>
    </section>
  );
}
