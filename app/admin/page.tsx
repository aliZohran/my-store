import prisma from "@/lib/prisma";

export default async function AdminDashboard() {

  // Count data
  const totalProducts =
    await prisma.product.count();

  const totalOrders =
    await prisma.order.count();

  const totalUsers =
    await prisma.user.count();

  // Revenue calculation
  const revenue = await prisma.order.aggregate({
    _sum: {
      total: true,
    },
  });

  return (
    <div className="space-y-8">

      {/* Heading */}
      <div>
        <h1
          className="
            text-3xl font-bold
            text-foreground
          "
        >
          Dashboard
        </h1>

        <p className="text-muted-foreground">
          Welcome to your store admin panel
        </p>
      </div>

      {/* Stats */}
      <div
        className="
          grid gap-6
          sm:grid-cols-2
          lg:grid-cols-4
        "
      >

        {/* Products */}
        <div
          className="
            rounded-2xl border border-border
            bg-card p-6
          "
        >
          <p className="text-sm text-muted-foreground">
            Products
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {totalProducts}
          </h2>
        </div>

        {/* Orders */}
        <div
          className="
            rounded-2xl border border-border
            bg-card p-6
          "
        >
          <p className="text-sm text-muted-foreground">
            Orders
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {totalOrders}
          </h2>
        </div>

        {/* Users */}
        <div
          className="
            rounded-2xl border border-border
            bg-card p-6
          "
        >
          <p className="text-sm text-muted-foreground">
            Users
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {totalUsers}
          </h2>
        </div>

        {/* Revenue */}
        <div
          className="
            rounded-2xl border border-border
            bg-card p-6
          "
        >
          <p className="text-sm text-muted-foreground">
            Revenue
          </p>

          <h2 className="text-3xl font-bold mt-2">
            ${revenue._sum.total || 0}
          </h2>
        </div>

      </div>
    </div>
  );
}