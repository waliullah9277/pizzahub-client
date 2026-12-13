import { API_URL, getAuthHeaders } from "@/lib/api";

export interface PaymentReceipt {
  transaction: {
    transactionId: string;
    subscriptionId: string | null;
    plan: string;
    amount: number;
    currency: string;
    status: string;
    createdAt: string;
  } | null;
  vendor: {
    name: string;
    businessName?: string;
    email: string;
  };
  expiresAt: string | null;
}

// Next.js route থেকে Stripe Checkout URL আনে
export const startCheckout = async (): Promise<string> => {
  const response = await fetch("/api/checkout_sessions", { method: "POST" });
  const data = await response.json();

  if (!response.ok || !data.url) {
    throw new Error(data.message || "Failed to start checkout.");
  }

  return data.url;
};

// Express server এ payment verify করে
export const checkoutVerify = async (sessionId: string) => {
  const response = await fetch(`${API_URL}/payments/checkout-verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(await getAuthHeaders()),
    },
    body: JSON.stringify({ sessionId }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Payment verification failed.");
  }

  return data as {
    success: boolean;
    already?: boolean;
    message?: string;
  } & Partial<PaymentReceipt>;
};

export interface SubscriptionInfo {
  plan: string;
  expiresAt: string | null;
  cancelAtPeriodEnd: boolean;
}

export const getSubscription = async (): Promise<SubscriptionInfo> => {
  const response = await fetch(`${API_URL}/vendor/subscription`, {
    method: "GET",
    headers: await getAuthHeaders(),
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to load subscription.");
  }

  return data.subscription;
};

const changeAutoRenewal = async (action: "cancel" | "resume") => {
  const response = await fetch(`${API_URL}/vendor/subscription/${action}`, {
    method: "POST",
    headers: await getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update subscription.");
  }

  return data as {
    success: boolean;
    message: string;
    expiresAt: string | null;
    cancelAtPeriodEnd: boolean;
  };
};

export const cancelSubscription = () => changeAutoRenewal("cancel");

export const resumeSubscription = () => changeAutoRenewal("resume");