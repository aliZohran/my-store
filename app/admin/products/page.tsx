import prisma from "@/lib/prisma";

import Image from "next/image";
import Link from "next/link";
import DeleteProductButton from "@/components/DeleteButton";

export default async function AdminProductsPage() {
  // Fetch all products
  const products = await prisma.product.findMany({
    include: {
      category: true,
    },

    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>

          <p className="text-muted-foreground mt-1">
            Manage your store products
          </p>
        </div>

        {/* CREATE BUTTON */}
        <Link
          href="/admin/products/new"
          className="
            px-5 py-2.5 rounded-xl
            bg-primary text-primary-foreground
            font-medium
            hover:opacity-90 transition
          "
        >
          Add Product
        </Link>
      </div>

      {/* TABLE */}
      <div
        className="
          overflow-x-auto
          rounded-2xl
          border border-border
          bg-card
        "
      >
        <table className="w-full text-sm">
          {/* TABLE HEAD */}
          <thead className="border-b border-border">
            <tr className="text-left">
              <th className="p-4 font-semibold">Product</th>

              <th className="p-4 font-semibold">Category</th>

              <th className="p-4 font-semibold">Price</th>

              <th className="p-4 font-semibold">Stock</th>

              <th className="p-4 font-semibold">Featured</th>

              <th className="p-4 font-semibold">Actions</th>
            </tr>
          </thead>

          {/* TABLE BODY */}
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-border">
                {/* PRODUCT */}
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="
                        relative w-14 h-14
                        rounded-xl overflow-hidden
                        border border-border
                      "
                    >
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>

                    <div>
                      <p className="font-medium ">{product.title}</p>

                      <p className="text-muted-foreground text-xs">
                        ID: {product.id.slice(0, 8)}
                      </p>
                    </div>
                  </div>
                </td>

                {/* CATEGORY */}
                <td className="p-4">{product.category.name}</td>

                {/* PRICE */}
                <td className="p-4">${product.price}</td>

                {/* STOCK */}
                <td className="p-4">
                  {product.stock > 0 ? (
                    <span className="text-green-600 font-medium">
                      {product.stock} in stock
                    </span>
                  ) : (
                    <span className="text-red-500 font-medium">
                      Out of stock
                    </span>
                  )}
                </td>

                {/* FEATURED */}
                <td className="p-4">{product.featured ? "Yes" : "No"}</td>

                {/* ACTIONS */}
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    {/* EDIT */}
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="
                        px-3 py-1.5 rounded-lg
                        border border-border
                        hover:bg-secondary
                        transition
                      "
                    >
                      Edit
                    </Link>

                    {/* DELETE */}
                    <DeleteProductButton productId={product.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
