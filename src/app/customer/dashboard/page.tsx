import DashboardLayout from "@/components/dashboard/dashboard-layout";
import { ShoppingBag, Clock, CheckCircle2, XCircle } from "lucide-react";

const stats = [
  {
    title: "Total Orders",
    value: "12",
    icon: ShoppingBag,
    color: "bg-pink-100 text-pink-600",
  },
  {
    title: "Pending Orders",
    value: "03",
    icon: Clock,
    color: "bg-amber-100 text-amber-600",
  },
  {
    title: "Accepted Orders",
    value: "07",
    icon: CheckCircle2,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Rejected Orders",
    value: "02",
    icon: XCircle,
    color: "bg-red-100 text-red-600",
  },
];

export default function CustomerDashboardPage() {
  return (
    <DashboardLayout
      role="customer"
      title="Customer Dashboard"
      description="Welcome back! Here's an overview of your pizza orders."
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

      {/* Welcome Section */}
      <div className="mt-8 rounded-2xl bg-[#D70F64] p-6 text-white sm:p-8">
        <h2 className="text-2xl font-bold">
          Hungry? Your Next Favorite Pizza Awaits!
        </h2>

        <p className="mt-2 max-w-xl text-sm leading-6 text-white/85">
          Explore delicious pizzas from trusted restaurants and order your
          favorite slice today.
        </p>

        <a
          href="/menu"
          className="mt-5 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#D70F64] transition-colors hover:bg-pink-50"
        >
          Explore Pizza Menu
        </a>
      </div>

      {/* Recent Orders Placeholder */}
      <div className="mt-8 rounded-2xl border border-[#F0DDE4] bg-white p-6">
        <h2 className="text-lg font-bold text-[#292126]">Recent Orders</h2>

        <div className="py-12 text-center">
          <ShoppingBag size={40} className="mx-auto text-[#D70F64]" />

          <h3 className="mt-4 font-semibold text-[#292126]">
            Your recent orders will appear here
          </h3>

          <p className="mt-2 text-sm text-[#786B72]">
            Once you place an order, you can track it from here.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
