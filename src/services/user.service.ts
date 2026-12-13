import { API_URL, getAuthHeaders } from "@/lib/api";

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: "customer" | "vendor";
  isBlocked?: boolean;
  businessName?: string;
  subscriptionPlan?: string;
  subscriptionExpiresAt?: string;
  createdAt: string;
}

interface AdminUsersResponse {
  success: boolean;
  total: number;
  users: AdminUser[];
}

export const getAdminUsers = async (): Promise<AdminUsersResponse> => {
  const response = await fetch(`${API_URL}/admin/users`, {
    method: "GET",
    headers: await getAuthHeaders(),
    cache: "no-store",
  });

  const data: AdminUsersResponse & { message?: string } = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch users.");
  }

  return data;
};

export const updateUserBlockStatus = async (
  id: string,
  isBlocked: boolean,
): Promise<{ success: boolean; message: string }> => {
  const response = await fetch(`${API_URL}/admin/users/${id}/block`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...(await getAuthHeaders()),
    },
    body: JSON.stringify({ isBlocked }),
  });

  const data: { success: boolean; message: string } = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update user status.");
  }

  return data;
};
