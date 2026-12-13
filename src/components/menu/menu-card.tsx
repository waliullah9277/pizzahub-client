import Image from "next/image";
import Link from "next/link";
import type { MenuItem } from "@/types/menu.types";
import {
  MapPin,
  ArrowUpRight,
  Star,
  ChefHat,
  MessageCircle,
} from "lucide-react";

import PremiumBadge from "@/components/shared/premium-badge";
import FavoriteButton from "@/components/shared/favorite-button";

interface MenuCardProps {
  item: MenuItem;
}

const MenuCard = ({ item }: MenuCardProps) => {
  const ratings = item.ratings || [];
  const totalRatings = ratings.length;

  const averageRating =
    totalRatings > 0
      ? ratings.reduce((total, review) => total + review.rating, 0) /
        totalRatings
      : 0;

  return (
    <article className="group overflow-hidden rounded-[22px] border border-[#EEDDE4] bg-white shadow-[0_4px_20px_rgba(41,33,38,0.04)] transition-all duration-300 hover:-translate-y-2 hover:border-[#D70F64]/30 hover:shadow-[0_18px_45px_rgba(41,33,38,0.12)]">
      {/* Image Section */}
      <div className="relative h-[230px] overflow-hidden bg-[#FCE8EF]">
        <Image
          src={item.images[0]}
          alt={item.itemName}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

        {/* Category Badge */}
        <div className="absolute left-4 top-4">
          <span className="rounded-full border border-white/50 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#D70F64] shadow-lg backdrop-blur-sm">
            {item.category}
          </span>
        </div>

        {/* Rating Badge */}
        <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-[#211920] px-3 py-2 shadow-lg">
          <Star size={14} className="fill-[#FFB547] text-[#FFB547]" />
          <span className="text-sm font-bold text-white">
            {totalRatings > 0 ? averageRating.toFixed(1) : "New"}
          </span>
        </div>

        {/* Location */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
          <div className="flex size-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
            <MapPin size={15} />
          </div>
          <span className="text-sm font-semibold drop-shadow-md">
            {item.location}
          </span>
        </div>

        <FavoriteButton
          itemId={item._id}
          className="absolute bottom-4 right-4"
        />
      </div>

      {/* Content Section */}
      <div className="p-5">
        {/* Pizza Name */}
        <h2 className="line-clamp-1 font-heading text-[21px] font-bold tracking-tight text-[#292126] transition-colors group-hover:text-[#D70F64]">
          {item.itemName}
        </h2>

        {/* Description */}
        <p className="mt-2 line-clamp-2 min-h-[42px] text-[13px] leading-[1.7] text-[#786B72]">
          {item.description}
        </p>

        {/* Review Summary */}
        <div className="mt-4 flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={13}
                className={
                  star <= Math.round(averageRating)
                    ? "fill-[#FFB547] text-[#FFB547]"
                    : "text-[#D9CDD2]"
                }
              />
            ))}
          </div>

          <span className="text-xs font-medium text-[#62545C]">
            {totalRatings > 0
              ? `${totalRatings} ${totalRatings === 1 ? "review" : "reviews"}`
              : "Be the first to review"}
          </span>
        </div>

        {/* Divider */}
        <div className="my-5 border-t border-dashed border-[#E8DDE2]" />

        {/* Vendor Information */}
        <div className="mb-5 flex items-center gap-2.5">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#FCE8EF] text-[#D70F64]">
            <ChefHat size={18} />
          </div>

          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#93858C]">
              Prepared by
            </p>
            <div className="flex items-center gap-2">
              <p className="truncate text-sm font-bold text-[#292126]">
                {item.vendorName}
              </p>
              {item.vendorIsPremium && <PremiumBadge className="shrink-0" />}
            </div>
          </div>
        </div>

        {/* Price and Button */}
        <div className="flex items-end justify-between gap-3 rounded-2xl bg-[#FFF7F9] p-3.5">
          <div>
            <p className="text-[11px] font-semibold text-[#786B72]">Price</p>
            <p className="mt-0.5 text-[25px] font-extrabold leading-none tracking-tight text-[#D70F64]">
              ৳{item.price}
            </p>
          </div>

          <Link
            href={`/menu/${item._id}`}
            className="flex items-center gap-2 rounded-xl bg-[#D70F64] px-4 py-3 text-xs font-bold text-white shadow-md shadow-[#D70F64]/15 transition-all duration-300 hover:bg-[#B90B54] hover:shadow-lg"
          >
            View Details
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default MenuCard;
