import DashboardLayout from "@/components/dashboard/dashboard-layout";
import {
  Users,
  Store,
  ShoppingBag,
  UtensilsCrossed,
  Clock,
  CreditCard,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const stats = [
  {
    title: "Total Users",
    value: "1,250",
    icon: Users,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Total Vendors",
    value: "85",
    icon: Store,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Total Customers",
    value: "1,165",
    icon: ShoppingBag,
    color: "bg-pink-100 text-pink-600",
  },
  {
    title: "Total Menu Items",
    value: "340",
    icon: UtensilsCrossed,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Pending Approvals",
    value: "18",
    icon: Clock,
    color: "bg-amber-100 text-amber-600",
  },
  {
    title: "Total Transactions",
    value: "৳85,500",
    icon: CreditCard,
    color: "bg-green-100 text-green-600",
  },
];

const recentUsers = [
  {
    name: "Rahim Ahmed",
    email: "rahim@example.com",
    role: "Customer",
    status: "Active",
  },
  {
    name: "Nusrat Jahan",
    email: "nusrat@example.com",
    role: "Vendor",
    status: "Active",
  },
  {
    name: "Sakib Hasan",
    email: "sakib@example.com",
    role: "Customer",
    status: "Blocked",
  },
];

const pendingItems = [
  {
    name: "BBQ Chicken Pizza",
    vendor: "Pizza Palace",
    category: "Specialty Pizza",
    price: 690,
  },
  {
    name: "Four Cheese Pizza",
    vendor: "Italian Oven",
    category: "Specialty Pizza",
    price: 720,
  },
  {
    name: "Spicy Chicken Pizza",
    vendor: "Fire Crust",
    category: "Meat Lovers",
    price: 590,
  },
];

export default function AdminDashboardPage() {
  return (
    <DashboardLayout
      role="admin"
      title="Admin Dashboard"
      description="Monitor and manage your PizzaHub platform."
    >
      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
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

                  <h2 className="mt-3 text-2xl font-bold text-[#292126] sm:text-3xl">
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
      <div className="mt-8 flex flex-col justify-between gap-5 rounded-2xl bg-[#211920] p-6 text-white sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="text-sm font-medium text-[#FFB547]">
            PLATFORM ADMINISTRATION
          </p>

          <h2 className="mt-2 text-2xl font-bold">
            Welcome to PizzaHub Admin!
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-white/65">
            Manage users, review menu submissions and monitor platform
            transactions from one place.
          </p>
        </div>

        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#D70F64]">
          <Store size={32} />
        </div>
      </div>

      {/* Quick Management Links */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {[
          {
            title: "Manage Users",
            description: "View, search and manage platform users.",
            href: "/admin/dashboard/users",
            icon: Users,
          },
          {
            title: "Manage Menu Items",
            description: "Review and approve vendor menu submissions.",
            href: "/admin/dashboard/menu",
            icon: UtensilsCrossed,
          },
          {
            title: "Transactions",
            description: "Monitor vendor subscription payments.",
            href: "/admin/dashboard/transactions",
            icon: CreditCard,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-2xl border border-[#F0DDE4] bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCE8EF] text-[#D70F64]">
                  <Icon size={22} />
                </div>

                <ArrowUpRight
                  size={19}
                  className="text-[#A1959B] transition-colors group-hover:text-[#D70F64]"
                />
              </div>

              <h3 className="mt-5 font-bold text-[#292126]">{item.title}</h3>

              <p className="mt-2 text-sm leading-6 text-[#786B72]">
                {item.description}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Recent Users */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-[#F0DDE4] bg-white">
        <div className="flex items-center justify-between border-b border-[#F0DDE4] p-6">
          <div>
            <h2 className="text-lg font-bold text-[#292126]">Recent Users</h2>
            <p className="mt-1 text-sm text-[#786B72]">
              Recently registered platform members.
            </p>
          </div>

          <Link
            href="/admin/dashboard/users"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D70F64] hover:underline"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-[#FFF7F5] text-[#786B72]">
              <tr>
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Email</th>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F0DDE4]">
              {recentUsers.map((user) => (
                <tr key={user.email}>
                  <td className="px-6 py-4 font-semibold text-[#292126]">
                    {user.name}
                  </td>

                  <td className="px-6 py-4 text-[#786B72]">{user.email}</td>

                  <td className="px-6 py-4 text-[#786B72]">{user.role}</td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        user.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pending Menu Approvals */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-[#F0DDE4] bg-white">
        <div className="flex items-center justify-between border-b border-[#F0DDE4] p-6">
          <div>
            <h2 className="text-lg font-bold text-[#292126]">
              Pending Menu Approvals
            </h2>

            <p className="mt-1 text-sm text-[#786B72]">
              Menu items waiting for admin review.
            </p>
          </div>

          <Link
            href="/admin/dashboard/menu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D70F64] hover:underline"
          >
            Review All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="divide-y divide-[#F0DDE4]">
          {pendingItems.map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center sm:px-6"
            >
              <div>
                <h3 className="font-semibold text-[#292126]">{item.name}</h3>

                <p className="mt-1 text-sm text-[#786B72]">
                  {item.vendor} · {item.category}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span className="font-semibold text-[#292126]">
                  ৳{item.price}
                </span>

                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                  Pending
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
