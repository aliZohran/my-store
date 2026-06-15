"use client"

import Link from "next/link"
import {
  ShoppingCart,
  Heart,
  User,
  Search,
  Store,
} from "lucide-react"

import ThemeToggle from "@/components/ThemeToggle"
import { useCartStore } from "@/store/cartStore"

type Category = {
  id: string
  name: string
  slug: string
}

type NavbarClientProps = {
  categories: Category[]
}

export default function NavbarClient({
  categories,
}: NavbarClientProps) {

  // Zustand cart
  const cart = useCartStore((state) => state.cart)

  // Total quantity
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )


  // Temporary wishlist
  const wishlistCount = 1

  return (
    <nav
      className="
        sticky top-0 z-50
        border-b border-border
        bg-background/80
        backdrop-blur-xl
        transition-colors duration-300
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Main row */}
        <div className="flex items-center gap-4 py-3">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0 group"
          >
            <span
              className="
                flex items-center justify-center
                w-8 h-8 rounded-lg
                bg-primary text-primary-foreground
              "
            >
              <Store className="w-4 h-4" />
            </span>

            <span
              className="
                hidden sm:block
                text-lg font-bold tracking-tight
                text-foreground
              "
            >
              MyStore
            </span>
          </Link>

          {/* Search */}
          <div className="flex-1 flex justify-center">
            <div className="relative w-full max-w-xl">

              <Search
                className="
                  absolute left-3.5 top-1/2 -translate-y-1/2
                  w-4 h-4 text-muted-foreground
                "
              />

              <input
                type="text"
                placeholder="Search products..."
                className="
                  w-full pl-10 pr-[5.5rem] py-2.5
                  rounded-full text-sm
                  bg-secondary text-foreground
                  border border-border
                  placeholder:text-muted-foreground
                  outline-none
                  focus:ring-2 focus:ring-ring
                "
              />

              <button
                className="
                  absolute right-1 top-1/2 -translate-y-1/2
                  px-4 py-1.5 text-sm font-semibold
                  rounded-full
                  bg-primary text-primary-foreground
                  hover:opacity-90
                  transition
                "
              >
                Search
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 shrink-0">

            {/* Wishlist */}
            <button
              className="
                relative p-2.5 rounded-full
                hover:bg-secondary
                transition
              "
            >
              <Heart className="w-5 h-5 text-muted-foreground" />

              {wishlistCount > 0 && (
                <span
                  className="
                    absolute -top-0.5 -right-0.5
                    flex items-center justify-center
                    min-w-[18px] h-[18px]
                    text-[10px] font-bold
                    px-1 rounded-full
                    bg-accent text-accent-foreground
                  "
                >
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <Link
              href="/cart"
              className="
                relative p-2.5 rounded-full
                hover:bg-secondary
                transition
              "
            >
              <ShoppingCart className="w-5 h-5 text-muted-foreground" />

              {cartCount > 0 && (
                <span
                  className="
                    absolute -top-0.5 -right-0.5
                    flex items-center justify-center
                    min-w-[18px] h-[18px]
                    text-[10px] font-bold
                    px-1 rounded-full
                    bg-accent text-accent-foreground
                  "
                >
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User */}
            <button
              className="
                p-2.5 rounded-full
                hover:bg-secondary
                transition
              "
            >
              <User className="w-5 h-5 text-muted-foreground" />
            </button>

            <span className="w-px h-6 bg-border mx-1" />

            <ThemeToggle />
          </div>
        </div>

        {/* Categories */}
        <div
          className="
            flex items-center gap-1
            pb-2 overflow-x-auto
            scrollbar-none
            -mx-1 px-1
          "
        >
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="
                shrink-0 px-3 py-1
                rounded-full text-xs font-medium
                text-muted-foreground
                hover:text-foreground
                hover:bg-secondary
                transition
                whitespace-nowrap
              "
            >
              {cat.name}
            </Link>
          ))}
        </div>

      </div>
    </nav>
  )
}