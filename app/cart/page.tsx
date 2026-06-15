"use client"

import Image from "next/image"
import Link from "next/link"
import { useCartStore } from "@/store/cartStore"
import { useRouter } from "next/navigation"

export default function CartPage() {
  
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity } = useCartStore()
  const router = useRouter()

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 50 ? 0 : 5.99
  const total = subtotal + shipping

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 text-center px-4">
        {/* Empty bag illustration */}
        <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center">
          <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
            <path
              d="M14 22 L12 52 L52 52 L50 22 Z"
              className="fill-muted stroke-muted-foreground"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M22 22 C22 14 42 14 42 22"
              className="stroke-muted-foreground"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-foreground">Your cart is empty</h1>
          <p className="text-muted-foreground text-sm max-w-xs">
            Looks like you haven&apos;t added anything yet. Start shopping to fill it up.
          </p>
        </div>
        <Link
          href="/"
          className="
            inline-flex items-center gap-2 px-6 py-3 rounded-xl
            bg-primary text-primary-foreground
            text-sm font-semibold tracking-wide
            hover:opacity-90 transition-opacity
          "
        >
          Browse Products
          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">

      {/* Header */}
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Shopping Cart</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {cart.length} {cart.length === 1 ? "item" : "items"}
          </p>
        </div>
        <Link
          href="/"
          className="
            text-sm text-primary font-medium
            flex items-center gap-1
            hover:opacity-75 transition-opacity
          "
        >
          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
            <path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Continue Shopping
        </Link>
      </div>

      {/* Main layout: items left, summary right */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">

        {/* Cart items */}
        <div className="space-y-3">
          {cart.map((item, index) => (
            <div
              key={item.id}
              className="
                group relative flex items-center gap-4
                bg-card border border-border
                rounded-2xl p-4
                hover:border-primary/30 hover:shadow-sm
                transition-all duration-200
              "
              style={{ animationDelay: `${index * 60}ms` }}
            >
              {/* Product image */}
              <div className="
                relative shrink-0 w-20 h-20 rounded-xl
                bg-secondary overflow-hidden
                border border-border
              ">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-contain p-1.5"
                  sizes="80px"
                />
              </div>

              {/* Product info */}
              <div className="flex-1 min-w-0 space-y-1">
                <h2 className="
                  text-sm font-semibold text-foreground leading-snug
                  line-clamp-2
                ">
                  {item.title}
                </h2>
                <p className="text-lg font-bold text-primary">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                {item.quantity > 1 && (
                  <p className="text-xs text-muted-foreground">
                    ${item.price.toFixed(2)} each
                  </p>
                )}
              </div>

              {/* Right side: quantity + remove */}
              <div className="flex flex-col items-end gap-3 shrink-0">

                {/* Remove button */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Remove item"
                  className="
                    p-1.5 rounded-lg
                    text-muted-foreground
                    hover:bg-destructive/10 hover:text-destructive
                    transition-colors duration-150
                  "
                >
                  <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
                    <path d="M3 4h10M6 4V3h4v1M5 4l.5 9h5L11 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                {/* Quantity stepper */}
                <div className="
                  flex items-center gap-1
                  bg-secondary rounded-xl p-1
                  border border-border
                ">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    aria-label="Decrease quantity"
                    className="
                      w-7 h-7 flex items-center justify-center rounded-lg
                      text-foreground font-bold text-base
                      hover:bg-card hover:text-primary
                      transition-colors duration-150 select-none
                      disabled:opacity-40
                    "
                    disabled={item.quantity <= 1}
                  >
                    −
                  </button>
                  <span className="w-7 text-center text-sm font-semibold text-foreground tabular-nums">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => increaseQuantity(item.id)}
                    aria-label="Increase quantity"
                    className="
                      w-7 h-7 flex items-center justify-center rounded-lg
                      text-foreground font-bold text-base
                      hover:bg-card hover:text-primary
                      transition-colors duration-150 select-none
                    "
                  >
                    +
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="
          bg-card border border-border
          rounded-2xl p-6 space-y-5
          lg:sticky lg:top-6
        ">
          <h2 className="text-base font-semibold text-foreground">Order Summary</h2>

          {/* Line items */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal ({cart.length} items)</span>
              <span className="text-foreground font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              {shipping === 0 ? (
                <span className="text-success font-semibold">Free</span>
              ) : (
                <span className="text-foreground font-medium">${shipping.toFixed(2)}</span>
              )}
            </div>

            {shipping > 0 && (
              <div className="
                flex items-center gap-2 px-3 py-2.5 rounded-xl
                bg-accent/10 border border-accent/20
                text-xs text-accent font-medium
              ">
                <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
                  <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M8 5v3.5L10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Add ${(50 - subtotal).toFixed(2)} more for free shipping
              </div>
            )}

            {shipping === 0 && (
              <div className="
                flex items-center gap-2 px-3 py-2.5 rounded-xl
                bg-success/10 border border-success/20
                text-xs text-success font-semibold
              ">
                <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
                  <path d="M3 8.5l3.5 3.5 6.5-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                You qualify for free shipping!
              </div>
            )}

            <div className="border-t border-border pt-3 flex justify-between">
              <span className="font-semibold text-foreground">Total</span>
              <span className="text-xl font-bold text-foreground">${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Checkout CTA */}
          <button 
          onClick={
            () => router.push("/checkout")
          }
          className="
            w-full py-3.5 rounded-xl
            bg-primary text-primary-foreground
            font-semibold text-sm tracking-wide
            hover:opacity-90 active:scale-[0.98]
            transition-all duration-150
            flex items-center justify-center gap-2
          " >
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
              <rect x="2" y="4" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M5 4V3a3 3 0 016 0v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            Proceed to Checkout
          </button>

          {/* Trust badges */}
          <div className="flex items-center justify-center gap-4 pt-1">
            {[
              { label: "Secure" },
              { label: "Easy Returns" },
              { label: "24/7 Support" },
            ].map((badge) => (
              <span
                key={badge.label}
                className="text-[10px] text-muted-foreground tracking-wide uppercase font-medium"
              >
                {badge.label}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}