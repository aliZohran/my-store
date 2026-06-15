"use client"
import { useState } from "react"
import { products } from "@/data/products"


export default function Search() {
  const [query, setQuery] = useState("")

  const filtered = products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div>
      <input
        type="text"
        placeholder="Search product..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border px-3 py-2"
      />

      {/* <div>
        {filtered.map((p) => (
          <p key={p.id}>{p.title}</p>
        ))}
      </div> */}
    </div>
  )
}