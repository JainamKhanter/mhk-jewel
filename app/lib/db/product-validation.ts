
import { z } from "zod";

const variantSchema = z.object({
  size: z.string().trim().min(1, "Size is required"),
  weight: z
    .string()
    .trim()
    .regex(/^\d+(\.\d{1,3})?$/, "Enter a valid weight")
    .refine((value) => Number(value) > 0, {
      message: "Weight must be greater than zero",
    }),
});

export const createProductSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens"),

  name: z.string().trim().min(1, "Product name is required").max(200),

  material: z.enum(["Gold", "Silver"]),

  categoryId: z.number().int().positive(),

  subcategoryId: z.number().int().positive().nullable().optional(),

  melting: z.number().int().positive(),

  makingCharge: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid making charge")
    .nullable()
    .optional(),

  wastage: z
    .string()
    .regex(/^\d+(\.\d{1,3})?$/, "Enter valid wastage")
    .nullable()
    .optional(),

  description: z.string().trim().min(1, "Description is required"),

  variants: z.array(variantSchema),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
