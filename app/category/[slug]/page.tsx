import prisma from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {

  const { slug } = await params;

  // Fetch from DB
  const filteredProducts =
    await prisma.product.findMany({

      where:
        slug === "all"
          ? {}
          : {
              category: {
                slug,
              },
            },

      include: {
        category: true,
      },
    });

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold capitalize">
          {slug}
        </h1>

        <p className="text-muted-foreground mt-1">
          {filteredProducts.length} products found
        </p>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

        {filteredProducts.map((product) => (

          <Link
            key={product.id}
            href={`/product/${product.id}`}
            className="
              group rounded-xl border border-border
              bg-card overflow-hidden
              hover:shadow-lg transition
            "
          >

            {/* Image */}
            <div className="relative aspect-square bg-secondary">

              <Image
                src={product.image}
                alt={product.title}
                fill
                unoptimized
                className="
                  object-cover
                  group-hover:scale-105
                  transition duration-300
                "
              />

            </div>

            {/* Content */}
            <div className="p-3 space-y-2">

              <h2 className="font-semibold line-clamp-2">
                {product.title}
              </h2>

              <div className="flex items-center justify-between">

                <span className="font-bold text-primary">
                  ${product.price}
                </span>

                <span className="
                  text-xs px-2 py-1 rounded-full
                  bg-secondary
                ">
                  {product.category.name}
                </span>

              </div>

            </div>

          </Link>
        ))}
      </div>
    </div>
  );
}