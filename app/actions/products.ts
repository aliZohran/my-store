"use server";

import prisma from "@/lib/prisma";

export async function fetchMoreProducts(skip: number, take: number = 8) {
  try {
    return await prisma.product.findMany({
      skip,
      take,
      orderBy: { id: "asc" },
    });
  } catch (error) {
    console.error("Error fetching more products:", error);
    return [];
  }
}