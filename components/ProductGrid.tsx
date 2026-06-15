"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { ArrowDownIcon } from "lucide-react";
import { fetchMoreProducts } from "@/app/actions/products";

export default function ProductGrid({
  initialProducts,
  pageSize = 8,
}: {
  initialProducts: any[];
  pageSize?: number;
}) {
  const [products, setProducts] = useState<any[]>(initialProducts);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialProducts.length === pageSize);

  const loadMore = async () => {
    if (loading || !hasMore) return;
    setLoading(true);

    const nextProducts = await fetchMoreProducts(products.length, pageSize);

    if (nextProducts.length < pageSize) {
      setHasMore(false);
    }

    if (nextProducts.length > 0) {
      setProducts((prev) => [...prev, ...nextProducts]);
    } else {
      setHasMore(false);
    }

    setLoading(false);
  };

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-5.5">
        {products.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {hasMore && (
        <div className="flex items-center justify-center mt-6">
          <button
            onClick={loadMore}
            disabled={loading}
            className="bg-primary text-white px-4 py-2 rounded-md flex items-center gap-2 hover:opacity-90 transition disabled:opacity-50"
          >
            <ArrowDownIcon
              className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
            />
            {loading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </>
  );
}