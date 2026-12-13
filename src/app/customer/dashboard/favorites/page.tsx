"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { toast } from "sonner";

import DashboardLayout from "@/components/dashboard/dashboard-layout";
import MenuCard from "@/components/menu/menu-card";
import { useFavorites } from "@/components/shared/favorites-provider";
import { getFavoriteItems } from "@/services/favorite.service";
import type { MenuItem } from "@/types/menu.types";

export default function FavoritesPage() {
  const { ready, isFavorite } = useFavorites();

  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        setItems(await getFavoriteItems());
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to load favorites.",
        );
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();
  }, []);

  // Heart বন্ধ করলে card সাথে সাথে সরে যাবে
  const visibleItems = ready
    ? items.filter((item) => isFavorite(item._id))
    : items;

  return (
    <DashboardLayout
      role="customer"
      title="My Favorites"
      description="Pizzas you saved for later."
    >
      {loading ? (
        <div className="rounded-2xl border border-[#F0DDE4] bg-white py-16 text-center text-sm text-[#786B72]">
          Loading your favorites...
        </div>
      ) : visibleItems.length === 0 ? (
        <div className="rounded-2xl border border-[#F0DDE4] bg-white px-6 py-16 text-center">
          <Heart size={45} className="mx-auto text-[#D70F64]" />

          <h3 className="mt-4 text-lg font-bold text-[#292126]">
            No favorites yet
          </h3>

          <p className="mt-2 text-sm text-[#786B72]">
            Tap the heart on any pizza to save it here.
          </p>

          <Link
            href="/menu"
            className="mt-5 inline-flex rounded-xl bg-[#D70F64] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B90B54]"
          >
            Explore Pizza Menu
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visibleItems.map((item) => (
            <MenuCard key={item._id} item={item} />
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
