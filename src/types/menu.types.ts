export interface MenuItem {
  _id: string;
  vendorId: string;
  vendorName: string;
  itemName: string;
  category: string;
  description: string;
  price: number;
  location: string;
  images: string[];
  status: "pending" | "approved" | "rejected";
  availability: "active" | "inactive";
  vendorIsPremium?: boolean;
  createdAt: string;
  updatedAt?: string;
  ratings?: {
    customerId: string;
    customerName: string;
    rating: number;
    review: string;
    updatedAt: string;
  }[];
}

export interface MenuItemsResponse {
  success: boolean;
  total: number;
  menuItems: MenuItem[];
}

export interface PublicMenuParams {
  search?: string;
  category?: string;
  location?: string;
  sort?: "newest" | "oldest" | "price_asc" | "price_desc";
  limit?: number;
  featured?: boolean;
}

export interface PublicMenuResponse extends MenuItemsResponse {
  locations: string[];
}