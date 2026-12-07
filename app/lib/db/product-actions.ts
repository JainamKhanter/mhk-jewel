
import { eq } from "drizzle-orm";
import { db } from "./index";
import {
  categories,
  products,
  productVariants,
} from "./schema";
import { createProductSchema } from "./product-validation";

export async function createProduct(input: unknown) {
  const validation = createProductSchema.safeParse(input);

  if (!validation.success) {
    return {
      success: false as const,
      error: "Invalid product details",
      fieldErrors: validation.error.flatten().fieldErrors,
    };
  }

  const data = validation.data;

  try {
    return await db.transaction(async (tx) => {
      const [category] = await tx
        .select()
        .from(categories)
        .where(eq(categories.id, data.categoryId))
        .limit(1);

      if (!category) {
        return {
          success: false as const,
          error: "Selected category does not exist",
        };
      }

      if (data.subcategoryId != null) {
        const [subcategory] = await tx
          .select()
          .from(categories)
          .where(eq(categories.id, data.subcategoryId))
          .limit(1);

        if (!subcategory) {
          return {
            success: false as const,
            error: "Selected subcategory does not exist",
          };
        }

        if (subcategory.parentCategoryId !== data.categoryId) {
          return {
            success: false as const,
            error: "Subcategory does not belong to the selected category",
          };
        }
      }

      const [product] = await tx
        .insert(products)
        .values({
          slug: data.slug,
          name: data.name,
          material: data.material,
          categoryId: data.categoryId,
          subcategoryId: data.subcategoryId ?? null,
          melting: data.melting,
          makingCharge: data.makingCharge ?? null,
          wastage: data.wastage ?? null,
          description: data.description,
        })
        .returning();

      if (data.variants.length > 0) {
        await tx.insert(productVariants).values(
          data.variants.map((variant) => ({
            productId: product.id,
            size: variant.size,
            weight: variant.weight,
          }))
        );
      }

      return {
        success: true as const,
        product,
      };
    });
  } catch (error) {
    console.error("Product creation failed:", error);

    return {
      success: false as const,
      error: "Could not create product. Check that its slug and product code are unique.",
    };
  }
}
