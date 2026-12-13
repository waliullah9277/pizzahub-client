import { API_URL, getAuthHeaders } from "@/lib/api";

export interface AdminStats {
  totalUsers: number;
  totalVendors: number;
  totalCustomers: number;
  totalMenuItems: number;
  pendingMenuItems: number;
  totalTransactions: number;
}

export interface AdminRecentUser {
  _id: string;
  name: string;
  email: string;
  role: "customer" | "vendor";
  isBlocked?: boolean;
  createdAt: string;
}

export interface AdminPendingItem {
  _id: string;
  itemName: string;
  vendorName: string;
  category: string;
  price: number;
  createdAt: string;
}

export interface AdminStatsResponse {
  success: boolean;
  stats: AdminStats;
  recentUsers: AdminRecentUser[];
  pendingItems: AdminPendingItem[];
}

export const getAdminStats = async (): Promise<AdminStatsResponse> => {
  const response = await fetch(`${API_URL}/admin/stats`, {
    method: "GET",
    headers: await getAuthHeaders(),
    cache: "no-store",
  });

  const data: AdminStatsResponse & { message?: string } = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to load dashboard statistics.");
  }

  return data;
};
