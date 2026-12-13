"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle, CreditCard, Loader2, Search, Wallet } from "lucide-react";
import { toast } from "sonner";

import DashboardLayout from "@/components/dashboard/dashboard-layout";
import {
  getAdminTransactions,
  type Transaction,
} from "@/services/transaction.service";

const formatMoney = (amount: number, currency: string) => {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: (currency || "usd").toUpperCase(),
    }).format(amount);
  } catch {
    return `${amount} ${currency}`;
  }
};

const formatDate = (date: string) =>
  new Date(date).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const getStatusStyle = (status: string) => {
  switch (status) {
    case "paid":
      return "bg-green-50 text-green-700";

    case "failed":
    case "cancelled":
      return "bg-red-50 text-red-600";

    default:
      return "bg-amber-50 text-amber-700";
  }
};

const AdminTransactionsPage = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  useEffect(() => {
    const loadTransactions = async () => {
      try {
        const result = await getAdminTransactions();
        setTransactions(result.transactions);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to fetch transactions.",
        );
      } finally {
        setLoading(false);
      }
    };

    loadTransactions();
  }, []);

  const filteredTransactions = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return transactions.filter((transaction) => {
      const matchesSearch =
        !search ||
        transaction.vendor?.name.toLowerCase().includes(search) ||
        transaction.vendor?.email.toLowerCase().includes(search) ||
        transaction.vendor?.businessName?.toLowerCase().includes(search) ||
        transaction.stripeSessionId?.toLowerCase().includes(search);

      const matchesStatus =
        selectedStatus === "all" || transaction.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [transactions, searchTerm, selectedStatus]);

  const paidTransactions = transactions.filter(
    (transaction) => transaction.status === "paid",
  );

  const totalRevenue = paidTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );

  const revenueCurrency = transactions[0]?.currency || "usd";

  const stats = [
    {
      label: "Total Transactions",
      value: transactions.length.toLocaleString(),
      icon: CreditCard,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Successful Payments",
      value: paidTransactions.length.toLocaleString(),
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Total Revenue",
      value: formatMoney(totalRevenue, revenueCurrency),
      icon: Wallet,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <DashboardLayout
      role="admin"
      title="Transactions"
      description="Monitor vendor subscription payments."
    >
      <div className="space-y-6">
        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="flex items-center justify-between rounded-xl border border-[#F0DDE4] bg-white p-5"
              >
                <div>
                  <p className="text-sm text-[#786B72]">{stat.label}</p>
                  <p className="mt-2 text-2xl font-bold text-[#292126]">
                    {stat.value}
                  </p>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={22} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col gap-3 rounded-xl border border-[#F0DDE4] bg-white p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#786B72]"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by vendor name, email or session ID"
              className="h-11 w-full rounded-lg border border-[#F0DDE4] pl-10 pr-3 text-sm outline-none focus:border-[#D70F64]"
            />
          </div>

          <select
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
            className="h-11 rounded-lg border border-[#F0DDE4] bg-white px-3 text-sm outline-none focus:border-[#D70F64]"
          >
            <option value="all">All Status</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Transactions Table */}
        <div className="overflow-hidden rounded-xl border border-[#F0DDE4] bg-white">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-[#D70F64]" />
            </div>
          ) : filteredTransactions.length === 0 ? (
            <p className="py-20 text-center text-[#786B72]">
              No transactions found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] text-left text-sm">
                <thead className="bg-[#FFF7F5] text-[#786B72]">
                  <tr>
                    <th className="px-6 py-4 font-medium">Vendor</th>
                    <th className="px-6 py-4 font-medium">Plan</th>
                    <th className="px-6 py-4 font-medium">Amount</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Date</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0DDE4]">
                  {filteredTransactions.map((transaction) => (
                    <tr key={transaction._id}>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-[#292126]">
                          {transaction.vendor?.businessName ||
                            transaction.vendor?.name ||
                            "Deleted vendor"}
                        </p>
                        <p className="text-[#786B72]">
                          {transaction.vendor?.email || "N/A"}
                        </p>
                      </td>

                      <td className="px-6 py-4 capitalize text-[#786B72]">
                        {transaction.plan}
                      </td>

                      <td className="px-6 py-4 font-semibold text-[#292126]">
                        {formatMoney(transaction.amount, transaction.currency)}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(
                            transaction.status,
                          )}`}
                        >
                          {transaction.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-[#786B72]">
                        {formatDate(transaction.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminTransactionsPage;
