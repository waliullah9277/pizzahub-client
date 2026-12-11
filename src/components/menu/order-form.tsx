"use client";

import { useState } from "react";
import { CalendarDays, MapPin, MessageSquare, X } from "lucide-react";

interface OrderFormProps {
  isOpen: boolean;
  onClose: () => void;
  itemName: string;
  onSubmit: (data: {
    deliveryDate: string;
    deliveryAddress: string;
    message: string;
  }) => void;
  isSubmitting: boolean;
}

const OrderForm = ({
  isOpen,
  onClose,
  itemName,
  onSubmit,
  isSubmitting,
}: OrderFormProps) => {
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [message, setMessage] = useState("");

  if (!isOpen) return null;

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!deliveryDate || !deliveryAddress.trim()) {
      return;
    }

    onSubmit({
      deliveryDate,
      deliveryAddress: deliveryAddress.trim(),
      message: message.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#211920] px-6 py-5">
          <div>
            <h2 className="font-heading text-xl font-bold text-white">
              Place Your Order
            </h2>
            <p className="mt-1 text-sm text-white/65">Ordering: {itemName}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-lg p-2 text-white transition hover:bg-white/10"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {/* Delivery Date */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#292126]">
              <CalendarDays size={17} className="text-[#D70F64]" />
              Delivery Date
            </label>

            <input
              type="date"
              min={minDate}
              value={deliveryDate}
              onChange={(e) => setDeliveryDate(e.target.value)}
              required
              disabled={isSubmitting}
              className="w-full rounded-xl border border-[#F0DDE4] px-4 py-3 text-sm text-[#292126] outline-none transition focus:border-[#D70F64] focus:ring-2 focus:ring-[#D70F64]/10"
            />
          </div>

          {/* Delivery Address */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#292126]">
              <MapPin size={17} className="text-[#D70F64]" />
              Delivery Address
            </label>

            <textarea
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="Enter your complete delivery address..."
              rows={3}
              minLength={10}
              required
              disabled={isSubmitting}
              className="w-full resize-none rounded-xl border border-[#F0DDE4] px-4 py-3 text-sm text-[#292126] outline-none transition placeholder:text-[#A99AA1] focus:border-[#D70F64] focus:ring-2 focus:ring-[#D70F64]/10"
            />
          </div>

          {/* Additional Message */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#292126]">
              <MessageSquare size={17} className="text-[#D70F64]" />
              Additional Message
              <span className="font-normal text-[#93858C]">(Optional)</span>
            </label>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Any special instructions?"
              rows={2}
              maxLength={500}
              disabled={isSubmitting}
              className="w-full resize-none rounded-xl border border-[#F0DDE4] px-4 py-3 text-sm text-[#292126] outline-none transition placeholder:text-[#A99AA1] focus:border-[#D70F64] focus:ring-2 focus:ring-[#D70F64]/10"
            />

            <p className="mt-1 text-right text-xs text-[#93858C]">
              {message.length}/500
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 rounded-xl border border-[#F0DDE4] px-4 py-3 text-sm font-semibold text-[#62545C] transition hover:bg-[#FFF7F9] disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 rounded-xl bg-[#D70F64] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#B90B54] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderForm;
