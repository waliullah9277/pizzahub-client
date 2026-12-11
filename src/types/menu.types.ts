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