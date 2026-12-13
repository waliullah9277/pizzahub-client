import { API_URL, getAuthHeaders } from "@/lib/api";

export interface CreateOrderData {
  itemId: string;
  deliveryDate: string;
  deliveryAddress: string;
  message: string;
}

interface CreateOrderResponse {
  success: boolean;
  message: string;
  insertedId?: string;
}

export const createOrder = async (
  orderData: CreateOrderData,
): Promise<CreateOrderResponse> => {
  const response = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(await getAuthHeaders()),
    },
    body: JSON.stringify(orderData),
  });

  const data: CreateOrderResponse = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to place your order.");
  }

  return data;
};

export interface MyOrder {
  _id: string;
  itemId: string;
  vendorId: string;
  customerId: string;
  deliveryDate: string;
  deliveryAddress: string;
  message: string;
  status: "pending" | "accepted" | "rejected" | "cancelled";
  createdAt: string;
  updatedAt?: string;

  menuItem: {
    itemName: string;
    images: string[];
    price: number;
    category: string;
    location: string;
    vendorName: string;
  } | null;
}

interface MyOrdersResponse {
  success: boolean;
  orders: MyOrder[];
}

export const getMyOrders = async (): Promise<MyOrdersResponse> => {
  const response = await fetch(`${API_URL}/orders/my-orders`, {
    method: "GET",
    headers: await getAuthHeaders(),
    cache: "no-store",
  });

  const data: MyOrdersResponse = await response.json();

  if (!response.ok) {
    throw new Error("Failed to retrieve your orders.");
  }

  return data;
};

interface CancelOrderResponse {
  success: boolean;
  message: string;
}

export const cancelOrder = async (
  orderId: string,
): Promise<CancelOrderResponse> => {
  const response = await fetch(`${API_URL}/orders/${orderId}/cancel`, {
    method: "PATCH",
    headers: await getAuthHeaders(),
  });

  const data: CancelOrderResponse = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to cancel your order.");
  }

  return data;
};

export interface VendorOrder {
  _id: string;
  itemId: string;
  vendorId: string;
  customerId: string;
  deliveryDate: string;
  deliveryAddress: string;
  message: string;
  status: "pending" | "accepted" | "rejected" | "cancelled";
  createdAt: string;

  menuItem: {
    itemName: string;
    images: string[];
    price: number;
    category: string;
  } | null;

  customer: {
    name: string;
    email: string;
    image?: string;
  } | null;
}

interface VendorOrdersResponse {
  success: boolean;
  orders: VendorOrder[];
}

export const getVendorOrders = async (): Promise<VendorOrdersResponse> => {
  const response = await fetch(`${API_URL}/vendor/orders`, {
    method: "GET",
    headers: await getAuthHeaders(),
    cache: "no-store",
  });

  const data: VendorOrdersResponse = await response.json();

  if (!response.ok) {
    throw new Error("Failed to retrieve vendor orders.");
  }

  return data;
};

interface UpdateOrderStatusResponse {
  success: boolean;
  message: string;
}

export const updateVendorOrderStatus = async (
  orderId: string,
  status: "accepted" | "rejected",
): Promise<UpdateOrderStatusResponse> => {
  const response = await fetch(`${API_URL}/vendor/orders/${orderId}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...(await getAuthHeaders()),
    },
    body: JSON.stringify({ status }),
  });

  const data: UpdateOrderStatusResponse = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update order status.");
  }

  return data;
};

export interface VendorDashboardStats {
  totalMenuItems: number;
  activeMenuItems: number;
  totalOrders: number;
  pendingOrders: number;
  acceptedOrders: number;
  rejectedOrders: number;
  subscriptionPlan: string;
}

export interface VendorDashboardResponse {
  success: boolean;
  stats: VendorDashboardStats;
  recentOrders: VendorOrder[];
}

export const getVendorDashboardStats =
  async (): Promise<VendorDashboardResponse> => {
    const response = await fetch(`${API_URL}/vendor/dashboard/stats`, {
      method: "GET",
      headers: await getAuthHeaders(),
      cache: "no-store",
    });

    const data: VendorDashboardResponse & { message?: string } =
      await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to retrieve vendor dashboard statistics.",
      );
    }

    return data;
  };
