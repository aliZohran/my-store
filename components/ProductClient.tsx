"use client"

import { useState } from "react"
import Link from "next/link"

import {
  Heart,
  ShoppingCart,
  Frown,
  ArrowLeft,
  ChevronRight,
  Star,
  Minus,
  Plus,
  Zap,
  Truck,
  ShieldCheck,
  RefreshCcw,
} from "lucide-react"

import { useCartStore } from "@/store/cartStore"

type ProductProps = {
  product: {
    id: string
    title: string
    description: string
    price: number
    image: string
  }
}

export default function ProductClient({
  product,
}: ProductProps) {

  const [quantity, setQuantity] = useState(1)

  const [selectedImage, setSelectedImage] =
    useState(product.image)

  const addToCart = useCartStore(
    (state) => state.addToCart
  )

  return (
    <main className="min-h-screen bg-background">

      {/* Breadcrumb */}
      <div className="border-b bg-secondary/40">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-2 text-xs text-muted-foreground">

          <Link href="/">Home</Link>

          <ChevronRight className="w-3 h-3" />

          <span className="text-foreground">
            {product.title}
          </span>

        </div>
      </div>

      {/* Main */}
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-10">

        {/* Image */}
        <div className="space-y-3">

          <div className="relative rounded-2xl overflow-hidden border aspect-square">

            <img
              src={selectedImage}
              alt={product.title}
              className="
                w-full h-full object-cover
                transition-transform duration-500
                hover:scale-105
              "
            />

            <span
              className="
                absolute top-3 left-3
                text-xs bg-green-100 text-green-700
                px-3 py-1 rounded-full
              "
            >
              In Stock
            </span>

          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-6">

          {/* Title */}
          <div>

            <p className="text-xs uppercase text-primary font-semibold">
              Product
            </p>

            <h1 className="text-2xl font-bold">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-2">

              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`
                    w-4 h-4
                    ${
                      star <= 4
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }
                  `}
                />
              ))}

              <span className="text-sm text-muted-foreground">
                4.0 · 128 reviews
              </span>

            </div>
          </div>

          {/* Price */}
          <div className="flex gap-3 items-center">

            <span className="text-3xl font-bold text-primary">
              ${product.price}
            </span>

            <span className="line-through text-muted-foreground">
              ${(product.price * 1.2).toFixed(2)}
            </span>

          </div>

          {/* Description */}
          <p className="text-muted-foreground">
            {product.description}
          </p>

          {/* Quantity */}
          <div className="flex items-center border rounded-xl overflow-hidden w-fit">

            <button
              onClick={() =>
                setQuantity((prev) =>
                  prev > 1 ? prev - 1 : 1
                )
              }
              className="
                w-10 h-10 flex items-center justify-center
                hover:bg-secondary
              "
            >
              <Minus className="w-4 h-4" />
            </button>

            <span className="w-12 text-center font-semibold">
              {quantity}
            </span>

            <button
              onClick={() =>
                setQuantity((prev) => prev + 1)
              }
              className="
                w-10 h-10 flex items-center justify-center
                hover:bg-secondary
              "
            >
              <Plus className="w-4 h-4" />
            </button>

          </div>

          {/* Actions */}
          <div className="flex gap-3">

            {/* Add to cart */}
            <button
              onClick={() =>
                addToCart({
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  image: product.image,
                  quantity,
                })
              }
              className="
                flex-1 flex items-center justify-center gap-2
                bg-primary text-white py-3 rounded-xl
              "
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>

            {/* Buy now */}
            <button
              className="
                flex-1 flex items-center justify-center gap-2
                bg-accent text-white py-3 rounded-xl
              "
            >
              <Zap className="w-4 h-4" />
              Buy Now
            </button>

            {/* Wishlist */}
            <button
              className="
                w-12 h-12 flex items-center justify-center
                border rounded-xl
              "
            >
              <Heart className="w-5 h-5" />
            </button>

          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3">

            <div className="text-center border p-3 rounded-xl">
              <Truck className="mx-auto w-5 h-5" />
              <p className="text-xs font-semibold">
                Free shipping
              </p>
            </div>

            <div className="text-center border p-3 rounded-xl">
              <ShieldCheck className="mx-auto w-5 h-5" />
              <p className="text-xs font-semibold">
                Secure payment
              </p>
            </div>

            <div className="text-center border p-3 rounded-xl">
              <RefreshCcw className="mx-auto w-5 h-5" />
              <p className="text-xs font-semibold">
                Easy returns
              </p>
            </div>

          </div>

        </div>
      </div>
    </main>
  )
}