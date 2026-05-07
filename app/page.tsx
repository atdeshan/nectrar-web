import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { BrandLine } from "@/components/brand-line";
import { Product } from "@/components/product";
import { FamilyPortrait } from "@/components/family-portrait";
import { Footer } from "@/components/footer";
import { products } from "@/lib/data";

export default function Page() {
  return (
    <main id="top" className="min-h-screen overflow-x-hidden">
      <Nav />
      <Hero />
      <BrandLine />
      {products.map((p, i) => (
        <Product key={p.slug} product={p} index={i} />
      ))}
      <FamilyPortrait />
      <Footer />
    </main>
  );
}
