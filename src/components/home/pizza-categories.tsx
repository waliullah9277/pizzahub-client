"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/shared/fade-in";

const categories = [
  {
    id: 1,
    name: "Classic Pizzas",
    value: "Classic Pizzas",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: 2,
    name: "Vegetarian Pizzas",
    value: "Vegetarian Pizzas",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=85",
  },
  {
    id: 3,
    name: "Meat Lovers",
    value: "Meat Lovers",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: 4,
    name: "Specialty & Gourmet",
    value: "Specialty/Gourmet",
    image:
      "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: 5,
    name: "Sides & Appetizers",
    value: "Sides & Appetizers",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: 6,
    name: "Beverages & Desserts",
    value: "Beverages & Desserts",
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=600&q=85",
  },
];

const CategoryCard = ({
  category,
}: {
  category: (typeof categories)[number];
}) => (
  <Link
    href={`/menu?category=${encodeURIComponent(category.value)}`}
    className="group block min-w-0 overflow-hidden rounded-xl border border-border/70 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-md"
  >
    <div className="aspect-[4/3] overflow-hidden bg-secondary">
      <div
        className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
        style={{ backgroundImage: `url("${category.image}")` }}
      />
    </div>

    <div className="flex min-h-12 items-center justify-center px-1.5 py-2 text-center">
      <h3 className="text-[11px] font-extrabold text-foreground transition-colors group-hover:text-primary sm:text-sm">
        {category.name}
      </h3>
    </div>
  </Link>
);

const PizzaCategories = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [categories.slice(0, 3), categories.slice(3, 6)];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="bg-background pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-7">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">
              Explore Our Menu
            </p>

            <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-heading text-3xl text-foreground sm:text-4xl">
                  Browse by <span className="text-primary">Category</span>
                </h2>
                <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                  Find exactly what you're craving.
                </p>
              </div>

              <Link
                href="/menu"
                className="group inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/75"
              >
                View All
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </FadeIn>

        {/* Desktop: Six categories in one row */}
        <FadeIn className="hidden sm:block">
          <div className="grid grid-cols-6 gap-4">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </FadeIn>

        {/* Mobile: Automatic Carousel */}
        <div className="overflow-hidden sm:hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {slides.map((slide, index) => (
              <div
                key={index}
                className="grid w-full shrink-0 grid-cols-3 gap-3"
              >
                {slide.map((category) => (
                  <CategoryCard key={category.id} category={category} />
                ))}
              </div>
            ))}
          </div>

          {/* Slide Indicators */}
          <div className="mt-4 flex justify-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeSlide === index ? "w-6 bg-primary" : "w-2 bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PizzaCategories;
