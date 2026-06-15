import { auth } from "@/auth";
import prisma from "@/lib/prisma";

import { Prisma } from "@/app/generated/prisma/client";

import { NextResponse } from "next/server";

// Cart item type
type CartLine = {
  id: string;
  quantity: number;
  price: number;
};

export async function POST(req: Request) {

  try {

    // =====================================================
    // 1. CHECK USER LOGIN
    // =====================================================

    const session = await auth();

    const userId = session?.user?.id;

    // If user is not logged in
    if (!userId) {

      return NextResponse.json(
        {
          error: "You must be logged in to place an order.",
        },
        {
          status: 401,
        }
      );
    }

    // =====================================================
    // 2. GET REQUEST BODY
    // =====================================================

    const body = await req.json();

    const {
      cart,
      total,
    } = body as {
      cart: CartLine[];
      total: number;
    };

    // =====================================================
    // 3. VALIDATE CART
    // =====================================================

    // Cart empty check
    if (!cart || cart.length === 0) {

      return NextResponse.json(
        {
          error: "Your cart is empty.",
        },
        {
          status: 400,
        }
      );
    }

    // Total validation
    if (
      typeof total !== "number" ||
      total <= 0
    ) {

      return NextResponse.json(
        {
          error: "Invalid order total.",
        },
        {
          status: 400,
        }
      );
    }

    // =====================================================
    // 4. GET PRODUCTS FROM DATABASE
    // =====================================================

    const productIds = cart.map(
      (item) => item.id
    );

    const products = await prisma.product.findMany({
      where: {
        id: {
          in: productIds,
        },
      },

      select: {
        id: true,
        title: true,
        stock: true,
      },
    });

    // =====================================================
    // 5. CHECK IF PRODUCTS EXIST
    // =====================================================

    if (products.length !== productIds.length) {

      return NextResponse.json(
        {
          error:
            "One or more products no longer exist.",
        },
        {
          status: 400,
        }
      );
    }

    // =====================================================
    // 6. CHECK STOCK AVAILABILITY
    // =====================================================

    for (const cartItem of cart) {

      const product = products.find(
        (p) => p.id === cartItem.id
      );

      // Product not found
      if (!product) {

        return NextResponse.json(
          {
            error: "Product not found.",
          },
          {
            status: 400,
          }
        );
      }

      // Stock validation
      if (product.stock < cartItem.quantity) {

        return NextResponse.json(
          {
            error:
              `${product.title} is out of stock.`,
          },
          {
            status: 400,
          }
        );
      }
    }

    // =====================================================
    // 7. CREATE ORDER
    // =====================================================

    const order = await prisma.order.create({

      data: {

        userId,

        total,

        // Create order items
        orderItems: {

          create: cart.map((item) => ({

            productId: item.id,

            quantity: item.quantity,

            price: item.price,

          })),
        },
      },

      include: {
        orderItems: true,
      },
    });

    // =====================================================
    // 8. UPDATE PRODUCT STOCK
    // =====================================================

    // Reduce stock after successful order
    for (const item of cart) {

      await prisma.product.update({

        where: {
          id: item.id,
        },

        data: {

          stock: {

            // Example:
            // stock = stock - quantity
            decrement: item.quantity,
          },
        },
      });
    }

    // =====================================================
    // 9. SUCCESS RESPONSE
    // =====================================================

    return NextResponse.json({

      success: true,

      message: "Order placed successfully.",

      orderId: order.id,
    });

  } catch (error) {

    // =====================================================
    // 10. ERROR HANDLING
    // =====================================================

    console.error(
      "[orders] POST failed:",
      error
    );

    // Prisma foreign key error
    if (
      error instanceof
      Prisma.PrismaClientKnownRequestError
    ) {

      if (error.code === "P2003") {

        return NextResponse.json(
          {
            error:
              "A product in your cart could not be found.",
          },
          {
            status: 400,
          }
        );
      }
    }

    // Generic server error
    return NextResponse.json(
      {
        error:
          "Could not save your order. Please try again later.",
      },
      {
        status: 500,
      }
    );
  }
}