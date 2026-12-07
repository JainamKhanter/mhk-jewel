
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import AdminLogoutButton from "./AdminLogoutButton";


export default async function AdminPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[#f8f5ef] px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 border-b border-[#e6dfd3] pb-6">
            <p className="mb-2 text-xs tracking-[0.3em] text-[#98784b]">
            MHK JEWELLERY
            </p>

            <h1 className="font-serif text-3xl text-[#30291f]">
            Admin Dashboard
            </h1>

            <p className="mt-2 text-sm text-gray-600">
            Welcome, {session.user.email ?? "Admin"}.
            </p>

            <div className="mt-5">
            <AdminLogoutButton />
            </div>
        </header>

        <section className="rounded-xl border border-[#e6dfd3] bg-white p-8 shadow-sm">
          <h2 className="font-serif text-xl text-[#30291f]">
            Product Management
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            Your admin area is ready for the jewellery catalogue management
            features.
          </p>

          <p className="mt-4 text-sm text-[#98784b]">
            Next: add and manage products securely.
          </p>
        </section>
      </div>
    </main>
  );
}
