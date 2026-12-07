
import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";
import { categories, products, productVariants } from "@/app/lib/db/schema";
import { eq } from "drizzle-orm";

export async function POST() {
  try {
    // 1. Find the Payal category, or create it.
    let [category] = await db
      .select()
      .from(categories)
      .where(eq(categories.slug, "payal"))
      .limit(1);

    if (!category) {
      [category] = await db
        .insert(categories)
        .values({
          name: "Payal",
          slug: "payal",
        })
        .returning();
    }

    // 2. Find the sample product, or create it.
    let [product] = await db
      .select()
      .from(products)
      .where(eq(products.slug, "plain-48-payal"))
      .limit(1);

    if (!product) {
      [product] = await db
        .insert(products)
        .values({
          slug: "plain-48-payal",
          name: "Plain Payal",
          material: "Silver",
          categoryId: category.id,
          melting: 48,
          makingCharge: "0",
          wastage: "0",
          description: "A simple silver payal.",
        })
        .returning();
    }

    // 3. Add one sample size and weight if it doesn't exist.
    const [existingVariant] = await db
      .select()
      .from(productVariants)
      .where(eq(productVariants.productId, product.id))
      .limit(1);

    if (!existingVariant) {
      await db.insert(productVariants).values({
        productId: product.id,
        size: "9",
        weight: "42.500",
      });
    }

    return NextResponse.json({
      success: true,
      message: "Sample jewellery data is ready.",
      productSlug: product.slug,
    });
  } catch (error) {
    console.error("Seeding failed:", error);

    return NextResponse.json(
      { success: false, message: "Failed to seed sample data." },
      { status: 500 }
    );
  }
}
