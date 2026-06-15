"use client"

import { useCartStore } from "@/store/cartStore"

export default function CheckoutClient() {

  const cart = useCartStore((state) => state.cart)

  return (
    <div>
      Checkout Page
    </div>
  )
}