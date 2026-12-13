"use client";
import Image from "next/image";
import Link from "next/link";
import DashboardLayout from "@/components/dashboard/dashboard-layout";
import { getMyOrders, type MyOrder } from "@/services/order.service";
import { toast } from "sonner";
import {
  ShoppingBag,
  Clock,
  CheckCircle2,
  XCircle,
  MapPin,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import {
  BarChartCard,
  DonutChartCard,
} from "@/components/dashboard/dashboard-charts";

const statusStyles = {
  pending: "bg-amber-100 text-amber-700",
  accepted: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  cancelled: "bg-gray-100 text-gray-600",
};

const statsConfig = [
  {
    title: "Total Orders",
    icon: ShoppingBag,
    color: "bg-pink-100 text-pink-600",
    status: "total",
  },
  {
    title: "Pending Orders",
    icon: Clock,
    color: "bg-amber-100 text-amber-600",
    status: "pending",
  },
  {
    title: "Accepted Orders",
    icon: CheckCircle2,
    color: "bg-green-100 text-green-600",
    status: "accepted",
  },
  {
    title: "Rejected Orders",
    icon: XCircle,
    color: "bg-red-100 text-red-600",
    status: "rejected",
  },
];

export default function CustomerDashboardPage() {
  const [orders, setOrders] = useState<MyOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await getMyOrders();
        setOrders(response.orders);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to load your orders.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatValue = (status: string) => {
    if (status === "total") return orders.length;

    return orders.filter((order) => order.status === status).length;
  };

  const statusChartData = [
    { name: "Pending", value: getStatValue("pending"), color: "#FFB547" },
    { name: "Accepted", value: getStatValue("accepted"), color: "#16A34A" },
    { name: "Rejected", value: getStatValue("rejected"), color: "#EF4444" },
    { name: "Cancelled", value: getStatValue("cancelled"), color: "#9CA3AF" },
  ];

  // Orders in the last 6 months
  const monthlyOrders = useMemo(() => {
    const now = new Date();

    const months = Array.from({ length: 6 }, (_, index) => {
      const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);

      return {
        key: `${date.getFullYear()}-${date.getMonth()}`,
        name: date.toLocaleString("en-US", { month: "short" }),
        value: 0,
        color: "#D70F64",
      };
    });

    orders.forEach((order) => {
      const date = new Date(order.createdAt);
      const month = months.find(
        (item) => item.key === `${date.getFullYear()}-${date.getMonth()}`,
      );

      if (month) month.value += 1;
    });

    return months;
  }, [orders]);

  return (
    <DashboardLayout
      role="customer"
      title="Customer Dashboard"
      description="Welcome back! Here's an overview of your pizza orders."
    >
      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statsConfig.map((stat) => {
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
                    {loading ? "..." : getStatValue(stat.status)}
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

      {/* Charts */}
      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <DonutChartCard
          title="Orders by Status"
          description="How your pizza orders are progressing."
          data={statusChartData}
          loading={loading}
        />

        <BarChartCard
          title="Orders Over Time"
          description="Your orders in the last 6 months."
          data={monthlyOrders}
          loading={loading}
        />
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

        <Link
          href="/menu"
          className="mt-5 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#D70F64] transition-colors hover:bg-pink-50"
        >
          Explore Pizza Menu
        </Link>
      </div>

      {/* Recent Orders */}
      <div className="mt-8 rounded-2xl border border-[#F0DDE4] bg-white p-6">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#292126]">Recent Orders</h2>
            <p className="mt-1 text-sm text-[#786B72]">
              Your latest pizza orders.
            </p>
          </div>

          <Link
            href="/dashboard/customer/my-orders"
            className="flex shrink-0 items-center gap-1 text-sm font-semibold text-[#D70F64] transition hover:text-[#B90B54]"
          >
            View All
            <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="py-12 text-center text-sm text-[#786B72]">
            Loading your orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="py-12 text-center">
            <ShoppingBag size={40} className="mx-auto text-[#D70F64]" />

            <h3 className="mt-4 font-semibold text-[#292126]">No orders yet</h3>

            <p className="mt-2 text-sm text-[#786B72]">
              Once you place an order, you can track it from here.
            </p>

            <Link
              href="/menu"
              className="mt-5 inline-flex rounded-xl bg-[#D70F64] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B90B54]"
            >
              Explore Menu
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.slice(0, 5).map((order) => (
              <div
                key={order._id}
                className="flex flex-col gap-4 rounded-xl border border-[#F0DDE4] p-4 transition hover:bg-[#FFF7F9] sm:flex-row sm:items-center"
              >
                {/* Pizza Image */}
                <div className="relative h-20 w-full shrink-0 overflow-hidden rounded-xl bg-[#FCE8EF] sm:w-24">
                  {order.menuItem?.images?.[0] && (
                    <Image
                      src={order.menuItem.images[0]}
                      alt={order.menuItem.itemName}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  )}
                </div>

                {/* Order Information */}
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-[#292126]">
                    {order.menuItem?.itemName || "Pizza unavailable"}
                  </h3>

                  <p className="mt-1 text-sm text-[#786B72]">
                    {order.menuItem?.vendorName || "Restaurant"}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#786B72]">
                    <span className="flex items-center gap-1">
                      <CalendarDays size={14} />
                      {order.deliveryDate}
                    </span>

                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {order.menuItem?.location || "Location unavailable"}
                    </span>
                  </div>
                </div>

                {/* Price and Status */}
                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <p className="text-lg font-bold text-[#D70F64]">
                    {order.menuItem ? `৳${order.menuItem.price}` : "—"}
                  </p>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${statusStyles[order.status]}`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
