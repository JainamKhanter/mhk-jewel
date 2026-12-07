
import Link from "next/link";
// import ImagePlaceholder from "../../components/ImagePlaceholder";
import { getProductFromDatabase } from "@/app/lib/db/queries";
import ProductImage from "../../components/ProductImage";


export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = await getProductFromDatabase(slug);

  if (!product) {
    return (
      <main className="min-h-screen bg-[#faf9f6] px-6 py-24 text-[#1c1c1c] lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-black/50">
            MHK Jewellery
          </p>

          <h1 className="mt-4 font-serif text-5xl">
            Product Not Found
          </h1>

          <p className="mt-6 text-black/60">
            The product you are looking for does not exist.
          </p>

          <Link
            href="/products"
            className="mt-8 inline-block border-b border-black pb-1 text-sm"
          >
            Back to Jewellery
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf9f6] px-6 py-16 text-[#1c1c1c] lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Breadcrumb */}
        <Link
          href="/products"
          className="text-sm text-black/50 transition-opacity hover:opacity-70"
        >
          ← Back to Jewellery
        </Link>

        {/* Product */}
        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Product Image */}
          
        {/* Product Image */}
        <ProductImage
        imageUrl={product.imageUrl}
        name={product.name}
        placeholderLabel={product.name}
        className="aspect-square"
        />


          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.3em] text-black/50">
              {product.category}
            </p>

            <h1 className="mt-4 font-serif text-4xl sm:text-5xl">
              {product.name}
            </h1>

            <p className="mt-5 text-sm uppercase tracking-[0.2em] text-black/45">
              {product.material}
            </p>

            <p className="mt-3 text-sm uppercase tracking-[0.2em] text-black/45">
            {product.melting} Melting
            </p>



            {/* <p className="mt-8 text-xl">
              Enquire
            </p> */}

            <div className="mt-8 border-t border-black/10 pt-8">
              <p className="leading-7 text-black/60">
                {product.description}
              </p>
            </div>

            
            <div className="mt-8 border-t border-black/10 pt-6">
            <h2 className="font-serif text-xl">Available Sizes</h2>

            {product.variants.length > 0 ? (
                <div className="mt-4 space-y-3">
                {product.variants.map((variant, index) => (
                    <div
                    key={`${variant.size}-${index}`}
                    className="flex items-center justify-between border-b border-black/10 pb-3 text-sm"
                    >
                    <span>Size {variant.size}</span>
                    <span>{variant.weight} g</span>
                    </div>
                ))}
                </div>
            ) : (
                <p className="mt-4 text-sm text-black/50">
                Please enquire for available sizes and weights.
                </p>
            )}
            </div>


            <button className="mt-10 w-full bg-[#1c1c1c] px-8 py-4 text-sm tracking-wider text-white transition-opacity hover:opacity-90 sm:w-fit">
              ENQUIRE ABOUT THIS PIECE
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
