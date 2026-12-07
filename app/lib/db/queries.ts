
import { db } from "./index";
import { categories, products, productVariants } from "./schema";
import { eq, asc, desc} from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { productImages } from "./schema";



export async function getProductFromDatabase(slug: string) {
  const result = await db
    .select({
      id: products.id,
      slug: products.slug,
      name: products.name,
      material: products.material,
      description: products.description,
      melting: products.melting,
      category: categories.name,
      subcategory: subcategories.name,
      imageUrl: db
        .select({ imageUrl: productImages.imageUrl })
        .from(productImages)
        .where(eq(productImages.productId, products.id))
        .orderBy(asc(productImages.sortOrder), asc(productImages.id))
        .limit(1)
        .as("primary_image"),
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(
      subcategories,
      eq(products.subcategoryId, subcategories.id)
    )
    .where(eq(products.slug, slug))
    .limit(1);

  if (result.length === 0) {
    return null;
  }

  const product = result[0];

  const variants = await db
    .select({
      size: productVariants.size,
      weight: productVariants.weight,
    })
    .from(productVariants)
    .where(eq(productVariants.productId, product.id));

  return {
    ...product,
    variants,
  };
}




const subcategories = alias(categories, "subcategories");

export async function getProductsFromDatabase() {
  const result = await db
    .select({
      id: products.id,
      slug: products.slug,
      name: products.name,
      material: products.material,
      category: categories.name,
      subcategory: subcategories.name,
      melting: products.melting,
      description: products.description,
      imageUrl: db
        .select({ imageUrl: productImages.imageUrl })
        .from(productImages)
        .where(eq(productImages.productId, products.id))
        .orderBy(asc(productImages.sortOrder), asc(productImages.id))
        .limit(1)
        .as("primary_image"),
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(
      subcategories,
      eq(products.subcategoryId, subcategories.id)
    )
    .orderBy(asc(products.name));

    console.log("Products fetched from database:", result);
  return result;
}


export async function getNewArrivalsFromDatabase() {
  const result = await db
    .select({
      id: products.id,
      slug: products.slug,
      name: products.name,
      material: products.material,
      category: categories.name,
      subcategory: subcategories.name,
      melting: products.melting,
      description: products.description,
      imageUrl: db
        .select({ imageUrl: productImages.imageUrl })
        .from(productImages)
        .where(eq(productImages.productId, products.id))
        .orderBy(asc(productImages.sortOrder), asc(productImages.id))
        .limit(1)
        .as("primary_image"),
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(
      subcategories,
      eq(products.subcategoryId, subcategories.id)
    )
    .orderBy(desc(products.createdAt), desc(products.id))
    .limit(4);

  return result;
}


export async function getCategoriesFromDatabase() {
  return await db
    .select({
      id: categories.id,
      name: categories.name,
      parentCategoryId: categories.parentCategoryId,
    })
    .from(categories)
    .orderBy(asc(categories.name));
}



export type CatalogueProduct = Awaited<
  ReturnType<typeof getProductsFromDatabase>
>[number];

