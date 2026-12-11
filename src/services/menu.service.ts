import { API_URL } from "@/lib/api";
import type { MenuItemsResponse } from "@/types/menu.types";

export const getMyMenuItems = async (): Promise<MenuItemsResponse> => {
  const response = await fetch(`${API_URL}/menu/my-items`, {
    method: "GET",
    credentials: "include",
  });

  const data: MenuItemsResponse = await response.json();

  if (!response.ok) {
    throw new Error("Failed to fetch your menu items.");
  }

  return data;
};

export const uploadMenuImage = async (image: File): Promise<string> => {
  const formData = new FormData();
  formData.append("image", image);

  const response = await fetch(`${API_URL}/menu/upload-image`, {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Image upload failed.");
  }

  return data.imageUrl;
};

interface CreateMenuResponse {
  success: boolean;
  message: string;
  insertedId?: string;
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
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(menuData),
  });

  const data: CreateMenuResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to add pizza.");
  }

  return data;
};

export const getAllMenuItems = async (): Promise<MenuItemsResponse> => {
  const response = await fetch(`${API_URL}/menu`, {
    method: "GET",
    cache: "no-store",
  });

  const data: MenuItemsResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error("Failed to fetch menu items.");
  }

  return data;
};

export const getAdminMenuItems = async (): Promise<MenuItemsResponse> => {
  const response = await fetch(`${API_URL}/admin/menu`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  const data: MenuItemsResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error("Failed to fetch all menu items.");
  }

  return data;
};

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
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });

  const data: UpdateMenuStatusResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update menu status.");
  }

  return data;
};