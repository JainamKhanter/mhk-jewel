
"use client";

import { useState } from "react";
import Link from "next/link";

type CategoryOption = {
  id: number;
  name: string;
  parentCategoryId: number | null;
};

type VariantInput = {
  size: string;
  weight: string;
};

type ImageInput = {
  imageUrl: string;
  altText: string;
};

type Props = {
  categories: CategoryOption[];
};

export default function AddProductForm({ categories }: Props) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [productCode, setProductCode] = useState("");
  const [material, setMaterial] = useState<"Silver" | "Gold">("Silver");

  const [categoryId, setCategoryId] = useState("");
  const [subcategoryId, setSubcategoryId] = useState("");

  const [melting, setMelting] = useState("");
  const [makingCharge, setMakingCharge] = useState("");
  const [wastage, setWastage] = useState("");
  const [description, setDescription] = useState("");

  const [variants, setVariants] = useState<VariantInput[]>([]);
  const [images, setImages] = useState<ImageInput[]>([
    { imageUrl: "", altText: "" },
  ]);

  const [message, setMessage] = useState("");

  const parentCategories = categories.filter(
    (category) => category.parentCategoryId === null
  );

  const subcategories = categories.filter(
    (category) =>
      category.parentCategoryId === Number(categoryId)
  );

  function generateSlug(value: string) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function updateVariant(
    index: number,
    field: keyof VariantInput,
    value: string
  ) {
    setVariants((current) =>
      current.map((variant, i) =>
        i === index ? { ...variant, [field]: value } : variant
      )
    );
  }

  function updateImage(
    index: number,
    field: keyof ImageInput,
    value: string
  ) {
    setImages((current) =>
      current.map((image, i) =>
        i === index ? { ...image, [field]: value } : image
      )
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage(
      "Form UI is ready. Database saving will be implemented next."
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f5ef] px-6 py-12">
      <div className="mx-auto max-w-4xl">

        <Link
          href="/admin/products"
          className="mb-6 inline-block text-sm text-[#98784b] hover:underline"
        >
          ← Back to Products
        </Link>

        <header className="mb-8 border-b border-[#e6dfd3] pb-6">
          <p className="mb-2 text-xs tracking-[0.3em] text-[#98784b]">
            MHK JEWELLERY
          </p>
          <h1 className="font-serif text-3xl text-[#30291f]">
            Add New Product
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Enter the details of your jewellery piece.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Basic information */}
          <section className="rounded-xl border border-[#e6dfd3] bg-white p-6 shadow-sm">
            <h2 className="mb-5 font-serif text-xl text-[#30291f]">
              1. Basic Information
            </h2>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-gray-700">
                  Product Name *
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSlug(generateSlug(e.target.value));
                  }}
                  placeholder="e.g. Gola Payal"
                  className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-[#98784b]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-700">
                  Slug *
                </label>
                <input
                  required
                  value={slug}
                  onChange={(e) => setSlug(generateSlug(e.target.value))}
                  placeholder="gola-payal"
                  className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-[#98784b]"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Automatically generated from the product name.
                  You can edit it. It must be unique.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-700">
                  Product Code (Optional)
                </label>
                <input
                  value={productCode}
                  onChange={(e) => setProductCode(e.target.value)}
                  placeholder="Enter product code if available"
                  className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-[#98784b]"
                />
              </div>
            </div>
          </section>

          {/* Classification */}
          <section className="rounded-xl border border-[#e6dfd3] bg-white p-6 shadow-sm">
            <h2 className="mb-5 font-serif text-xl text-[#30291f]">
              2. Classification
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-gray-700">
                  Material *
                </label>
                <select
                  value={material}
                  onChange={(e) =>
                    setMaterial(e.target.value as "Silver" | "Gold")
                  }
                  className="w-full rounded-md border border-gray-300 bg-white px-4 py-3"
                >
                  <option value="Silver">Silver</option>
                  <option value="Gold">Gold</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-700">
                  Category *
                </label>
                <select
                  required
                  value={categoryId}
                  onChange={(e) => {
                    setCategoryId(e.target.value);
                    setSubcategoryId("");
                  }}
                  className="w-full rounded-md border border-gray-300 bg-white px-4 py-3"
                >
                  <option value="">Select category</option>
                  {parentCategories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-700">
                  Subcategory
                </label>
                <select
                  value={subcategoryId}
                  onChange={(e) => setSubcategoryId(e.target.value)}
                  disabled={!categoryId || subcategories.length === 0}
                  className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 disabled:bg-gray-100"
                >
                  <option value="">No subcategory</option>
                  {subcategories.map((subcategory) => (
                    <option key={subcategory.id} value={subcategory.id}>
                      {subcategory.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Jewellery specifications */}
          <section className="rounded-xl border border-[#e6dfd3] bg-white p-6 shadow-sm">
            <h2 className="mb-5 font-serif text-xl text-[#30291f]">
              3. Jewellery Specifications
            </h2>

            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label className="mb-2 block text-sm text-gray-700">
                  Melting *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={melting}
                  onChange={(e) => setMelting(e.target.value)}
                  placeholder="e.g. 48"
                  className="w-full rounded-md border border-gray-300 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-700">
                  Making Charge
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={makingCharge}
                  onChange={(e) => setMakingCharge(e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-md border border-gray-300 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-700">
                  Wastage
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.001"
                  value={wastage}
                  onChange={(e) => setWastage(e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-md border border-gray-300 px-4 py-3"
                />
              </div>
            </div>

            <p className="mt-3 text-xs text-gray-500">
              Making charge and wastage are stored as inputs.
              No price calculation is performed.
            </p>
          </section>

          {/* Variants */}
          <section className="rounded-xl border border-[#e6dfd3] bg-white p-6 shadow-sm">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl text-[#30291f]">
                  4. Sizes and Weights
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Add variants only when applicable.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setVariants((current) => [
                    ...current,
                    { size: "", weight: "" },
                  ])
                }
                className="rounded-md border border-[#d8cbb8] px-4 py-2 text-sm text-[#30291f] hover:bg-[#f8f5ef]"
              >
                + Add Variant
              </button>
            </div>

            {variants.length === 0 ? (
              <p className="rounded-md bg-[#f8f5ef] p-4 text-sm text-gray-600">
                No variants added. You can add sizes and weights if this
                product has multiple sizes.
              </p>
            ) : (
              <div className="space-y-3">
                {variants.map((variant, index) => (
                  <div
                    key={index}
                    className="grid items-end gap-3 rounded-md border border-gray-200 p-4 sm:grid-cols-[1fr_1fr_auto]"
                  >
                    <div>
                      <label className="mb-2 block text-sm text-gray-700">
                        Size
                      </label>
                      <input
                        value={variant.size}
                        onChange={(e) =>
                          updateVariant(index, "size", e.target.value)
                        }
                        placeholder="e.g. 9"
                        className="w-full rounded-md border border-gray-300 px-3 py-2.5"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm text-gray-700">
                        Weight (g)
                      </label>
                      <input
                        type="number"
                        min="0.001"
                        step="0.001"
                        value={variant.weight}
                        onChange={(e) =>
                          updateVariant(index, "weight", e.target.value)
                        }
                        placeholder="e.g. 18.500"
                        className="w-full rounded-md border border-gray-300 px-3 py-2.5"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setVariants((current) =>
                          current.filter((_, i) => i !== index)
                        )
                      }
                      className="rounded-md px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Images */}
          <section className="rounded-xl border border-[#e6dfd3] bg-white p-6 shadow-sm">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl text-[#30291f]">
                  5. Product Images
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter image URLs for this product.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setImages((current) => [
                    ...current,
                    { imageUrl: "", altText: "" },
                  ])
                }
                className="rounded-md border border-[#d8cbb8] px-4 py-2 text-sm text-[#30291f] hover:bg-[#f8f5ef]"
              >
                + Add Image
              </button>
            </div>

            <div className="space-y-4">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="rounded-md border border-gray-200 p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-700">
                      Image {index + 1}
                    </p>

                    {images.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setImages((current) =>
                            current.filter((_, i) => i !== index)
                          )
                        }
                        className="text-sm text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <input
                    type="url"
                    value={image.imageUrl}
                    onChange={(e) =>
                      updateImage(index, "imageUrl", e.target.value)
                    }
                    placeholder="https://example.com/image.jpg"
                    className="mb-3 w-full rounded-md border border-gray-300 px-4 py-3"
                  />

                  <input
                    value={image.altText}
                    onChange={(e) =>
                      updateImage(index, "altText", e.target.value)
                    }
                    placeholder="Image description (optional)"
                    className="w-full rounded-md border border-gray-300 px-4 py-3"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Description */}
          <section className="rounded-xl border border-[#e6dfd3] bg-white p-6 shadow-sm">
            <h2 className="mb-5 font-serif text-xl text-[#30291f]">
              6. Description
            </h2>

            <textarea
              required
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the jewellery piece..."
              className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-[#98784b]"
            />
          </section>

          {message && (
            <p role="status" className="rounded-md bg-white p-4 text-sm text-[#514332]">
              {message}
            </p>
          )}

          <div className="flex flex-wrap justify-end gap-3">
            <Link
              href="/admin/products"
              className="rounded-md border border-[#d8cbb8] px-6 py-3 text-sm text-[#30291f]"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="rounded-md bg-[#30291f] px-8 py-3 text-sm tracking-wider text-white hover:bg-[#514332]"
            >
              SAVE PRODUCT
            </button>
          </div>

        </form>
      </div>
    </main>
  );
}
