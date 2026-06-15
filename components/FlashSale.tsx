import Image from "next/image"

type Product = {
  id: string
  title: string
  price: number
  image: string
  discount?: number
}

export default function FlashSale({ products }: { products: Product[] }) {
  return (
    <div className="space-y-4">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-foreground">
          Flash Sale
        </h2>
        <button className="text-accent border border-accent px-3 py-1 rounded-md">
          SHOP ALL PRODUCTS
        </button>
      </div>

      {/* Horizontal Scroll */}
      <div className="flex gap-4 overflow-x-auto pb-2">
        {products.map((p) => {
          const discountedPrice = p.discount
            ? p.price - (p.price * p.discount) / 100
            : p.price

          return (
            <div
              key={p.id}
              className="min-w-[180px] bg-card border border-border rounded-lg p-3"
            >
              <Image
                src={p.image}
                alt={p.title}
                width={150}
                height={150}
                unoptimized
                className="mx-auto"
              />

              <p className="text-sm line-clamp-2 mt-2">
                {p.title}
              </p>

              {/* Price */}
              <div className="mt-1">
                <p className="text-accent font-bold">
                  Rs.{discountedPrice.toFixed(0)}
                </p>

                {p.discount && (
                  <div className="flex gap-2 text-xs text-muted-foreground">
                    <span className="line-through">
                      Rs.{p.price}
                    </span>
                    <span>-{p.discount}%</span>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}