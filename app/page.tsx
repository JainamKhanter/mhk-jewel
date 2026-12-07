
import Hero from "./components/Hero";
import Collections from "./components/Collections";
import ProductGrid from "./components/ProductGrid";
import BrandStory from "./components/BrandStory";
import ContactCTA from "./components/ContactCTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#1c1c1c]">
      <Hero />
      <Collections />
      <ProductGrid />
      <BrandStory />
      <ContactCTA />
    </main>
  );
}
