"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Eye, Loader2, Search, ShieldCheck, ShieldOff } from "lucide-react";
import { toast } from "sonner";

import DashboardLayout from "@/components/dashboard/dashboard-layout";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  getAdminUsers,
  updateUserBlockStatus,
  type AdminUser,
} from "@/services/user.service";

const formatDate = (date?: string) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const UserAvatar = ({ user }: { user: AdminUser }) => {
  if (user.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={user.image}
        alt={user.name}
        className="h-10 w-10 shrink-0 rounded-full object-cover"
      />
    );
  }

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF0F4] font-semibold text-[#D70F64]">
      {user.name.charAt(0).toUpperCase()}
    </div>
  );
};

const AdminUsersPage = () => {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);

      const result = await getAdminUsers();
      setUsers(result.users);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to fetch users.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const filteredUsers = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search);

      const matchesRole = selectedRole === "all" || user.role === selectedRole;

      return matchesSearch && matchesRole;
    });
  }, [users, searchTerm, selectedRole]);

  const totalVendors = users.filter((user) => user.role === "vendor").length;
  const totalCustomers = users.filter(
    (user) => user.role === "customer",
  ).length;
  const totalBlocked = users.filter((user) => user.isBlocked).length;

  const handleBlockToggle = async (user: AdminUser) => {
    const nextStatus = !user.isBlocked;

    try {
      setUpdatingId(user._id);

      const result = await updateUserBlockStatus(user._id, nextStatus);

      setUsers((previous) =>
        previous.map((item) =>
          item._id === user._id ? { ...item, isBlocked: nextStatus } : item,
        ),
      );

      setSelectedUser((previous) =>
        previous && previous._id === user._id
          ? { ...previous, isBlocked: nextStatus }
          : previous,
      );

      toast.success(result.message);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update user.",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const stats = [
    { label: "Total Users", value: users.length },
    { label: "Vendors", value: totalVendors },
    { label: "Customers", value: totalCustomers },
    { label: "Blocked", value: totalBlocked },
  ];

  return (
    <DashboardLayout
      role="admin"
      title="Manage Users"
      description="View, search and block or unblock vendors and customers."
    >
      <div className="space-y-6">
        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[#F0DDE4] bg-white p-5"
            >
              <p className="text-sm text-[#786B72]">{stat.label}</p>
              <p className="mt-2 text-3xl font-bold text-[#2D1B24]">
                {stat.value}
              </p>
            </div>
          ))}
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
              placeholder="Search by name or email"
              className="h-11 w-full rounded-lg border border-[#F0DDE4] pl-10 pr-3 text-sm outline-none focus:border-[#D70F64]"
            />
          </div>

          <select
            value={selectedRole}
            onChange={(event) => setSelectedRole(event.target.value)}
            className="h-11 rounded-lg border border-[#F0DDE4] bg-white px-3 text-sm outline-none focus:border-[#D70F64]"
          >
            <option value="all">All Roles</option>
            <option value="vendor">Vendors</option>
            <option value="customer">Customers</option>
          </select>
        </div>

        {/* Users Table */}
        <div className="overflow-hidden rounded-xl border border-[#F0DDE4] bg-white">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-[#D70F64]" />
            </div>
          ) : filteredUsers.length === 0 ? (
            <p className="py-20 text-center text-[#786B72]">No users found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-[#FFF7F5] text-[#786B72]">
                  <tr>
                    <th className="px-6 py-4 font-medium">User</th>
                    <th className="px-6 py-4 font-medium">Role</th>
                    <th className="px-6 py-4 font-medium">Joined</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 text-right font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0DDE4]">
                  {filteredUsers.map((user) => (
                    <tr key={user._id}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <UserAvatar user={user} />

                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#2D1B24]">
                              {user.name}
                            </p>
                            <p className="truncate text-[#786B72]">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 capitalize text-[#786B72]">
                        {user.role}
                      </td>

                      <td className="px-6 py-4 text-[#786B72]">
                        {formatDate(user.createdAt)}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            user.isBlocked
                              ? "bg-red-50 text-red-600"
                              : "bg-green-50 text-green-700"
                          }`}
                        >
                          {user.isBlocked ? "Blocked" : "Active"}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setSelectedUser(user)}
                            className="flex h-9 items-center gap-1.5 rounded-lg border border-[#F0DDE4] px-3 text-[#2D1B24] transition hover:bg-[#FFF7F5]"
                          >
                            <Eye size={16} />
                            Details
                          </button>

                          <button
                            onClick={() => handleBlockToggle(user)}
                            disabled={updatingId === user._id}
                            className={`flex h-9 items-center gap-1.5 rounded-lg px-3 text-white transition disabled:opacity-60 ${
                              user.isBlocked
                                ? "bg-green-600 hover:bg-green-700"
                                : "bg-red-600 hover:bg-red-700"
                            }`}
                          >
                            {updatingId === user._id ? (
                              <Loader2 size={16} className="animate-spin" />
                            ) : user.isBlocked ? (
                              <ShieldCheck size={16} />
                            ) : (
                              <ShieldOff size={16} />
                            )}
                            {user.isBlocked ? "Unblock" : "Block"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* User Details */}
      <Dialog
        open={!!selectedUser}
        onOpenChange={(open) => {
          if (!open) setSelectedUser(null);
        }}
      >
        <DialogContent>
          {selectedUser && (
            <>
              <DialogHeader>
                <DialogTitle>User Details</DialogTitle>
                <DialogDescription>
                  Account information of {selectedUser.name}.
                </DialogDescription>
              </DialogHeader>

              <div className="flex items-center gap-4">
                <UserAvatar user={selectedUser} />

                <div>
                  <p className="font-semibold text-[#2D1B24]">
                    {selectedUser.name}
                  </p>
                  <p className="text-sm text-[#786B72]">{selectedUser.email}</p>
                </div>
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#786B72]">Role</dt>
                  <dd className="font-medium capitalize">
                    {selectedUser.role}
                  </dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt className="text-[#786B72]">Status</dt>
                  <dd className="font-medium">
                    {selectedUser.isBlocked ? "Blocked" : "Active"}
                  </dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt className="text-[#786B72]">Joined</dt>
                  <dd className="font-medium">
                    {formatDate(selectedUser.createdAt)}
                  </dd>
                </div>

                {selectedUser.role === "vendor" && (
                  <>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#786B72]">Business Name</dt>
                      <dd className="font-medium">
                        {selectedUser.businessName || "N/A"}
                      </dd>
                    </div>

                    <div className="flex justify-between gap-4">
                      <dt className="text-[#786B72]">Subscription</dt>
                      <dd className="font-medium capitalize">
                        {selectedUser.subscriptionPlan || "free"}
                      </dd>
                    </div>

                    <div className="flex justify-between gap-4">
                      <dt className="text-[#786B72]">Plan Expires</dt>
                      <dd className="font-medium">
                        {formatDate(selectedUser.subscriptionExpiresAt)}
                      </dd>
                    </div>
                  </>
                )}
              </dl>
            </>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default AdminUsersPage;
