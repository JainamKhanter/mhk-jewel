import {
  pgTable,
  serial,
  varchar,
  text,
  integer,
  numeric,
  timestamp,
  AnyPgColumn,
  pgEnum,
} from "drizzle-orm/pg-core";

export const materialEnum = pgEnum("material", [
  "Gold",
  "Silver",
]);

// 1. Categories and subcategories
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),

  name: varchar("name", { length: 100 }).notNull(),

  slug: varchar("slug", { length: 120 })
    .notNull()
    .unique(),

  parentCategoryId: integer("parent_category_id").references(
    (): AnyPgColumn => categories.id,
    { onDelete: "set null" }
  ),
});

// 2. Products
export const products = pgTable("products", {
  id: serial("id").primaryKey(),

  slug: varchar("slug", { length: 180 })
    .notNull()
    .unique(),

  productCode: varchar("product_code", { length: 80 })
    .unique(),

  name: varchar("name", { length: 200 }).notNull(),

  material: materialEnum("material").notNull(),

  categoryId: integer("category_id")
    .notNull()
    .references(() => categories.id, { onDelete: "restrict" }),

  subcategoryId: integer("subcategory_id").references(
    () => categories.id,
    { onDelete: "set null" }
  ),

  melting: integer("melting").notNull(),

  // Stored inputs only; no price calculation yet.
  makingCharge: numeric("making_charge", {
    precision: 10,
    scale: 2,
  }),

  // Unit and payment-schedule rules will be defined later.
  wastage: numeric("wastage", {
    precision: 8,
    scale: 3,
  }),

  description: text("description").notNull(),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),
});

// 3. Product variants: size and weight
export const productVariants = pgTable("product_variants", {
  id: serial("id").primaryKey(),

  productId: integer("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),

  size: varchar("size", { length: 50 }).notNull(),

  weight: numeric("weight", {
    precision: 10,
    scale: 3,
  }).notNull(),
});

// 4. Product images
export const productImages = pgTable("product_images", {
  id: serial("id").primaryKey(),

  productId: integer("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),

  imageUrl: text("image_url").notNull(),

  altText: varchar("alt_text", { length: 255 }),

  sortOrder: integer("sort_order")
    .default(0)
    .notNull(),
});
