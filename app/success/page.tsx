"use client"

import Link from "next/link"

export default function SuccessPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center gap-6">

      {/* Icon */}
      <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-10 h-10 text-success">
          <path
            d="M5 13l4 4L19 7"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <h1 className="text-2xl font-bold text-foreground">
        Order Placed Successfully 🎉
      </h1>

      <p className="text-muted-foreground text-sm max-w-md">
        Thank you for your purchase. Your order is being processed.
      </p>

      <Link
        href="/"
        className="bg-primary text-white px-6 py-2 rounded-md"
      >
        Continue Shopping
      </Link>
    </div>
  )
}