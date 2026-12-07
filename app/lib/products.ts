
export type ProductVariant = {
  size: string;
  weight: number;
};

export type Product = {
  slug: string;
  productCode?: string;

  name: string;
  material: "Gold" | "Silver";
  category: string;
  subcategory?: string;

  melting: number;
  makingCharge: number;
  wastage: number;

  description: string;
  images: string[];

  variants: ProductVariant[];
};

export const products: Product[] = [
  {
    slug: "plain-48-payal",
    name: "Plain Payal",
    material: "Silver",
    category: "Payal",
    subcategory: "Plain",

    melting: 48,
    makingCharge: 0,
    wastage: 0,

    description:
      "A classic plain silver payal available in multiple sizes.",
    images: [],

    variants: [
      {
        size: "9",
        weight: 42.5,
      },
      {
        size: "9.5",
        weight: 45.1,
      },
      {
        size: "10",
        weight: 47.8,
      },
    ],
  },

  {
    slug: "gola-48-payal",
    name: "Gola Payal",
    material: "Silver",
    category: "Payal",
    subcategory: "Gola",

    melting: 48,
    makingCharge: 0,
    wastage: 0,

    description:
      "A traditional gola-style silver payal available in multiple sizes.",
    images: [],

    variants: [
      {
        size: "9",
        weight: 50.2,
      },
      {
        size: "9.5",
        weight: 53.0,
      },
      {
        size: "10",
        weight: 55.7,
      },
    ],
  },

  {
    slug: "plain-70-payal",
    name: "Plain Payal",
    material: "Silver",
    category: "Payal",
    subcategory: "Plain",

    melting: 70,
    makingCharge: 0,
    wastage: 0,

    description:
      "A plain silver payal crafted in 70 melting silver.",
    images: [],

    variants: [
      {
        size: "9",
        weight: 38.1,
      },
      {
        size: "9.5",
        weight: 40.4,
      },
      {
        size: "10",
        weight: 42.8,
      },
    ],
  },

  {
    slug: "gold-heritage-earrings",
    name: "Gold Heritage Earrings",
    material: "Gold",
    category: "Earrings",

    melting: 92,
    makingCharge: 0,
    wastage: 0,

    description:
      "Classic gold earrings inspired by timeless traditional craftsmanship.",
    images: [],

    variants: [
      {
        size: "Standard",
        weight: 4.82,
      },
    ],
  },
];

// export function formatPrice(price: number) {
//   if (price === 0) {
//     return "Enquire";
//   }

//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 0,
//   }).format(price);
// }

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
