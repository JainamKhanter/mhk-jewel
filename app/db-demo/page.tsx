
import { getProductFromDatabase } from "@/app/lib/db/queries";

export default async function DatabaseDemoPage() {
  const product = await getProductFromDatabase("plain-48-payal");

  if (!product) {
    return <main className="p-8">Product not found in database.</main>;
  }

  return (
    <main className="mx-auto max-w-3xl p-8">
      <p className="text-sm text-gray-500">
        {product.category} / {product.material}
      </p>

      <h1 className="mt-2 text-3xl font-serif">
        {product.name}
      </h1>

      <p className="mt-4">{product.description}</p>

      <h2 className="mt-8 text-xl font-semibold">Available variants</h2>

      <ul className="mt-3 space-y-2">
        {product.variants.map((variant, index) => (
          <li key={`${variant.size}-${index}`}>
            Size: {variant.size} — Weight: {variant.weight} g
          </li>
        ))}
      </ul>

      <p className="mt-6 text-sm text-gray-500">
        Enquire for details
      </p>
    </main>
  );
}
