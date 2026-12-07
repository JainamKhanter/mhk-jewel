
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getProductsFromDatabase } from "@/app/lib/db/queries";

export default async function AdminProductsPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/admin/login");
  }

  const products = await getProductsFromDatabase();

  return (
    <main className="min-h-screen bg-[#f8f5ef] px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#e6dfd3] pb-6">
          <div>
            <Link
              href="/admin"
              className="mb-3 inline-block text-sm text-[#98784b] hover:underline"
            >
              ← Back to Dashboard
            </Link>

            <p className="mb-2 text-xs tracking-[0.3em] text-[#98784b]">
              MHK JEWELLERY
            </p>

            <h1 className="font-serif text-3xl text-[#30291f]">
              Manage Products
            </h1>

            <p className="mt-2 text-sm text-gray-600">
              View all products in your jewellery catalogue.
            </p>
          </div>

          <Link
            href="/admin/products/new"
            className="rounded-md bg-[#30291f] px-5 py-3 text-sm text-white transition hover:bg-[#514332]"
          >
            + Add Product
          </Link>
        </header>

        <section className="mb-6 rounded-xl border border-[#e6dfd3] bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total products</p>
          <p className="mt-1 text-3xl font-semibold text-[#30291f]">
            {products.length}
          </p>
        </section>

        <section className="overflow-hidden rounded-xl border border-[#e6dfd3] bg-white shadow-sm">
          {products.length === 0 ? (
            <div className="p-10 text-center">
              <h2 className="font-serif text-xl text-[#30291f]">
                No products yet
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Add your first product to get started.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-[#f8f5ef] text-[#514332]">
                  <tr>
                    <th className="px-5 py-4 font-medium">Product</th>
                    <th className="px-5 py-4 font-medium">Category</th>
                    <th className="px-5 py-4 font-medium">Material</th>
                    <th className="px-5 py-4 font-medium">Melting</th>
                    <th className="px-5 py-4 font-medium">Slug</th>
                    <th className="px-5 py-4 font-medium">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#eee7dc]">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-[#fdfbf8]">
                      <td className="px-5 py-4">
                        <p className="font-medium text-[#30291f]">
                          {product.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {product.subcategory ?? product.category}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {product.category}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {product.material}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {product.melting}
                      </td>

                      <td className="px-5 py-4 text-gray-500">
                        {product.slug}
                      </td>

                      <td className="px-5 py-4">
                        <Link
                          href={`/admin/products/${product.slug}/edit`}
                          className="font-medium text-[#98784b] hover:underline"
                        >
                          Edit
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
