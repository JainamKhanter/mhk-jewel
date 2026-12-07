
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { getCategoriesFromDatabase } from "@/app/lib/db/queries";
import AddProductForm from "./AddProductForm";

export default async function NewProductPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/admin/login");
  }

  const categories = await getCategoriesFromDatabase();

  return <AddProductForm categories={categories} />;
}
