
"use server";

import { createProduct } from "@/app/lib/db/product-actions";

export async function createProductAction(formData: FormData) {
  const rawVariants = formData.get("variants");

  let variants: unknown;

  try {
    variants = JSON.parse(
      typeof rawVariants === "string" ? rawVariants : "[]"
    );
  } catch {
    return {
      success: false as const,
      error: "Invalid variants data.",
    };
  }

  const rawCategoryId = formData.get("categoryId");
  const rawSubcategoryId = formData.get("subcategoryId");
  const rawMelting = formData.get("melting");

  const input = {
    slug: formData.get("slug"),
    name: formData.get("name"),
    material: formData.get("material"),
    categoryId: Number(rawCategoryId),
    subcategoryId:
      typeof rawSubcategoryId === "string" && rawSubcategoryId !== ""
        ? Number(rawSubcategoryId)
        : null,
    melting: Number(rawMelting),
    makingCharge: formData.get("makingCharge") || null,
    wastage: formData.get("wastage") || null,
    description: formData.get("description"),
    variants,
  };

  return createProduct(input);
}
