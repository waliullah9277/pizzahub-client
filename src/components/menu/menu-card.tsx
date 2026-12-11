import Image from "next/image";
import Link from "next/link";
import type { MenuItem } from "@/types/menu.types";
import { MapPin, ArrowUpRight } from "lucide-react";

interface MenuCardProps {
  item: MenuItem;
}

const MenuCard = ({ item }: MenuCardProps) => {
  return (
    <div className="group overflow-hidden rounded-2xl border border-[#F0DDE4] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Pizza Image */}
      <div className="relative h-52 overflow-hidden bg-[#FCE8EF]">
        <Image
          src={item.images[0]}
          alt={item.itemName}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* Pizza Information */}
      <div className="p-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#D70F64]">
          {item.category}
        </p>

        <h2 className="font-heading text-xl font-bold text-[#292126]">
          {item.itemName}
        </h2>

        <p className="mt-2 line-clamp-2 text-sm text-[#786B72]">
          {item.description}
        </p>

        <div className="mt-4 flex items-center gap-1 text-sm text-[#786B72]">
          <MapPin size={16} />
          <span>{item.location}</span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#F0DDE4] pt-4">
          <div>
            <p className="text-xs text-[#786B72]">Price</p>
            <p className="text-xl font-bold text-[#D70F64]">৳{item.price}</p>
          </div>

          <Link
            href={`/menu/${item._id}`}
            className="flex items-center gap-2 rounded-lg bg-[#D70F64] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B90B54]"
          >
            Details
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <p className="mt-3 text-xs text-[#786B72]">By {item.vendorName}</p>
      </div>
    </div>
  );
};

export default MenuCard;
