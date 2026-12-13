"use client";

import Image from "next/image";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import OrderTimeline from "@/components/orders/order-timeline";
import type { MyOrder } from "@/services/order.service";

interface OrderDetailsDialogProps {
  order: MyOrder | null;
  onClose: () => void;
}

const statusStyles = {
  pending: "bg-amber-100 text-amber-700",
  accepted: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  cancelled: "bg-gray-100 text-gray-600",
};

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-[#F0DDE4] py-2.5 text-sm last:border-0">
      <dt className="shrink-0 text-[#786B72]">{label}</dt>
      <dd className="break-words text-right font-medium text-[#292126]">
        {value}
      </dd>
    </div>
  );
}

export default function OrderDetailsDialog({
  order,
  onClose,
}: OrderDetailsDialogProps) {
  return (
    <Dialog
      open={!!order}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        {order && (
          <>
            <DialogHeader>
              <DialogTitle>Order Details</DialogTitle>
              <DialogDescription>
                Order ID: {order._id.slice(-8).toUpperCase()}
              </DialogDescription>
            </DialogHeader>

            {/* Pizza */}
            <div className="flex gap-4">
              <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-[#FCE8EF]">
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

              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D70F64]">
                  {order.menuItem?.category || "Pizza Order"}
                </p>

                <h3 className="mt-1 font-bold text-[#292126]">
                  {order.menuItem?.itemName || "Pizza unavailable"}
                </h3>

                <span
                  className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-bold capitalize ${statusStyles[order.status]}`}
                >
                  {order.status}
                </span>
              </div>
            </div>

            {/* Information */}
            <dl>
              <DetailRow
                label="Restaurant"
                value={order.menuItem?.vendorName || "Restaurant"}
              />
              <DetailRow
                label="Location"
                value={order.menuItem?.location || "N/A"}
              />
              <DetailRow
                label="Price"
                value={order.menuItem ? `৳${order.menuItem.price}` : "N/A"}
              />
              <DetailRow label="Delivery Date" value={order.deliveryDate} />
              <DetailRow
                label="Delivery Address"
                value={order.deliveryAddress}
              />
              <DetailRow
                label="Ordered On"
                value={formatDate(order.createdAt)}
              />
              {order.message && (
                <DetailRow label="Your Message" value={order.message} />
              )}
            </dl>

            {/* Timeline */}
            <div>
              <h4 className="mb-4 text-sm font-bold text-[#292126]">
                Order Status Timeline
              </h4>

              <OrderTimeline
                status={order.status}
                createdAt={order.createdAt}
                updatedAt={order.updatedAt}
              />
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
