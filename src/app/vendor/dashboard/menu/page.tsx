"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Search, Loader2, Eye, Pencil, Trash2 } from "lucide-react";
import DashboardLayout from "@/components/dashboard/dashboard-layout";
import type { MenuItem } from "@/types/menu.types";
import {
  getMyMenuItems,
  updateMenuAvailability,
  deleteMenuItem,
} from "@/services/menu.service";
import EditMenuModal from "@/components/menu/EditMenuModal";
import DeleteMenuModal from "@/components/menu/DeleteMenuModal";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function VendorMenuPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<MenuItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [updatingAvailabilityId, setUpdatingAvailabilityId] = useState<
    string | null
  >(null);

  // Fetch Vendor Menu Items
  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        const result = await getMyMenuItems();

        if (!result.success) {
          throw new Error("Failed to load menu items.");
        }

        setMenuItems(result.menuItems);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenuItems();
  }, []);

  // Refresh Menu Items After Update
  const handleMenuUpdated = async () => {
    try {
      const result = await getMyMenuItems();
      setMenuItems(result.menuItems);
    } catch {
      toast.error("Failed to refresh menu items.");
    }
  };

  // Delete Menu Item
  const handleDeleteMenu = async () => {
    if (!deletingItem) return;

    setIsDeleting(true);

    try {
      await deleteMenuItem(deletingItem._id);

      setMenuItems((previousItems) =>
        previousItems.filter((item) => item._id !== deletingItem._id),
      );

      toast.success("Menu item deleted successfully.");
      setDeletingItem(null);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete menu item.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  // Update Menu Item Availability
  const handleAvailabilityChange = async (item: MenuItem) => {
    if (item.status !== "approved") return;

    const newAvailability =
      item.availability === "active" ? "inactive" : "active";

    try {
      setUpdatingAvailabilityId(item._id);

      await updateMenuAvailability(item._id, newAvailability);

      setMenuItems((previousItems) =>
        previousItems.map((menuItem) =>
          menuItem._id === item._id
            ? {
                ...menuItem,
                availability: newAvailability,
              }
            : menuItem,
        ),
      );

      toast.success(`Menu item is now ${newAvailability}.`);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update availability.",
      );
    } finally {
      setUpdatingAvailabilityId(null);
    }
  };

  // Search and Status Filter
  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.itemName
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus = status === "all" || item.status === status;

    return matchesSearch && matchesStatus;
  });

  // Approval Status Styles
  const statusStyle = (value: string) => {
    if (value === "approved") {
      return "bg-green-100 text-green-700";
    }

    if (value === "rejected") {
      return "bg-red-100 text-red-700";
    }

    return "bg-amber-100 text-amber-700";
  };

  return (
    <DashboardLayout
      role="vendor"
      title="My Menu Items"
      description="Manage all your restaurant menu items."
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Your Pizza Menu
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Total {menuItems.length} menu items
            </p>
          </div>

          <Link
            href="/vendor/add-menu"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white hover:opacity-90"
          >
            <Plus size={18} />
            Add New Pizza
          </Link>
        </div>

        {/* Search and Filter */}
        <div className="grid gap-3 sm:grid-cols-[1fr_200px]">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search pizza..."
              className="w-full rounded-lg border border-border bg-card py-3 pl-10 pr-4 text-sm outline-none focus:border-primary"
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-lg border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="rounded-xl bg-red-50 p-5 text-center text-sm text-red-600">
            {error}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-12 text-center">
            <h3 className="font-semibold text-foreground">
              No menu items found
            </h3>

            <p className="mt-1 text-sm text-muted-foreground">
              {menuItems.length === 0
                ? "Start by adding your first pizza."
                : "Try changing your search or filter."}
            </p>
          </div>
        ) : (
          /* Menu Table */
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="border-b border-border bg-muted/60">
                  <tr className="text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="px-5 py-4">Pizza</th>
                    <th className="px-5 py-4">Category</th>
                    <th className="px-5 py-4">Price</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Availability</th>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border">
                  {filteredItems.map((item) => (
                    <tr key={item._id} className="transition hover:bg-muted/30">
                      {/* Pizza */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.images?.[0] || "/placeholder.png"}
                            alt={item.itemName}
                            className="h-12 w-12 rounded-lg object-cover"
                          />

                          <div>
                            <p className="font-medium text-foreground">
                              {item.itemName}
                            </p>

                            <p className="mt-1 text-xs text-muted-foreground">
                              {item.location}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-5 py-4 text-sm text-foreground">
                        {item.category}
                      </td>

                      {/* Price */}
                      <td className="px-5 py-4 text-sm font-semibold text-foreground">
                        ৳{item.price}
                      </td>

                      {/* Approval Status */}
                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyle(item.status)}`}
                        >
                          {item.status}
                        </span>
                      </td>

                      {/* Availability Toggle */}
                      <td className="px-5 py-4">
                        {item.status === "approved" ? (
                          <button
                            type="button"
                            onClick={() => handleAvailabilityChange(item)}
                            disabled={updatingAvailabilityId === item._id}
                            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                              item.availability === "active"
                                ? "bg-green-100 text-green-700 hover:bg-green-200"
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                          >
                            {updatingAvailabilityId === item._id
                              ? "Updating..."
                              : item.availability === "active"
                                ? "Active"
                                : "Inactive"}
                          </button>
                        ) : (
                          <span className="text-xs text-muted-foreground">
                            Not Available
                          </span>
                        )}
                      </td>

                      {/* Date */}
                      <td className="px-5 py-4 text-sm text-muted-foreground">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            title="View"
                            onClick={() => router.push(`/menu/${item._id}`)}
                            className="rounded-lg border border-border p-2 text-muted-foreground hover:text-primary"
                          >
                            <Eye size={16} />
                          </button>

                          <button
                            type="button"
                            title="Edit"
                            onClick={() => setEditingItem(item)}
                            className="rounded-lg border border-border p-2 text-muted-foreground hover:text-primary"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            title="Delete"
                            onClick={() => setDeletingItem(item)}
                            className="rounded-lg border border-border p-2 text-muted-foreground hover:border-destructive hover:text-destructive"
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
          </div>
        )}
      </div>

      {/* Edit Menu Modal */}
      {editingItem && (
        <EditMenuModal
          item={editingItem}
          onClose={() => setEditingItem(null)}
          onUpdated={handleMenuUpdated}
        />
      )}

      {/* Delete Menu Modal */}
      {deletingItem && (
        <DeleteMenuModal
          itemName={deletingItem.itemName}
          onClose={() => setDeletingItem(null)}
          onConfirm={handleDeleteMenu}
          isDeleting={isDeleting}
        />
      )}
    </DashboardLayout>
  );
}
