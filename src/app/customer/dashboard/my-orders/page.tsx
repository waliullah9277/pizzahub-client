"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import DashboardLayout from "@/components/dashboard/dashboard-layout";
import OrderDetailsDialog from "@/components/orders/order-details-dialog";
import {
  getMyOrders,
  cancelOrder,
  type MyOrder,
} from "@/services/order.service";
import { toast } from "sonner";
import {
  ShoppingBag,
  CalendarDays,
  MapPin,
  Filter,
  ArrowLeft,
  XCircle,
  Eye,
  CreditCard,
} from "lucide-react";

const filters = [
  "all",
  "pending",
  "accepted",
  "rejected",
  "cancelled",
] as const;

type OrderFilter = (typeof filters)[number];

const statusStyles = {
  pending: "bg-amber-100 text-amber-700",
  accepted: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  cancelled: "bg-gray-100 text-gray-600",
};

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<MyOrder[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<OrderFilter>("all");
  const [loading, setLoading] = useState(true);
  const [cancellingOrderId, setCancellingOrderId] = useState<string | null>(
    null,
  );
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await getMyOrders();
        setOrders(response.orders);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to load orders.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    if (selectedFilter === "all") return orders;

    return orders.filter((order) => order.status === selectedFilter);
  }, [orders, selectedFilter]);

  // Always read the latest order data, so the modal updates after cancel
  const selectedOrder =
    orders.find((order) => order._id === selectedOrderId) ?? null;

  const handleCancelOrder = async (orderId: string) => {
    try {
      setCancellingOrderId(orderId);

      const response = await cancelOrder(orderId);

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? {
                ...order,
                status: "cancelled",
                updatedAt: new Date().toISOString(),
              }
            : order,
        ),
      );

      toast.success(response.message);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to cancel your order.",
      );
    } finally {
      setCancellingOrderId(null);
    }
  };

  // Payment button only (no real payment is processed here)
  const handlePayNow = () => {
    toast.info(
      "Online payment is not required. Please pay the restaurant when your pizza is delivered.",
    );
  };

  return (
    <DashboardLayout
      role="customer"
      title="My Orders"
      description="Track and manage all your pizza orders."
    >
      {/* Back to Dashboard */}
      <Link
        href="/customer/dashboard"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#786B72] transition hover:text-[#D70F64]"
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>

      {/* Order Filters */}
      <div className="rounded-2xl border border-[#F0DDE4] bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <Filter size={18} className="text-[#D70F64]" />
          <h2 className="font-bold text-[#292126]">Filter Orders</h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const count =
              filter === "all"
                ? orders.length
                : orders.filter((order) => order.status === filter).length;

            return (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold capitalize transition ${
                  selectedFilter === filter
                    ? "bg-[#D70F64] text-white shadow-md shadow-[#D70F64]/20"
                    : "bg-[#FFF7F9] text-[#786B72] hover:bg-[#FCE8EF] hover:text-[#D70F64]"
                }`}
              >
                {filter === "all" ? "All Orders" : filter}
                <span className="ml-2 opacity-75">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Orders List */}
      <div className="mt-6 space-y-4">
        {loading ? (
          <div className="rounded-2xl border border-[#F0DDE4] bg-white py-16 text-center text-sm text-[#786B72]">
            Loading your orders...
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="rounded-2xl border border-[#F0DDE4] bg-white px-6 py-16 text-center">
            <ShoppingBag size={45} className="mx-auto text-[#D70F64]" />

            <h3 className="mt-4 text-lg font-bold text-[#292126]">
              No orders found
            </h3>

            <p className="mt-2 text-sm text-[#786B72]">
              {selectedFilter === "all"
                ? "You haven't placed any orders yet."
                : `You don't have any ${selectedFilter} orders.`}
            </p>

            <Link
              href="/menu"
              className="mt-5 inline-flex rounded-xl bg-[#D70F64] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B90B54]"
            >
              Explore Pizza Menu
            </Link>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div
              key={order._id}
              className="overflow-hidden rounded-2xl border border-[#F0DDE4] bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="flex flex-col gap-5 p-5 sm:flex-row">
                {/* Pizza Image */}
                <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-xl bg-[#FCE8EF] sm:h-36 sm:w-40">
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
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#D70F64]">
                        {order.menuItem?.category || "Pizza Order"}
                      </p>

                      <h3 className="mt-1 text-xl font-bold text-[#292126]">
                        {order.menuItem?.itemName || "Pizza unavailable"}
                      </h3>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${statusStyles[order.status]}`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-[#786B72]">
                    Prepared by{" "}
                    <span className="font-semibold text-[#292126]">
                      {order.menuItem?.vendorName || "Restaurant"}
                    </span>
                  </p>

                  <div className="mt-4 grid gap-3 text-sm text-[#786B72] sm:grid-cols-2">
                    <p className="flex items-start gap-2">
                      <CalendarDays
                        size={16}
                        className="mt-0.5 shrink-0 text-[#D70F64]"
                      />
                      Delivery: {order.deliveryDate}
                    </p>

                    <p className="flex items-start gap-2">
                      <MapPin
                        size={16}
                        className="mt-0.5 shrink-0 text-[#D70F64]"
                      />
                      {order.deliveryAddress}
                    </p>
                  </div>

                  {order.message && (
                    <p className="mt-3 text-xs text-[#786B72]">
                      Message: {order.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Order Footer */}
              <div className="flex flex-col gap-4 border-t border-[#F0DDE4] bg-[#FFF7F9] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs text-[#786B72]">Order Total</p>

                  <p className="mt-1 text-xl font-extrabold text-[#D70F64]">
                    {order.menuItem ? `৳${order.menuItem.price}` : "—"}
                  </p>

                  <p className="mt-1 text-xs text-[#786B72]">
                    Ordered:{" "}
                    {new Date(order.createdAt).toLocaleDateString("en-BD")}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedOrderId(order._id)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#F0DDE4] bg-white px-4 py-2.5 text-sm font-semibold text-[#292126] transition hover:bg-[#FCE8EF] hover:text-[#D70F64]"
                  >
                    <Eye size={16} />
                    View Details
                  </button>

                  {order.status === "pending" && (
                    <button
                      type="button"
                      onClick={() => handleCancelOrder(order._id)}
                      disabled={cancellingOrderId === order._id}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <XCircle size={16} />
                      {cancellingOrderId === order._id
                        ? "Cancelling..."
                        : "Cancel Order"}
                    </button>
                  )}

                  {order.status === "accepted" && (
                    <button
                      type="button"
                      onClick={handlePayNow}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D70F64] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B90B54]"
                    >
                      <CreditCard size={16} />
                      Pay Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Order Details and Timeline */}
      <OrderDetailsDialog
        order={selectedOrder}
        onClose={() => setSelectedOrderId(null)}
      />
    </DashboardLayout>
  );
}
