
import ProductCatalogue from "../components/ProductCatalogue";
import { getProductsFromDatabase } from "../lib/db/queries";





export default async function ProductsPage() {

  const products = await getProductsFromDatabase();

  return (
    <main className="min-h-screen bg-[#faf9f6] px-6 py-24 text-[#1c1c1c] lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-black/50">
            MHK Jewellery
          </p>

          <h1 className="mt-4 font-serif text-5xl sm:text-6xl">
            Jewellery
          </h1>

          <p className="mt-6 text-base leading-7 text-black/60">
            Explore our collection of thoughtfully selected silver and
            gold jewellery.
          </p>
        </div>

        <ProductCatalogue products={products}/>
      </div>
    </main>
  );
}
