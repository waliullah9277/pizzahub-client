"use client";

import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useFavorites } from "@/components/shared/favorites-provider";

interface FavoriteButtonProps {
  itemId: string;
  className?: string;
}

export default function FavoriteButton({
  itemId,
  className = "",
}: FavoriteButtonProps) {
  const router = useRouter();
  const { canFavorite, isLoggedIn, isFavorite, toggleFavorite } =
    useFavorites();

  // Vendor ও Admin এ heart দেখানো হবে না
  if (!canFavorite) return null;

  const active = isFavorite(itemId);

  const handleClick = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();

    if (!isLoggedIn) {
      toast.error("Please sign in to save favorites.");
      router.push("/login");
      return;
    }

    toggleFavorite(itemId);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={active}
      className={`flex size-9 items-center justify-center rounded-full bg-white/95 shadow-lg backdrop-blur-sm transition hover:scale-110 ${className}`}
    >
      <Heart
        size={18}
        className={active ? "fill-[#D70F64] text-[#D70F64]" : "text-[#786B72]"}
      />
    </button>
  );
}
