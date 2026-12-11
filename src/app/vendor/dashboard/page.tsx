import DashboardLayout from "@/components/dashboard/dashboard-layout";
import {
  UtensilsCrossed,
  ShoppingBag,
  Clock,
  Crown,
  Plus,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const stats = [
  {
    title: "Total Menu Items",
    value: "08",
    icon: UtensilsCrossed,
    color: "bg-pink-100 text-pink-600",
  },
  {
    title: "Total Orders",
    value: "24",
    icon: ShoppingBag,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Pending Orders",
    value: "05",
    icon: Clock,
    color: "bg-amber-100 text-amber-600",
  },
  {
    title: "Subscription Plan",
    value: "Free",
    icon: Crown,
    color: "bg-purple-100 text-purple-600",
  },
];

const recentOrders = [
  {
    id: "PH-2001",
    customer: "Rahim Ahmed",
    item: "Pepperoni Feast",
    price: 650,
    status: "Pending",
  },
  {
    id: "PH-2002",
    customer: "Nusrat Jahan",
    item: "Margherita Classic",
    price: 450,
    status: "Accepted",
  },
  {
    id: "PH-2003",
    customer: "Sakib Hasan",
    item: "BBQ Chicken",
    price: 690,
    status: "Pending",
  },
];

function getStatusStyle(status: string) {
  switch (status) {
    case "Accepted":
      return "bg-green-100 text-green-700";
    case "Rejected":
      return "bg-red-100 text-red-700";
    default:
      return "bg-amber-100 text-amber-700";
  }
}

export default function VendorDashboardPage() {
  return (
    <DashboardLayout
      role="vendor"
      title="Vendor Dashboard"
      description="Manage your restaurant, menu items and customer orders."
    >
      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#F0DDE4] bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#786B72]">
                    {stat.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-[#292126]">
                    {stat.value}
                  </h2>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Welcome Banner */}
      <div className="mt-8 flex flex-col justify-between gap-5 rounded-2xl bg-[#D70F64] p-6 text-white sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="text-2xl font-bold">Grow Your Pizza Business!</h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-white/85">
            Add delicious pizzas to your menu and reach more customers with
            PizzaHub.
          </p>
        </div>

        <Link
          href="/vendor/add-menu"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#D70F64] transition-colors hover:bg-pink-50"
        >
          <Plus size={18} />
          Add Menu Item
        </Link>
      </div>

      {/* Recent Orders */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-[#F0DDE4] bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-[#F0DDE4] p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#292126]">
              Recent Customer Orders
            </h2>

            <p className="mt-1 text-sm text-[#786B72]">
              Keep track of your latest customer orders.
            </p>
          </div>

          <Link
            href="/vendor/dashboard/orders"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D70F64] hover:underline"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-[#FFF7F5] text-[#786B72]">
              <tr>
                <th className="px-6 py-4 font-semibold">Order ID</th>
                <th className="px-6 py-4 font-semibold">Customer</th>
                <th className="px-6 py-4 font-semibold">Pizza</th>
                <th className="px-6 py-4 font-semibold">Price</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F0DDE4]">
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td className="px-6 py-4 font-medium text-[#292126]">
                    {order.id}
                  </td>

                  <td className="px-6 py-4 text-[#786B72]">{order.customer}</td>

                  <td className="px-6 py-4 text-[#292126]">{order.item}</td>

                  <td className="px-6 py-4 font-medium text-[#292126]">
                    ৳{order.price}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Subscription Information */}
      <div className="mt-8 rounded-2xl border border-[#F0DDE4] bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
              <Crown size={24} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#292126]">
                You're on the Free Plan
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#786B72]">
                Upgrade to Premium to add unlimited menu items and unlock more
                business opportunities.
              </p>
            </div>
          </div>

          <Link
            href="/vendor/dashboard/subscription"
            className="inline-flex shrink-0 items-center justify-center rounded-xl border border-[#D70F64] px-5 py-3 text-sm font-semibold text-[#D70F64] transition-colors hover:bg-[#D70F64] hover:text-white"
          >
            View Plans
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
