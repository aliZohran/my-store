import prisma from "@/lib/prisma";

import { NextResponse } from "next/server";

export async function DELETE(
  request: Request,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  }
) {

  try {

    // Get product id
    const { id } = await params;
    console.log("Deleting product with id:", id);

    // Delete product
    await prisma.product.delete({
      where: {
        id,
      },
    });

    // Success response
    return NextResponse.json({
      success: true,
      message: "Product deleted",
    });

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to delete product",
      },
      {
        status: 500,
      }
    );
  }
}