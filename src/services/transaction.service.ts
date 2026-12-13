import { API_URL, getAuthHeaders } from "@/lib/api";

export interface Transaction {
  _id: string;
  vendorId: string;
  plan: string;
  // Amount main unit e save hobe (jemon 9.99), cent e na
  amount: number;
  currency: string;
  stripeSessionId?: string;
  stripeSubscriptionId?: string;
  status: "paid" | "pending" | "failed" | "cancelled" | string;
  createdAt: string;

  vendor: {
    name: string;
    email: string;
    image?: string;
    businessName?: string;
  } | null;
}

interface TransactionsResponse {
  success: boolean;
  total: number;
  transactions: Transaction[];
}

export const getAdminTransactions = async (): Promise<TransactionsResponse> => {
  const response = await fetch(`${API_URL}/admin/transactions`, {
    method: "GET",
    headers: await getAuthHeaders(),
    cache: "no-store",
  });

  const data: TransactionsResponse & { message?: string } =
    await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch transactions.");
  }

  return data;
};
