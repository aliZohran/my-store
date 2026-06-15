import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-background">
      
      {/* SIDEBAR */}
      <aside
        className="
          w-64 shrink-0
          border-r border-border
          bg-card
          p-6
        "
      >
        {/* Logo */}
        <div className="mb-8">
          <h2
            className="
              text-2xl font-bold
              text-primary
            "
          >
            Admin Panel
          </h2>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">

          <Link
            href="/admin"
            className="
              block px-4 py-2 rounded-xl
              hover:bg-secondary
              transition
            "
          >
            Dashboard
          </Link>

          <Link
            href="/admin/products"
            className="
              block px-4 py-2 rounded-xl
              hover:bg-secondary
              transition
            "
          >
            Products
          </Link>

          <Link
            href="/admin/orders"
            className="
              block px-4 py-2 rounded-xl
              hover:bg-secondary
              transition
            "
          >
            Orders
          </Link>

          <Link
            href="/admin/users"
            className="
              block px-4 py-2 rounded-xl
              hover:bg-secondary
              transition
            "
          >
            Users
          </Link>

        </nav>
      </aside>

      {/* PAGE CONTENT */}
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}