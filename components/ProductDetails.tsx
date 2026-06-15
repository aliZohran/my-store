"use client";

import Image from "next/image";
import Link from "next/link";

import { useCartStore } from "@/store/cartStore";

import {
  Star,
  ShoppingCart,
  Heart,
  Truck,
  ShieldCheck,
  RefreshCcw,
} from "lucide-react";

type RelatedProduct = {
  id: string;
  title: string;
  price: number;
  image: string;
  rating: number;
};

type ProductProps = {
  product: {
    id: string;
    title: string;
    description: string;
    price: number;
    image: string;
    stock: number;
    rating: number;
    discount: number;

    category: {
      name: string;
    };
  };

  relatedProducts: RelatedProduct[];
};

export default function ProductDetails({
  product,
  relatedProducts,
}: ProductProps) {

  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  const oldPrice =
    product.price + (product.price * 20) / 100;

  return (
    <main
      className="
        max-w-7xl mx-auto
        px-4 py-10
      "
    >

      {/* PRODUCT SECTION */}
      <div
        className="
          grid md:grid-cols-2
          gap-10
        "
      >

        {/* LEFT IMAGE */}
        <div className="space-y-4">

          <div
            className="
              relative aspect-square
              rounded-2xl overflow-hidden
              border border-border
              bg-card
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

        </div>

        {/* RIGHT CONTENT */}
        <div className="space-y-6">

          {/* Category */}
          <span
            className="
              inline-block
              text-xs font-semibold
              px-3 py-1 rounded-full
              bg-secondary
              text-muted-foreground
            "
          >
            {product.category.name}
          </span>

          {/* Title */}
          <h1
            className="
              text-3xl font-bold
              text-foreground
            "
          >
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2">

            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`
                    w-4 h-4
                    ${
                      star <= Math.round(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted"
                    }
                  `}
                />
              ))}
            </div>

            <span className="text-sm text-muted-foreground">
              {product.rating} rating
            </span>

          </div>

          {/* Price */}
          <div className="flex items-center gap-3">

            <span
              className="
                text-3xl font-bold
                text-primary
              "
            >
              ${product.price}
            </span>

            <span
              className="
                line-through
                text-muted-foreground
              "
            >
              ${oldPrice.toFixed(2)}
            </span>

            {product.discount > 0 && (
              <span
                className="
                  text-xs font-semibold
                  px-2 py-1 rounded-full
                  bg-accent text-accent-foreground
                "
              >
                {product.discount}% OFF
              </span>
            )}

          </div>

          {/* Description */}
          <p
            className="
              text-muted-foreground
              leading-relaxed
            "
          >
            {product.description}
          </p>

          {/* Stock */}
          <div>
            {product.stock > 0 ? (
              <span
                className="
                  text-green-600
                  font-semibold
                "
              >
                In Stock ({product.stock})
              </span>
            ) : (
              <span
                className="
                  text-red-500
                  font-semibold
                "
              >
                Out of stock
              </span>
            )}
          </div>

          {/* Buttons */}
          <div
            className="
              flex flex-col sm:flex-row
              gap-3
            "
          >

            {/* Add to cart */}
            <button
              onClick={() =>
                addToCart({
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  image: product.image,
                  quantity: 1,
                })
              }
              className="
                flex-1 h-12 rounded-xl
                bg-primary text-primary-foreground
                font-semibold
                flex items-center justify-center gap-2
                hover:opacity-90 transition
              "
            >
              <ShoppingCart className="w-4 h-4" />

              Add to Cart
            </button>

            {/* Wishlist */}
            <button
              className="
                h-12 px-5 rounded-xl
                border border-border
                bg-card
                flex items-center justify-center
                hover:bg-secondary transition
              "
            >
              <Heart className="w-5 h-5" />
            </button>

          </div>

          {/* Features */}
          <div
            className="
              grid sm:grid-cols-3
              gap-4 pt-6
            "
          >

            <div
              className="
                border border-border
                rounded-xl p-4
                flex flex-col items-center
                text-center gap-2
              "
            >
              <Truck className="w-5 h-5 text-primary" />

              <p className="text-sm font-medium">
                Free Shipping
              </p>
            </div>

            <div
              className="
                border border-border
                rounded-xl p-4
                flex flex-col items-center
                text-center gap-2
              "
            >
              <ShieldCheck className="w-5 h-5 text-primary" />

              <p className="text-sm font-medium">
                Secure Payment
              </p>
            </div>

            <div
              className="
                border border-border
                rounded-xl p-4
                flex flex-col items-center
                text-center gap-2
              "
            >
              <RefreshCcw className="w-5 h-5 text-primary" />

              <p className="text-sm font-medium">
                Easy Returns
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <section className="pt-16">

        <div className="flex items-center justify-between mb-6">

          <div>
            <p className="text-sm text-muted-foreground">
              Similar items you may like
            </p>

            <h2 className="text-2xl font-bold">
              Related Products
            </h2>
          </div>

        </div>

        {relatedProducts.length === 0 ? (

          <div
            className="
              border border-border
              rounded-2xl
              p-10 text-center
              bg-card
            "
          >
            <p className="text-muted-foreground">
              No related products found.
            </p>
          </div>

        ) : (

          <div
            className="
              grid grid-cols-2
              md:grid-cols-4
              gap-5
            "
          >

            {relatedProducts.map((item) => (

              <Link
                key={item.id}
                href={`/product/${item.id}`}
                className="
                  group
                  rounded-2xl
                  overflow-hidden
                  border border-border
                  bg-card
                  hover:shadow-lg
                  hover:border-primary/20
                  transition-all duration-300
                "
              >

                {/* IMAGE */}
                <div
                  className="
                    relative aspect-square
                    overflow-hidden
                    bg-secondary
                  "
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized
                    className="
                      object-cover
                      transition-transform duration-500
                      group-hover:scale-105
                    "
                  />

                  {/* Price badge */}
                  <span
                    className="
                      absolute top-3 right-3
                      bg-primary
                      text-primary-foreground
                      text-xs font-semibold
                      px-2 py-1 rounded-lg
                    "
                  >
                    ${item.price}
                  </span>

                </div>

                {/* CONTENT */}
                <div className="p-4 space-y-3">

                  {/* Title */}
                  <h3
                    className="
                      text-sm font-medium
                      line-clamp-2
                      group-hover:text-primary
                      transition-colors
                    "
                  >
                    {item.title}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center gap-1">

                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`
                          w-3.5 h-3.5
                          ${
                            star <= Math.round(item.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-muted"
                          }
                        `}
                      />
                    ))}

                  </div>

                </div>

              </Link>
            ))}

          </div>
        )}

      </section>

    </main>
  );
}