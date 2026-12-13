import { API_URL, getAuthHeaders } from "@/lib/api";
import type { MenuItem } from "@/types/menu.types";

const request = async <T>(
  path: string,
  method: "GET" | "POST" | "DELETE",
): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: await getAuthHeaders(),
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Request failed.");
  }

  return data as T;
};

export const getFavoriteIds = async (): Promise<string[]> => {
  const data = await request<{ ids: string[] }>("/favorites/ids", "GET");
  return data.ids;
};

export const getFavoriteItems = async (): Promise<MenuItem[]> => {
  const data = await request<{ menuItems: MenuItem[] }>("/favorites", "GET");
  return data.menuItems;
};

export const addFavorite = (itemId: string) =>
  request<{ message: string }>(`/favorites/${itemId}`, "POST");

export const removeFavorite = (itemId: string) =>
  request<{ message: string }>(`/favorites/${itemId}`, "DELETE");
