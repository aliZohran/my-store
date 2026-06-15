"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Link, ShoppingCart, Star } from "lucide-react";
import { useCartStore  } from "@/store/cartStore";

export type Product = {
  id: string;
  title: string;
  price: number;
  originalPrice?: number; // optional — shows sale badge + strikethrough
  rating?: number; // optional — e.g. 4.3
  reviewCount?: number; // optional — e.g. 128
  badge?: string; // optional — e.g. "New", "Sale", "Hot"
  image: string;
};

export default function ProductCard({ product }: { product: Product }) {
  const [wishlisted, setWishlisted] = useState(false);

  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round((1 - product.price / product.originalPrice) * 100)
      : null;

const cartItems = useCartStore((state) => state.cart);
const addToCart = useCartStore((state) => state.addToCart);

const isAdded = cartItems.some((item) => item.id === product.id);

const handleAddToCart = () => {
  addToCart({
    ...product,
    quantity: 1,
  });
};

  return (
    <>
    <Card
      className="
        group relative flex flex-col overflow-hidden rounded-xl border border-border
        bg-card text-card-foreground
        shadow-sm hover:shadow-md
        transition-all duration-300 ease-out
        hover:-translate-y-0.5
        cursor-pointer
      "
    >
      {/* ── Image area ───────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.title}
          className="
            w-full h-52 object-cover
            transition-transform duration-500 ease-out
            group-hover:scale-105
          "
        />

        {/* Sale / badge pill */}
        {discount ? (
          <span
            className="
              absolute top-3 left-3
              bg-accent text-accent-foreground
              text-xs font-semibold tracking-wide
              px-2 py-0.5 rounded-full shadow-sm
            "
          >
            -{discount}%
          </span>
        ) : product.badge ? (
          <span
            className="
              absolute top-3 left-3
              bg-primary text-primary-foreground
              text-xs font-semibold tracking-wide
              px-2 py-0.5 rounded-full shadow-sm
            "
          >
            {product.badge}
          </span>
        ) : null}

        {/* Wishlist button */}
        <button
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          onClick={(e) => {
            e.stopPropagation();
            setWishlisted((prev) => !prev);
          }}
          className="
            absolute top-3 right-3
            w-8 h-8 flex items-center justify-center
            rounded-full shadow-sm
            bg-card/90 backdrop-blur-sm
            border border-border
            text-muted-foreground
            hover:text-destructive hover:border-destructive/30
            transition-colors duration-200
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
          "
        >
          <Heart
            size={15}
            className={wishlisted ? "fill-destructive text-destructive" : ""}
          />
        </button>
      </div>

      {/* ── Content area ─────────────────────────────────────── */}
      <CardContent className="flex flex-col gap-2.5 p-4 flex-1">
        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  className={
                    i < Math.round(product.rating!)
                      ? "fill-warning text-warning"
                      : "fill-muted text-muted-foreground"
                  }
                />
              ))}
            </div>
            {product.reviewCount && (
              <span className="text-xs text-muted-foreground">
                ({product.reviewCount})
              </span>
            )}
          </div>
        )}

        {/* Title */}
        <h2 className="text-sm font-medium leading-snug line-clamp-2 text-foreground">
          {product.title}
        </h2>

        {/* Price row */}
        <div className="flex items-baseline gap-2 mt-auto">
          <span className="text-lg font-bold text-foreground">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Add to Cart button */}
        <Button
          onClick={handleAddToCart}
          className="
            w-full mt-1 gap-2
            bg-primary text-primary-foreground
            hover:opacity-90 active:scale-[0.98]
            transition-all duration-150
            focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
          "
        >
          <ShoppingCart size={15} />
          {isAdded ? "Added!" : "Add to Cart"}
        </Button>
      </CardContent>

      
    </Card>
    </>
  );
}
