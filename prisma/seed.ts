import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { faker } from "@faker-js/faker";
import "dotenv/config";
import { productData } from "../data/products";

// ─────────────────────────────────────
// PostgreSQL adapter
// ─────────────────────────────────────
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

// ─────────────────────────────────────
// Prisma client
// ─────────────────────────────────────
const prisma = new PrismaClient({
  adapter,
});

// ─────────────────────────────────────
// Product templates
// ─────────────────────────────────────


async function main() {

  // ─────────────────────────────────────
  // Delete old data
  // ─────────────────────────────────────
  await prisma.cart.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  // ─────────────────────────────────────
  // Categories
  // ─────────────────────────────────────
  const categories = [
    {
      name: "Electronics",
      slug: "electronics",
      image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661",
    },
    {
      name: "Clothes",
      slug: "clothes",
      image:
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b",
    },
    {
      name: "Groceries",
      slug: "groceries",
      image:
        "https://images.unsplash.com/photo-1542838132-92c53300491e",
    },
    {
      name: "Beauty",
      slug: "beauty",
      image:
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348",
    },
    {
      name: "Sports",
      slug: "sports",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    },
  ];

  // ─────────────────────────────────────
  // Create categories
  // ─────────────────────────────────────
  const createdCategories = [];

  for (const category of categories) {
    const createdCategory = await prisma.category.create({
      data: category,
    });

    createdCategories.push(createdCategory);
  }

  // ─────────────────────────────────────
  // Create products
  // ─────────────────────────────────────
  for (const category of createdCategories) {

    const products =
      productData[
        category.slug as keyof typeof productData
      ];

    for (const item of products) {

      await prisma.product.create({
        data: {
          title: item.title,

          description:
            faker.commerce.productDescription(),

          price: faker.number.int({
            min: 20,
            max: 1000,
          }),

          image: item.image,

          stock: faker.number.int({
            min: 1,
            max: 100,
          }),

          rating: faker.number.float({
            min: 3,
            max: 5,
            fractionDigits: 1,
          }),

          featured: faker.datatype.boolean(),

          discount: faker.number.int({
            min: 0,
            max: 50,
          }),

          categoryId: category.id,
        },
      });
    }
  }

  console.log("✅ Database seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });