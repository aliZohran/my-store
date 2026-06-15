import prisma from "@/lib/prisma";
import Link from "next/link";
import ProductDetails from "../../../components/ProductDetails";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await params;

  // Current product
  const product = await prisma.product.findUnique({
    where: {
      id,
    },

    include: {
      category: true,
    },
  });

  if (!product) {
    return <div>Product not found</div>;
  }

  // Related products
  const relatedProducts =
    await prisma.product.findMany({
      where: {
        categoryId: product.categoryId,

        NOT: {
          id: product.id,
        },
      },

      take: 4,
    });

  return (
    <ProductDetails
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}