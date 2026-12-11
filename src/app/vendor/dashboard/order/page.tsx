"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import DashboardLayout from "@/components/dashboard/dashboard-layout";
import {
  getVendorOrders,
  updateVendorOrderStatus,
  type VendorOrder,
} from "@/services/order.service";
import { toast } from "sonner";
import {
  ShoppingBag,
  ArrowLeft,
  Clock,
  CheckCircle2,
  XCircle,
  CalendarDays,
} from "lucide-react";

const statusStyles = {
  pending: "bg-amber-100 text-amber-700",
  accepted: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  cancelled: "bg-gray-100 text-gray-600",
};

export default function VendorOrdersPage() {
  const [orders, setOrders] = useState<VendorOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingOrderId, setProcessingOrderId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await getVendorOrders();
        setOrders(response.orders);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to load vendor orders.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleOrderAction = async (
    orderId: string,
    status: "accepted" | "rejected",
  ) => {
    setProcessingOrderId(orderId);

    try {
      const response = await updateVendorOrderStatus(orderId, status);

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId ? { ...order, status } : order,
        ),
      );

      toast.success(response.message);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update order status.",
      );
    } finally {
      setProcessingOrderId(null);
    }
  };

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
      color: "bg-pink-100 text-pink-600",
    },
    {
      title: "Pending",
      value: orders.filter((order) => order.status === "pending").length,
      icon: Clock,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "Accepted",
      value: orders.filter((order) => order.status === "accepted").length,
      icon: CheckCircle2,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Rejected",
      value: orders.filter((order) => order.status === "rejected").length,
      icon: XCircle,
      color: "bg-red-100 text-red-600",
    },
  ];

  return (
    <DashboardLayout
      role="vendor"
      title="Customer Orders"
      description="View and manage orders placed by your customers."
    >
      <Link
        href="/vendor/dashboard"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#786B72] transition hover:text-[#D70F64]"
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>

      {/* Order Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#F0DDE4] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#786B72]">{stat.title}</p>
                  <h3 className="mt-2 text-3xl font-extrabold text-[#292126]">
                    {loading ? "..." : stat.value}
                  </h3>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Orders Table */}
      <div className="mt-8">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#292126]">
              All Customer Orders
            </h2>
            <p className="mt-1 text-sm text-[#786B72]">
              Manage and monitor your customer orders.
            </p>
          </div>

          <span className="rounded-full bg-[#FCE8EF] px-3 py-1.5 text-sm font-bold text-[#D70F64]">
            {loading ? "..." : `${orders.length} Orders`}
          </span>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-[#F0DDE4] bg-white py-16 text-center text-sm text-[#786B72]">
            Loading customer orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl border border-[#F0DDE4] bg-white px-6 py-16 text-center">
            <ShoppingBag size={45} className="mx-auto text-[#D70F64]" />

            <h3 className="mt-4 text-lg font-bold text-[#292126]">
              No customer orders yet
            </h3>

            <p className="mt-2 text-sm text-[#786B72]">
              Orders placed on your menu items will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-[#F0DDE4] bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1250px] text-left">
                <thead className="bg-[#FFF7F9]">
                  <tr className="border-b border-[#F0DDE4]">
                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#786B72]">
                      Customer
                    </th>
                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#786B72]">
                      Pizza
                    </th>
                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#786B72]">
                      Price
                    </th>
                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#786B72]">
                      Delivery Details
                    </th>
                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#786B72]">
                      Message
                    </th>
                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#786B72]">
                      Status
                    </th>
                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#786B72]">
                      Order Date
                    </th>
                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#786B72]">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0DDE4]">
                  {orders.map((order) => (
                    <tr
                      key={order._id}
                      className="transition hover:bg-[#FFF9FB]"
                    >
                      {/* Customer */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#FCE8EF] text-sm font-bold text-[#D70F64]">
                            {order.customer?.image ? (
                              <Image
                                src={order.customer.image}
                                alt={order.customer.name || "Customer"}
                                fill
                                unoptimized
                                className="object-cover"
                              />
                            ) : (
                              order.customer?.name?.charAt(0).toUpperCase() ||
                              "C"
                            )}
                          </div>

                          <div className="min-w-0">
                            <p className="font-bold text-[#292126]">
                              {order.customer?.name || "Customer"}
                            </p>
                            <p className="mt-1 max-w-[180px] truncate text-xs text-[#786B72]">
                              {order.customer?.email || "Unavailable"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Pizza */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-[#FCE8EF]">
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

                          <div>
                            <p className="font-semibold text-[#292126]">
                              {order.menuItem?.itemName || "Pizza unavailable"}
                            </p>
                            <p className="mt-1 text-xs text-[#786B72]">
                              {order.menuItem?.category || "Pizza Order"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Price */}
                      <td className="px-5 py-4">
                        <span className="font-bold text-[#D70F64]">
                          {order.menuItem ? `৳${order.menuItem.price}` : "—"}
                        </span>
                      </td>

                      {/* Delivery Details */}
                      <td className="px-5 py-4">
                        <div className="max-w-[190px]">
                          <p className="flex items-center gap-2 text-sm font-semibold text-[#292126]">
                            <CalendarDays
                              size={14}
                              className="shrink-0 text-[#D70F64]"
                            />
                            {order.deliveryDate}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-[#786B72]">
                            {order.deliveryAddress}
                          </p>
                        </div>
                      </td>

                      {/* Message */}
                      <td className="px-5 py-4">
                        <p className="max-w-[150px] text-sm text-[#786B72]">
                          {order.message || "No message"}
                        </p>
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold capitalize ${statusStyles[order.status]}`}
                        >
                          {order.status}
                        </span>
                      </td>

                      {/* Order Date */}
                      <td className="px-5 py-4">
                        <p className="text-sm text-[#786B72]">
                          {new Date(order.createdAt).toLocaleDateString(
                            "en-BD",
                          )}
                        </p>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        {order.status === "pending" ? (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                handleOrderAction(order._id, "accepted")
                              }
                              disabled={processingOrderId === order._id}
                              className="inline-flex items-center gap-1 rounded-lg bg-green-100 px-3 py-2 text-xs font-bold text-green-700 transition hover:bg-green-200 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <CheckCircle2 size={14} />
                              {processingOrderId === order._id
                                ? "Processing..."
                                : "Accept"}
                            </button>

                            <button
                              onClick={() =>
                                handleOrderAction(order._id, "rejected")
                              }
                              disabled={processingOrderId === order._id}
                              className="inline-flex items-center gap-1 rounded-lg bg-red-100 px-3 py-2 text-xs font-bold text-red-700 transition hover:bg-red-200 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <XCircle size={14} />
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs font-semibold text-[#786B72]">
                            {order.status === "accepted"
                              ? "Order Accepted"
                              : order.status === "rejected"
                                ? "Order Rejected"
                                : "No Action"}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-t border-[#F0DDE4] px-5 py-3">
              <p className="text-xs text-[#786B72]">
                Showing {orders.length} customer orders
              </p>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
