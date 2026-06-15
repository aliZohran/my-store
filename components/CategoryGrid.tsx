import prisma from "@/lib/prisma"

import Image from "next/image"
import Link from "next/link"

// ─────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────
export default async function CategoryGrid() {

  // Fetch categories from database
  const categories = await prisma.category.findMany({
    orderBy: {
      createdAt: "desc",
    },
  })

  return (
    <section className="mt-6">

      {/* Heading */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">
          Categories
        </h2>

        <Link
          href="/category/all"
          className="
            text-sm font-medium text-primary
            hover:opacity-80 transition-opacity
          "
        >
          View All
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">

        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            name={category.name}
            slug={category.slug}
            image={category.image}
          />
        ))}

      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Category Card
// ─────────────────────────────────────────────
type CategoryCardProps = {
  name: string
  slug: string
  image: string
}

function CategoryCard({
  name,
  slug,
  image,
}: CategoryCardProps) {

  return (
    <Link
      href={`/category/${slug}`}
      className="
        group relative flex flex-col overflow-hidden
        rounded-xl border border-border bg-card
        transition-all duration-300
        hover:-translate-y-1
        hover:border-primary/30
        hover:shadow-lg hover:shadow-primary/10
      "
    >

      {/* Image */}
      <div className="relative h-36 w-full overflow-hidden">

        <Image
          src={image}
          alt={name}
          fill
          unoptimized
          sizes="
            (max-width: 640px) 50vw,
            (max-width: 768px) 33vw,
            20vw
          "
          className="
            object-cover
            transition-transform duration-500
            group-hover:scale-105
          "
        />

        {/* Overlay */}
        <div
          className="
            absolute inset-0
            bg-foreground/20
            dark:bg-foreground/10
            transition-opacity duration-300
            group-hover:opacity-60
          "
        />
      </div>

      {/* Bottom content */}
      <div className="flex items-center justify-between px-3 py-2.5">

        <span className="text-sm font-semibold text-foreground">
          {name}
        </span>

        <ArrowIcon />

      </div>
    </Link>
  )
}

// ─────────────────────────────────────────────
// Arrow Icon
// ─────────────────────────────────────────────
function ArrowIcon() {
  return (
    <svg
      className="
        w-4 h-4 text-muted-foreground
        transition-all duration-300
        group-hover:translate-x-0.5
        group-hover:text-primary
      "
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 5l7 7-7 7"
      />
    </svg>
  )
}