"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { getAllMenuItems } from "@/services/menu.service";
import type { MenuItem } from "@/types/menu.types";
import MenuCard from "@/components/menu/menu-card";
import FadeIn from "@/components/shared/fade-in";

const FeaturedPizzas = () => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    const fetchFeatured = async () => {
      setLoading(true);
      setError("");

      try {
        const result = await getAllMenuItems({ featured: true, limit: 6 });
        if (!ignore) setItems(result.menuItems);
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

    fetchFeatured();

    return () => {
      ignore = true;
    };
  }, [retryKey]);

  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <FadeIn>
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-primary">
                Our Selection
              </span>

              <h2 className="mt-3 font-heading text-4xl leading-tight text-foreground sm:text-5xl">
                Featured <span className="text-primary">Pizzas</span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                Explore some of the delicious favorites from our restaurant
                partners. Your next craving starts here.
              </p>
            </div>

            <Link
              href="/menu"
              className="group inline-flex w-fit items-center gap-2 text-sm font-extrabold text-primary transition-colors hover:text-primary/75"
            >
              View All Pizzas
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </FadeIn>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-[470px] animate-pulse rounded-[22px] bg-secondary"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-red-50 px-5 py-12 text-center">
            <p className="text-sm font-semibold text-red-600">{error}</p>
            <button
              type="button"
              onClick={() => setRetryKey((key) => key + 1)}
              className="mt-4 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && items.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border bg-card px-5 py-14 text-center">
            <p className="font-heading text-2xl text-foreground">
              No pizzas available yet
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Fresh pizzas from our restaurant partners will appear here soon.
            </p>
          </div>
        )}

        {/* Pizza Cards */}
        {!loading && !error && items.length > 0 && (
          <FadeIn>
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <MenuCard key={item._id} item={item} />
              ))}
            </div>
          </FadeIn>
        )}

        {/* Bottom CTA */}
        <FadeIn>
          <div className="mt-12 text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-7 py-3.5 text-sm font-extrabold text-foreground transition-all hover:border-primary hover:bg-primary hover:text-white"
            >
              Explore Full Menu
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default FeaturedPizzas;
