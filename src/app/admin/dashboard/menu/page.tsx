"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  Pizza,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import DashboardLayout from "@/components/dashboard/dashboard-layout";
import DeleteMenuModal from "@/components/menu/DeleteMenuModal";
import {
  deleteAdminMenuItem,
  getAdminMenuItems,
  updateMenuItemStatus,
} from "@/services/menu.service";
import type { MenuItem } from "@/types/menu.types";

const AdminMenuPage = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [itemToDelete, setItemToDelete] = useState<MenuItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Fetch all menu items
  const fetchMenuItems = useCallback(async () => {
    try {
      setLoading(true);

      const result = await getAdminMenuItems();
      setMenuItems(result.menuItems);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to fetch menu items.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMenuItems();
  }, [fetchMenuItems]);

  // Get unique categories
  const categories = useMemo(() => {
    return [...new Set(menuItems.map((item) => item.category).filter(Boolean))];
  }, [menuItems]);

  // Filter menu items
  const filteredMenuItems = useMemo(() => {
    return menuItems.filter((item) => {
      const search = searchTerm.trim().toLowerCase();

      const matchesSearch =
        item.itemName.toLowerCase().includes(search) ||
        item.vendorName.toLowerCase().includes(search);

      const matchesStatus =
        selectedStatus === "all" || item.status === selectedStatus;

      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [menuItems, searchTerm, selectedStatus, selectedCategory]);

  // Count menu items by status
  const pendingCount = menuItems.filter(
    (item) => item.status === "pending",
  ).length;

  const approvedCount = menuItems.filter(
    (item) => item.status === "approved",
  ).length;

  const rejectedCount = menuItems.filter(
    (item) => item.status === "rejected",
  ).length;

  // Approve or reject menu item (pending or already published)
  const handleStatusUpdate = async (
    id: string,
    status: "approved" | "rejected",
  ) => {
    try {
      setUpdatingId(id);

      const result = await updateMenuItemStatus(id, status);

      setMenuItems((previousItems) =>
        previousItems.map((item) =>
          item._id === id ? { ...item, status } : item,
        ),
      );

      toast.success(result.message);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update menu status.",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete menu item
  const handleDelete = async () => {
    if (!itemToDelete) return;

    try {
      setIsDeleting(true);

      const result = await deleteAdminMenuItem(itemToDelete._id);

      setMenuItems((previousItems) =>
        previousItems.filter((item) => item._id !== itemToDelete._id),
      );

      toast.success(result.message);
      setItemToDelete(null);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete menu item.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const getStatusStyle = (status: MenuItem["status"]) => {
    switch (status) {
      case "approved":
        return "bg-green-50 text-green-700";

      case "rejected":
        return "bg-red-50 text-red-600";

      default:
        return "bg-amber-50 text-amber-700";
    }
  };

  const stats = [
    {
      label: "Total Items",
      value: menuItems.length,
      icon: <Pizza size={20} className="text-[#D70F64]" />,
    },
    {
      label: "Pending",
      value: pendingCount,
      icon: <Clock size={20} className="text-amber-600" />,
    },
    {
      label: "Approved",
      value: approvedCount,
      icon: <CheckCircle size={20} className="text-green-600" />,
    },
    {
      label: "Rejected",
      value: rejectedCount,
      icon: <XCircle size={20} className="text-red-600" />,
    },
  ];

  return (
    <DashboardLayout
      role="admin"
      title="Manage Menu Items"
      description="Review, approve and manage restaurant menu submissions."
    >
      <div className="space-y-6">
        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[#F0DDE4] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#786B72]">{stat.label}</p>
                {stat.icon}
              </div>

              <h3 className="mt-3 text-3xl font-bold text-[#292126]">
                {stat.value}
              </h3>
            </div>
          ))}
        </div>

        {/* Menu Management */}
        <div className="overflow-hidden rounded-xl border border-[#F0DDE4] bg-white">
          <div className="border-b border-[#F0DDE4] p-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-lg font-bold text-[#292126]">
                  All Menu Items
                </h2>
                <p className="mt-1 text-sm text-[#786B72]">
                  Review restaurant submissions and manage their status.
                </p>
              </div>

              <button
                type="button"
                onClick={fetchMenuItems}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#F0DDE4] px-4 py-2.5 text-sm font-semibold text-[#292126] transition hover:bg-[#FFF7F5] disabled:opacity-50"
              >
                <RefreshCw
                  size={16}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>
            </div>

            {/* Search and Filters */}
            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="flex items-center rounded-lg border border-[#F0DDE4] px-3">
                <Search size={17} className="text-[#786B72]" />

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search pizza or vendor..."
                  className="w-full bg-transparent px-3 py-2.5 text-sm outline-none"
                />
              </div>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="rounded-lg border border-[#F0DDE4] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#D70F64]"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="rounded-lg border border-[#F0DDE4] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#D70F64]"
              >
                <option value="all">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Table */}
          {loading ? (
            <div className="py-16 text-center text-sm text-[#786B72]">
              Loading menu items...
            </div>
          ) : filteredMenuItems.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <Pizza size={36} className="mx-auto text-[#D70F64]" />
              <h3 className="mt-3 font-semibold text-[#292126]">
                No Menu Items Found
              </h3>
              <p className="mt-1 text-sm text-[#786B72]">
                Try changing your search or filters.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left">
                <thead className="bg-[#FFF7F5]">
                  <tr className="text-xs uppercase tracking-wide text-[#786B72]">
                    <th className="px-5 py-4 font-semibold">Pizza</th>
                    <th className="px-5 py-4 font-semibold">Vendor</th>
                    <th className="px-5 py-4 font-semibold">Category</th>
                    <th className="px-5 py-4 font-semibold">Price</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                    <th className="px-5 py-4 font-semibold">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0DDE4]">
                  {filteredMenuItems.map((item) => (
                    <tr
                      key={item._id}
                      className="transition hover:bg-[#FFF7F5]/70"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.images[0]}
                            alt={item.itemName}
                            className="h-12 w-12 rounded-lg object-cover"
                          />

                          <div>
                            <p className="font-semibold text-[#292126]">
                              {item.itemName}
                            </p>
                            <p className="mt-1 text-xs text-[#786B72]">
                              {item.location}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-[#292126]">
                        {item.vendorName}
                      </td>

                      <td className="px-5 py-4 text-sm text-[#786B72]">
                        {item.category}
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-[#292126]">
                        ৳{item.price}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(item.status)}`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          {item.status !== "approved" && (
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusUpdate(item._id, "approved")
                              }
                              disabled={updatingId === item._id}
                              className="inline-flex items-center gap-1 rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
                            >
                              <CheckCircle size={14} />
                              Approve
                            </button>
                          )}

                          {item.status !== "rejected" && (
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusUpdate(item._id, "rejected")
                              }
                              disabled={updatingId === item._id}
                              className="inline-flex items-center gap-1 rounded-lg bg-red-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-600 disabled:opacity-50"
                            >
                              <XCircle size={14} />
                              Reject
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => setItemToDelete(item)}
                            aria-label={`Delete ${item.itemName}`}
                            className="inline-flex items-center rounded-lg border border-[#F0DDE4] p-2 text-[#786B72] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!loading && filteredMenuItems.length > 0 && (
            <div className="border-t border-[#F0DDE4] px-5 py-4 text-sm text-[#786B72]">
              Showing {filteredMenuItems.length} of {menuItems.length} items
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation */}
      {itemToDelete && (
        <DeleteMenuModal
          itemName={itemToDelete.itemName}
          isDeleting={isDeleting}
          onClose={() => setItemToDelete(null)}
          onConfirm={handleDelete}
        />
      )}
    </DashboardLayout>
  );
};

export default AdminMenuPage;
