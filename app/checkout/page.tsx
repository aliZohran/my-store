"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { useRouter } from "next/navigation";
export default function CheckoutPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);

  const { cart, clearCart } = useCartStore();

  // Form state
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    paymentMethod: "cash-on-delivery",
  });

  // Calculate totals
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const shipping = subtotal > 50 ? 0 : 5.99;

  const total = subtotal + shipping;

  // Handle input changes
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    if (orderError) setOrderError(null);
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  const handlePlaceOrder = async () => {
    setOrderError(null);

    const required = [
      { key: "fullName", label: "Full name" },
      { key: "email", label: "Email" },
      { key: "phone", label: "Phone" },
      { key: "address", label: "Address" },
      { key: "city", label: "City" },
      { key: "postalCode", label: "Postal code" },
      { key: "country", label: "Country" },
    ] as const;

    const missing = required.find(({ key }) => !formData[key].trim());
    if (missing) {
      setOrderError(`Please enter your ${missing.label.toLowerCase()}.`);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/orders", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cart,
          total,
          shippingAddress: formData,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          router.push("/login?callbackUrl=/checkout");
          return;
        }
        setOrderError(
          typeof data.error === "string"
            ? data.error
            : "Failed to place order. Please try again.",
        );
        return;
      }

      clearCart();
      router.push(`/success?orderId=${data.orderId}`);
    } catch {
      setOrderError(
        "Network error — could not reach the server. Check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Empty cart
  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-10">
      {/* Page title */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Checkout</h1>

        <p className="text-muted-foreground mt-2">
          Complete your order details
        </p>
      </div>

      {/* Layout */}
      <div className="grid lg:grid-cols-[1fr_380px] gap-8">
        {/* LEFT SIDE */}
        <div className="space-y-6">
          {/* Contact info */}
          <div className="border border-border rounded-2xl p-6 bg-card">
            <h2 className="text-lg font-semibold mb-5">Contact Information</h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
              />

              <Input
                label="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />

              <Input
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />

              <Input
                label="City"
                name="city"
                value={formData.city}
                onChange={handleChange}
              />

              <div className="sm:col-span-2">
                <Input
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

              <Input
                label="Postal Code"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
              />

              <Input
                label="Country"
                name="country"
                value={formData.country}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Payment method */}
          <div className="border border-border rounded-2xl p-6 bg-card">
            <h2 className="text-lg font-semibold mb-5">Payment Method</h2>

            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className="
                w-full h-12 rounded-xl
                border border-border
                bg-background px-4
              "
            >
              <option value="cash-on-delivery">Cash on Delivery</option>

              <option value="stripe">Credit / Debit Card</option>

              <option value="paypal">PayPal</option>
            </select>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="border border-border rounded-2xl p-6 bg-card h-fit sticky top-24">
          <h2 className="text-lg font-semibold mb-5">Order Summary</h2>

          {/* Products */}
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-medium line-clamp-1">{item.title}</p>

                  <p className="text-sm text-muted-foreground">
                    Qty: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="border-t border-border mt-6 pt-6 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>

              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>

              <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>

            <div className="flex justify-between text-lg font-bold pt-2">
              <span>Total</span>

              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {orderError && (
            <div
              role="alert"
              className="
                mb-4 rounded-xl border-2 border-destructive
                bg-destructive/10 px-4 py-3
                text-sm font-medium text-destructive
                ring-2 ring-destructive/20
              "
            >
              <p className="font-semibold">Order failed</p>
              <p className="mt-1 font-normal">{orderError}</p>
            </div>
          )}

          <button
            type="button"
            onClick={handlePlaceOrder}
            disabled={loading}
            className="
              w-full py-3 rounded-xl
              bg-primary text-primary-foreground
              font-semibold
              hover:opacity-90
              disabled:opacity-50
            "
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      </div>
    </main>
  );
}

/* Reusable input */
type InputProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

function Input({ label, name, value, onChange }: InputProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>

      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        className="
          w-full h-12 rounded-xl
          border border-border
          bg-background px-4
          outline-none
          focus:ring-2 focus:ring-primary
        "
      />
    </div>
  );
}
