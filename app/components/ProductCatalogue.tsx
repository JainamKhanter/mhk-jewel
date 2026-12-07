
"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CatalogueProduct } from "../lib/db/queries";
import ProductImage from "./ProductImage";



// const products = await getProductsFromDatabase()

export default function ProductCatalogue({
  products,
}: {
  products: CatalogueProduct[];
}) {
   
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const searchParams = useSearchParams();

const materialFromUrl = searchParams.get("material");

const initialMaterial =
materialFromUrl === "Silver" || materialFromUrl === "Gold"
    ? materialFromUrl
    : "All";

const [material, setMaterial] = useState(initialMaterial);

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))],
    []
  );

  const filteredProducts = products.filter((product) => {
    const matchesSearch = [
      product.name,
      product.category,
      product.subcategory ?? "",
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    const matchesMaterial =
      material === "All" || product.material === material;

    return matchesSearch && matchesCategory && matchesMaterial;
  });

  return (
    <div>
      {/* Search and filters */}
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search jewellery..."
          aria-label="Search jewellery"
          className="w-full border border-black/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-black"
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label="Filter by category"
          className="w-full border border-black/15 bg-transparent px-4 py-3 text-sm"
        >
          <option value="All">All categories</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={material}
          onChange={(event) => setMaterial(event.target.value)}
          aria-label="Filter by material"
          className="w-full border border-black/15 bg-transparent px-4 py-3 text-sm"
        >
          <option value="All">All materials</option>
          <option value="Silver">Silver</option>
          <option value="Gold">Gold</option>
        </select>
      </div>

      {/* Results count */}
      <p className="mt-6 text-sm text-black/50" aria-live="polite">
        {filteredProducts.length}{" "}
        {filteredProducts.length === 1 ? "product" : "products"} found
      </p>

      {/* Product grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-6">
          {filteredProducts.map((product) => (
                <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group"
                >
                <ProductImage
                imageUrl={product.imageUrl}
                name={product.name}
                placeholderLabel={product.subcategory ?? product.category}
                className="aspect-square"
                />

              <div className="pt-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-black/45">
                  {product.material} · {product.melting} Melting
                </p>

                <h2 className="mt-1 font-serif text-lg">
                  {product.name}
                </h2>

                <p className="mt-1 text-sm text-black/50">
                  {product.category}
                </p>

                <p className="mt-3 text-sm underline underline-offset-4">
                  Enquire
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <h2 className="font-serif text-2xl">
            No jewellery found
          </h2>
          <p className="mt-3 text-sm text-black/55">
            Try a different search term or change your filters.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("All");
              setMaterial("All");
            }}
            className="mt-6 border-b border-black pb-1 text-sm"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
