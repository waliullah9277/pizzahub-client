"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import DashboardLayout from "@/components/dashboard/dashboard-layout";
import {
  getVendorDashboardStats,
  type VendorDashboardResponse,
} from "@/services/order.service";
import { toast } from "sonner";
import {
  UtensilsCrossed,
  ShoppingBag,
  Clock,
  Crown,
  Plus,
  ArrowRight,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import {
  BarChartCard,
  DonutChartCard,
} from "@/components/dashboard/dashboard-charts";

const statusStyles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  accepted: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  cancelled: "bg-gray-100 text-gray-600",
};

export default function VendorDashboardPage() {
  const [dashboardData, setDashboardData] =
    useState<VendorDashboardResponse | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await getVendorDashboardStats();
        setDashboardData(response);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to load dashboard data.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const stats = [
    {
      title: "Total Menu Items",
      value: dashboardData?.stats.totalMenuItems ?? 0,
      icon: UtensilsCrossed,
      color: "bg-pink-100 text-pink-600",
    },
    {
      title: "Active Menu Items",
      value: dashboardData?.stats.activeMenuItems ?? 0,
      icon: CheckCircle2,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Total Orders",
      value: dashboardData?.stats.totalOrders ?? 0,
      icon: ShoppingBag,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Pending Orders",
      value: dashboardData?.stats.pendingOrders ?? 0,
      icon: Clock,
      color: "bg-amber-100 text-amber-600",
    },
  ];

  const subscriptionPlan = dashboardData?.stats.subscriptionPlan || "free";

  const isPremium = subscriptionPlan.toLowerCase() === "premium";

  const orderStats = dashboardData?.stats;

  const orderChartData = [
    {
      name: "Pending",
      value: orderStats?.pendingOrders ?? 0,
      color: "#FFB547",
    },
    {
      name: "Accepted",
      value: orderStats?.acceptedOrders ?? 0,
      color: "#16A34A",
    },
    {
      name: "Rejected",
      value: orderStats?.rejectedOrders ?? 0,
      color: "#EF4444",
    },
  ];

  const menuChartData = [
    { name: "Total", value: orderStats?.totalMenuItems ?? 0, color: "#D70F64" },
    {
      name: "Approved",
      value: orderStats?.activeMenuItems ?? 0,
      color: "#16A34A",
    },
    {
      name: "Awaiting / Other",
      value: Math.max(
        (orderStats?.totalMenuItems ?? 0) - (orderStats?.activeMenuItems ?? 0),
        0,
      ),
      color: "#FFB547",
    },
  ];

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
                    {loading ? "..." : stat.value}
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

      {/* Additional Order Statistics */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#F0DDE4] bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#786B72]">Accepted Orders</p>
              <h3 className="mt-2 text-2xl font-bold text-green-600">
                {loading ? "..." : (dashboardData?.stats.acceptedOrders ?? 0)}
              </h3>
            </div>
            <CheckCircle2 size={25} className="text-green-600" />
          </div>
        </div>

        <div className="rounded-2xl border border-[#F0DDE4] bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#786B72]">Rejected Orders</p>
              <h3 className="mt-2 text-2xl font-bold text-red-600">
                {loading ? "..." : (dashboardData?.stats.rejectedOrders ?? 0)}
              </h3>
            </div>
            <XCircle size={25} className="text-red-600" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <DonutChartCard
          title="Customer Orders"
          description="Pending, accepted and rejected orders."
          data={orderChartData}
          loading={loading}
        />

        <BarChartCard
          title="Menu Items"
          description="Your menu items by approval status."
          data={menuChartData}
          loading={loading}
        />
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
            href="/vendor/dashboard/order"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D70F64] hover:underline"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="py-12 text-center text-sm text-[#786B72]">
            Loading recent orders...
          </div>
        ) : !dashboardData?.recentOrders.length ? (
          <div className="px-6 py-12 text-center">
            <ShoppingBag size={40} className="mx-auto text-[#D70F64]" />

            <h3 className="mt-3 font-bold text-[#292126]">
              No customer orders yet
            </h3>

            <p className="mt-1 text-sm text-[#786B72]">
              Your latest orders will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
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
                {dashboardData.recentOrders.map((order) => (
                  <tr key={order._id} className="transition hover:bg-[#FFF9FB]">
                    <td className="px-6 py-4 font-medium text-[#292126]">
                      #{order._id.slice(-6).toUpperCase()}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#FCE8EF] text-sm font-bold text-[#D70F64]">
                          {order.customer?.image ? (
                            <Image
                              src={order.customer.image}
                              alt={order.customer.name || "Customer"}
                              fill
                              unoptimized
                              className="object-cover"
                            />
                          ) : (
                            order.customer?.name?.charAt(0).toUpperCase() || "C"
                          )}
                        </div>

                        <div>
                          <p className="font-semibold text-[#292126]">
                            {order.customer?.name || "Customer"}
                          </p>
                          <p className="mt-0.5 text-xs text-[#786B72]">
                            {order.customer?.email || "Unavailable"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-[#292126]">
                      {order.menuItem?.itemName || "Pizza unavailable"}
                    </td>

                    <td className="px-6 py-4 font-medium text-[#292126]">
                      {order.menuItem ? `৳${order.menuItem.price}` : "—"}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                          statusStyles[order.status] ||
                          "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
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
                You're on the {isPremium ? "Premium" : "Free"} Plan
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#786B72]">
                {isPremium
                  ? "Enjoy your Premium benefits and unlimited menu item opportunities."
                  : "Upgrade to Premium to add unlimited menu items and unlock more business opportunities."}
              </p>
            </div>
          </div>

          <Link
            href="/vendor/dashboard/subscription"
            className="inline-flex shrink-0 items-center justify-center rounded-xl border border-[#D70F64] px-5 py-3 text-sm font-semibold text-[#D70F64] transition-colors hover:bg-[#D70F64] hover:text-white"
          >
            {isPremium ? "Manage Plan" : "View Plans"}
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
