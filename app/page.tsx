import prisma from "@/lib/prisma";

import HeroSlider from "@/components/HeroSlider";
import CategoryGrid from "@/components/CategoryGrid";
import ProductGrid from "@/components/ProductGrid";

const PAGE_SIZE = 8;

export default async function Home() {
  const initialProducts = await prisma.product.findMany({
    take: PAGE_SIZE,
    orderBy: { id: "asc" },
  });

  return (
    <>
      <div className="space-y-6">
        <HeroSlider />
      </div>
      <CategoryGrid />
      <h2 className="text-2xl font-bold text-foreground mt-6 mb-6">
        Feature Product
      </h2>
      <ProductGrid initialProducts={initialProducts} pageSize={PAGE_SIZE} />
    </>
  );
}