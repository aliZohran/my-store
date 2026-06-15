"use client";

import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from "react-icons/fa";
import { useState } from "react";

const shopLinks = [
  { label: "Electronics", href: "/category/electronics" },
  { label: "Fashion",     href: "/category/fashion"     },
  { label: "Home",        href: "/category/home"        },
  { label: "Groceries",   href: "/category/groceries"   },
  { label: "Beauty",      href: "/category/beauty"      },
  { label: "Sports",      href: "/category/sports"      },
];

const supportLinks = [
  { label: "Contact Us",      href: "#" },
  { label: "FAQs",            href: "#" },
  { label: "Shipping Policy", href: "#" },
  { label: "Returns",         href: "#" },
  { label: "Track Order",     href: "#" },
];

const legalLinks = [
  { label: "Privacy Policy",    href: "#" },
  { label: "Terms of Service",  href: "#" },
  { label: "Cookie Policy",     href: "#" },
];

const socials = [
  { icon: FaFacebookF,  href: "#", label: "Facebook"  },
  { icon: FaInstagram,  href: "#", label: "Instagram"  },
  { icon: FaTwitter,    href: "#", label: "Twitter"    },
  { icon: FaPinterestP, href: "#", label: "Pinterest"  },
];

export default function Footer() {
  const [email, setEmail]     = useState("");
  const [status, setStatus]   = useState<"idle" | "success" | "error">("idle");

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) { setStatus("error"); return; }
    setStatus("success");
    setEmail("");
  }

  return (
    <footer className="bg-card border-t border-border mt-16">

      {/* ── Accent top stripe ── */}
      <div className="h-1 w-full bg-gradient-to-r from-primary via-accent to-primary opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Main grid ── */}
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">

          {/* ── Brand column (spans 4 cols on lg) ── */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">

            {/* Logo mark */}
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <span className="
                w-9 h-9 rounded-lg flex items-center justify-center
                bg-primary text-primary-foreground
                text-base font-bold tracking-tight
                shadow-sm group-hover:shadow-md group-hover:scale-105
                transition-all duration-200
              ">
                M
              </span>
              <span className="text-xl font-bold text-foreground tracking-tight">
                My<span className="text-primary">Store</span>
              </span>
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Your one-stop destination for electronics, fashion, groceries, and more —
              quality products at unbeatable prices, delivered fast.
            </p>

            {/* Trust badges row */}
            <div className="flex flex-wrap gap-2 pt-1">
              {["Free Returns", "Secure Checkout", "24/7 Support"].map((badge) => (
                <span
                  key={badge}
                  className="
                    inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
                    bg-success/10 text-success
                    text-xs font-medium border border-success/20
                  "
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-success inline-block" />
                  {badge}
                </span>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-2 pt-1">
              {socials.map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="
                    w-9 h-9 rounded-lg flex items-center justify-center
                    bg-secondary border border-border text-muted-foreground
                    hover:bg-primary hover:text-primary-foreground hover:border-primary
                    transition-all duration-200
                  "
                >
                  <Icon className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>

          {/* ── Shop column ── */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Shop
            </h3>
            <ul className="space-y-2.5">
              {shopLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="
                      text-sm text-muted-foreground
                      hover:text-primary hover:translate-x-0.5
                      inline-flex items-center gap-1.5
                      transition-all duration-150
                    "
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Support column ── */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Support
            </h3>
            <ul className="space-y-2.5">
              {supportLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="
                      text-sm text-muted-foreground
                      hover:text-primary hover:translate-x-0.5
                      inline-flex items-center gap-1.5
                      transition-all duration-150
                    "
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Newsletter column (spans 4 cols on lg) ── */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Stay Updated
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Join <strong className="text-foreground font-medium">12,000+</strong> shoppers.
              Get exclusive deals and early access to new arrivals.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2" noValidate>
              <div className="flex rounded-lg overflow-hidden border border-border focus-within:border-primary focus-within:ring-2 focus-within:ring-ring/30 transition-all duration-200">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }}
                  placeholder="your@email.com"
                  required
                  aria-label="Email address"
                  className="
                    flex-1 px-4 py-2.5 text-sm
                    bg-background text-foreground
                    placeholder:text-muted-foreground/60
                    outline-none min-w-0
                  "
                />
                <button
                  type="submit"
                  className="
                    px-5 py-2.5 text-sm font-semibold shrink-0
                    bg-primary text-primary-foreground
                    hover:bg-primary/90 active:scale-95
                    transition-all duration-150
                  "
                >
                  Subscribe
                </button>
              </div>

              {status === "success" && (
                <p className="text-xs text-success flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-success inline-block" />
                  You're subscribed — check your inbox!
                </p>
              )}
              {status === "error" && (
                <p className="text-xs text-destructive flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-destructive inline-block" />
                  Please enter a valid email address.
                </p>
              )}
            </form>

            {/* Payment methods */}
            <div className="pt-2">
              <p className="text-xs text-muted-foreground mb-2">We accept</p>
              <div className="flex flex-wrap gap-1.5">
                {["Visa", "Mastercard", "PayPal", "Stripe"].map((method) => (
                  <span
                    key={method}
                    className="
                      px-2.5 py-1 rounded border border-border
                      text-xs font-medium text-muted-foreground
                      bg-secondary
                    "
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* ── Bottom bar ── */}
        <div className="
          border-t border-border py-6
          flex flex-col sm:flex-row items-center justify-between gap-4
        ">

          <p className="text-xs text-muted-foreground text-center sm:text-left order-2 sm:order-1">
            © {new Date().getFullYear()} MyStore, Inc. All rights reserved.
          </p>

          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-1.5 order-1 sm:order-2">
            {legalLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-xs text-muted-foreground hover:text-primary transition-colors duration-150"
              >
                {label}
              </Link>
            ))}
          </nav>

        </div>
      </div>
    </footer>
  );
}