import { create } from "zustand"

type CartItem = {
  id: string
  title: string
  price: number
  image: string
  quantity: number
}

type CartStore = {
  cart: CartItem[]

  addToCart: (product: CartItem) => void

  removeFromCart: (id: string) => void

  increaseQuantity: (id: string) => void

  decreaseQuantity: (id: string) => void

  clearCart: () => void
}

export const useCartStore = create<CartStore>((set) => ({
  cart: [],

  // ✅ Add to cart
  addToCart: (product) =>
    set((state) => {
      const existing = state.cart.find(
        (item) => item.id === product.id
      )

      // already exists → increase quantity
      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id
              ? {
                  ...item,
                  quantity: item.quantity + 1,
                }
              : item
          ),
        }
      }

      // new product
      return {
        cart: [...state.cart, { ...product, quantity: 1 }],
      }
    }),

  // ✅ Remove
  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),

  // ✅ Increase
  increaseQuantity: (id) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ),
    })),

  // ✅ Decrease
  decreaseQuantity: (id) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity > 1
                  ? item.quantity - 1
                  : 1,
            }
          : item
      ),
    })),

    clearCart: () => set({ cart: [] }),
}))