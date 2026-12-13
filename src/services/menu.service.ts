import { API_URL, getAuthHeaders } from "@/lib/api";
import type {
  MenuItem,
  MenuItemsResponse,
  PublicMenuParams,
  PublicMenuResponse,
} from "@/types/menu.types";

// Get vendor's own menu items
export const getMyMenuItems = async (): Promise<MenuItemsResponse> => {
  const response = await fetch(`${API_URL}/menu/my-items`, {
    method: "GET",
    headers: await getAuthHeaders(),
  });

  const data: MenuItemsResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error("Failed to fetch your menu items.");
  }

  return data;
};

// Upload menu image to ImgBB
export const uploadMenuImage = async (image: File): Promise<string> => {
  const formData = new FormData();
  formData.append("image", image);

  // FormData e Content-Type dio na, browser nijei dey
  const response = await fetch(`${API_URL}/menu/upload-image`, {
    method: "POST",
    headers: await getAuthHeaders(),
    body: formData,
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Image upload failed.");
  }

  return data.imageUrl;
};

// Create menu item
interface CreateMenuResponse {
  success: boolean;
  message: string;
  insertedId?: string;
  code?: string;
  upgradeRequired?: boolean;
}


export const createMenuItem = async (menuData: {
  itemName: string;
  category: string;
  description: string;
  price: number;
  location: string;
  images: string[];
}): Promise<CreateMenuResponse> => {
  const response = await fetch(`${API_URL}/menu`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(await getAuthHeaders()),
    },
    body: JSON.stringify(menuData),
  });

  const data: CreateMenuResponse = await response.json();

  if (!response.ok || !data.success) {
    const error = new Error(data.message || "Failed to add pizza.") as Error & {
      code?: string;
      upgradeRequired?: boolean;
    };

    error.code = data.code;
    error.upgradeRequired = data.upgradeRequired;

    throw error;
  }

  return data;
};


// Get all approved and active menu items (public, token lagbe na)
export const getAllMenuItems = async (
  params: PublicMenuParams = {},
): Promise<PublicMenuResponse> => {
  const query = new URLSearchParams();

  if (params.search?.trim()) query.set("search", params.search.trim());
  if (params.category && params.category !== "All")
    query.set("category", params.category);
  if (params.location && params.location !== "All")
    query.set("location", params.location);
  if (params.sort) query.set("sort", params.sort);
  if (params.limit) query.set("limit", String(params.limit));
  if (params.featured) query.set("featured", "true");

  const response = await fetch(`${API_URL}/menu?${query.toString()}`, {
    method: "GET",
    cache: "no-store",
  });

  const data: PublicMenuResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error("Failed to fetch menu items.");
  }

  return data;
};

// Get all menu items for admin
export const getAdminMenuItems = async (): Promise<MenuItemsResponse> => {
  const response = await fetch(`${API_URL}/admin/menu`, {
    method: "GET",
    headers: await getAuthHeaders(),
    cache: "no-store",
  });

  const data: MenuItemsResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error("Failed to fetch all menu items.");
  }

  return data;
};

// Update menu item approval status
interface UpdateMenuStatusResponse {
  success: boolean;
  message: string;
}

export const updateMenuItemStatus = async (
  id: string,
  status: "approved" | "rejected",
): Promise<UpdateMenuStatusResponse> => {
  const response = await fetch(`${API_URL}/admin/menu/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...(await getAuthHeaders()),
    },
    body: JSON.stringify({ status }),
  });

  const data: UpdateMenuStatusResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update menu status.");
  }

  return data;
};

export interface CustomerReview {
  customerId: string;
  customerName: string;
  rating: number;
  review: string;
  updatedAt: string;
}

export interface RatingSummary {
  averageRating: number;
  totalRatings: number;
  userRating: CustomerReview | null;
  starDistribution: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}

export interface MenuItemDetailsResponse {
  success: boolean;
  menuItem: MenuItem;
  ratingSummary: RatingSummary;
  reviews: CustomerReview[];
}

export const getMenuItemDetails = async (
  id: string,
): Promise<MenuItemDetailsResponse> => {
  const response = await fetch(`${API_URL}/menu/${id}`, {
    method: "GET",
    headers: await getAuthHeaders(),
  });

  const data: MenuItemDetailsResponse & { message?: string } =
    await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch pizza details.");
  }

  return data;
};

export const submitMenuRating = async (
  id: string,
  rating: number,
  review: string,
): Promise<{ success: boolean; message: string }> => {
  const response = await fetch(`${API_URL}/menu/${id}/rating`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(await getAuthHeaders()),
    },
    body: JSON.stringify({ rating, review }),
  });

  const data: { success: boolean; message: string } = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to submit your review.");
  }

  return data;
};

interface UpdateMenuResponse {
  success: boolean;
  message: string;
}

export const updateMenuItem = async (
  id: string,
  menuData: {
    itemName: string;
    category: string;
    description: string;
    price: number;
    location: string;
    images: string[];
  },
): Promise<UpdateMenuResponse> => {
  const response = await fetch(`${API_URL}/menu/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...(await getAuthHeaders()),
    },
    body: JSON.stringify(menuData),
  });

  const data: UpdateMenuResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update menu item.");
  }

  return data;
};

export const deleteMenuItem = async (
  id: string,
): Promise<UpdateMenuResponse> => {
  const response = await fetch(`${API_URL}/menu/${id}`, {
    method: "DELETE",
    headers: await getAuthHeaders(),
  });

  const data: UpdateMenuResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to delete menu item.");
  }

  return data;
};

interface UpdateAvailabilityResponse {
  success: boolean;
  message: string;
}

export const updateMenuAvailability = async (
  id: string,
  availability: "active" | "inactive",
): Promise<UpdateAvailabilityResponse> => {
  const response = await fetch(`${API_URL}/menu/${id}/availability`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...(await getAuthHeaders()),
    },
    body: JSON.stringify({ availability }),
  });

  const data: UpdateAvailabilityResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update availability.");
  }

  return data;
};

export const deleteAdminMenuItem = async (
  id: string,
): Promise<{ success: boolean; message: string }> => {
  const response = await fetch(`${API_URL}/admin/menu/${id}`, {
    method: "DELETE",
    headers: await getAuthHeaders(),
  });

  const data: { success: boolean; message: string } = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to delete menu item.");
  }

  return data;
};