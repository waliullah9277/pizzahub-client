"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  MapPin,
  ArrowUpDown,
  X,
  Pizza,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";

import { getAllMenuItems } from "@/services/menu.service";
import type { MenuItem, PublicMenuParams } from "@/types/menu.types";
import MenuCard from "@/components/menu/menu-card";

const categories = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty/Gourmet",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

const MenuContent = () => {
  // Homepage category card theke ashle /menu?category=... URL e thake
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");

  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [locations, setLocations] = useState<string[]>([]);

  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    initialCategory && categories.includes(initialCategory)
      ? initialCategory
      : "All",
  );
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [sortOrder, setSortOrder] =
    useState<NonNullable<PublicMenuParams["sort"]>>("newest");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  // Type korar 400ms pore search hobe
  useEffect(() => {
    const timer = setTimeout(() => setSearchTerm(searchInput), 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Server theke data ana (search, filter, sort server e hoy)
  useEffect(() => {
    let ignore = false;

    const fetchMenuItems = async () => {
      setLoading(true);
      setError("");

      try {
        const result = await getAllMenuItems({
          search: searchTerm,
          category: selectedCategory,
          location: selectedLocation,
          sort: sortOrder,
        });

        if (ignore) return;

        setMenuItems(result.menuItems);
        setLocations(result.locations);
      } catch (err) {
        if (!ignore) {
          setError(
            err instanceof Error ? err.message : "Something went wrong.",
          );
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchMenuItems();

    // Purono request er response notun response ke overwrite korbe na
    return () => {
      ignore = true;
    };
  }, [searchTerm, selectedCategory, selectedLocation, sortOrder, retryKey]);

  // Clear Filters
  const clearFilters = () => {
    setSearchInput("");
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedLocation("All");
    setSortOrder("newest");
  };

  const hasActiveFilters =
    searchInput !== "" ||
    selectedCategory !== "All" ||
    selectedLocation !== "All" ||
    sortOrder !== "newest";

  const locationOptions = ["All", ...locations];

  return (
    <main className="min-h-screen overflow-hidden bg-[#FFF7F5]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#211920] px-4 py-16 sm:py-20">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#D70F64]/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#FFB547]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-[#FFB547]">
            <Pizza size={16} />
            Freshly Made, Just for You
          </div>

          <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Explore Our
            <span className="text-[#FFB547]"> Pizza Menu</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
            Discover delicious pizzas from your favorite local restaurants. Find
            your perfect slice and satisfy your cravings with PizzaHub.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-white/70">
            <span className="rounded-full bg-white/10 px-4 py-2">
              Fresh Ingredients
            </span>
            <span className="rounded-full bg-white/10 px-4 py-2">
              Amazing Flavors
            </span>
          </div>
        </div>
      </section>

      {/* Main Menu Container */}
      <section className="px-4 py-12 sm:py-16">
        <div className="mx-auto w-full max-w-6xl">
          {/* Heading */}
          <div className="mb-8">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#D70F64]">
              OUR COLLECTION
            </p>

            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-heading text-3xl font-bold text-[#292126] sm:text-4xl">
                  Find Your Favorite Pizza
                </h2>
                <p className="mt-2 text-sm text-[#786B72]">
                  Explore delicious pizzas from all available restaurants.
                </p>
              </div>

              {!loading && !error && (
                <p className="text-sm font-medium text-[#786B72]">
                  {menuItems.length} items found
                </p>
              )}
            </div>
          </div>

          {/* Search and Filter */}
          <div className="rounded-2xl border border-[#F0DDE4] bg-white p-4 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <SlidersHorizontal size={19} className="text-[#D70F64]" />
              <h3 className="font-semibold text-[#292126]">Search & Filter</h3>
            </div>

            {/* Search, Location and Sort - One Row */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
              {/* Search */}
              <div className="lg:col-span-6">
                <label className="mb-2 block text-sm font-medium text-[#292126]">
                  Search Pizza
                </label>

                <div className="flex items-center rounded-xl border border-[#F0DDE4] bg-[#FFF7F5] px-4 transition focus-within:border-[#D70F64]">
                  <Search size={19} className="shrink-0 text-[#786B72]" />

                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search pizza or restaurant..."
                    className="w-full bg-transparent px-3 py-3 text-sm text-[#292126] outline-none placeholder:text-[#A99AA1]"
                  />

                  {searchInput && (
                    <button
                      type="button"
                      onClick={() => setSearchInput("")}
                      className="text-[#786B72] hover:text-[#D70F64]"
                      aria-label="Clear search"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
              </div>

              {/* Location */}
              <div className="lg:col-span-3">
                <label className="mb-2 block text-sm font-medium text-[#292126]">
                  Location
                </label>

                <div className="flex items-center rounded-xl border border-[#F0DDE4] bg-[#FFF7F5] px-3">
                  <MapPin size={17} className="shrink-0 text-[#786B72]" />

                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full bg-transparent px-2 py-3 text-sm text-[#292126] outline-none"
                  >
                    {locationOptions.map((location) => (
                      <option key={location} value={location}>
                        {location === "All" ? "All Locations" : location}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Sort */}
              <div className="lg:col-span-3">
                <label
                  htmlFor="price-sort"
                  className="mb-2 block text-sm font-medium text-[#292126]"
                >
                  Sort By
                </label>

                <div className="flex items-center rounded-xl border border-[#F0DDE4] bg-[#FFF7F5] px-3">
                  <ArrowUpDown size={17} className="shrink-0 text-[#786B72]" />

                  <select
                    id="price-sort"
                    value={sortOrder}
                    onChange={(e) =>
                      setSortOrder(
                        e.target.value as NonNullable<PublicMenuParams["sort"]>,
                      )
                    }
                    className="w-full bg-transparent px-2 py-3 text-sm text-[#292126] outline-none"
                  >
                    <option value="newest">Recently Added</option>
                    <option value="oldest">First Posted</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <div className="mt-5 flex justify-end border-t border-[#F0DDE4] pt-4">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#D70F64] transition hover:text-[#B90B54]"
                >
                  <RotateCcw size={15} />
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

          {/* Category Navigation */}
          <div className="mt-8">
            <div className="mb-4">
              <h3 className="font-heading text-xl font-bold text-[#292126]">
                Browse Categories
              </h3>
              <p className="mt-1 text-sm text-[#786B72]">
                Select a category to explore your favorite pizzas.
              </p>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-3">
              {["All", ...categories].map((category) => {
                const isActive = selectedCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "border-[#D70F64] bg-[#D70F64] text-white shadow-md shadow-[#D70F64]/20"
                        : "border-[#F0DDE4] bg-white text-[#786B72] hover:border-[#D70F64] hover:text-[#D70F64]"
                    }`}
                  >
                    {category === "All" ? "All Pizzas" : category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="py-20 text-center">
              <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#FCE8EF] border-t-[#D70F64]" />
              <p className="text-sm text-[#786B72]">
                Loading delicious pizzas...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="mt-8 rounded-2xl border border-red-100 bg-red-50 px-5 py-12 text-center">
              <h3 className="text-lg font-bold text-red-600">
                Unable to Load Menu
              </h3>
              <p className="mt-2 text-sm text-red-500">{error}</p>
              <button
                type="button"
                onClick={() => setRetryKey((key) => key + 1)}
                className="mt-5 rounded-lg bg-[#D70F64] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B90B54]"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && menuItems.length === 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-[#F0DDE4] bg-white px-5 py-16 text-center">
              <Pizza size={42} className="mx-auto text-[#D70F64]" />

              <h3 className="mt-4 font-heading text-2xl font-bold text-[#292126]">
                No Pizzas Found
              </h3>

              <p className="mt-2 text-sm text-[#786B72]">
                No pizzas match your current search or filters. Try another
                category or clear your filters.
              </p>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#D70F64] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B90B54]"
                >
                  <RotateCcw size={15} />
                  Clear Filters
                </button>
              )}
            </div>
          )}

          {/* Pizza Grid */}
          {!loading && !error && menuItems.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {menuItems.map((item) => (
                <MenuCard key={item._id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

// useSearchParams production build e Suspense chara error dey
const MenuPage = () => (
  <Suspense fallback={null}>
    <MenuContent />
  </Suspense>
);

export default MenuPage;
