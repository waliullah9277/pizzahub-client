import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

const featuredPizzas = [
  {
    id: 1,
    name: "Margherita Classic",
    category: "Classic Pizza",
    price: 450,
    restaurant: "Pizza Palace",
    location: "Dhanmondi, Dhaka",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=85",
    tag: "Classic Favorite",
  },
  {
    id: 2,
    name: "Pepperoni Feast",
    category: "Meat Lovers",
    price: 650,
    restaurant: "Italian Oven",
    location: "Banani, Dhaka",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=85",
    tag: "Popular",
  },
  {
    id: 3,
    name: "Veggie Delight",
    category: "Vegetarian Pizza",
    price: 520,
    restaurant: "Green Slice",
    location: "Uttara, Dhaka",
    image:
      "https://images.unsplash.com/photo-1511689914224-e8f9c8d6e4a3?auto=format&fit=crop&w=800&q=85",
    tag: "Fresh Choice",
  },
  {
    id: 4,
    name: "BBQ Chicken",
    category: "Specialty Pizza",
    price: 690,
    restaurant: "Pizza Corner",
    location: "Mirpur, Dhaka",
    image:
      "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=85",
    tag: "Chef's Choice",
  },
  {
    id: 5,
    name: "Four Cheese Pizza",
    category: "Specialty Pizza",
    price: 720,
    restaurant: "Cheese Factory",
    location: "Gulshan, Dhaka",
    image:
      "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=800&q=85",
    tag: "Rich & Creamy",
  },
  {
    id: 6,
    name: "Spicy Chicken",
    category: "Meat Lovers",
    price: 590,
    restaurant: "Fire Crust",
    location: "Bashundhara, Dhaka",
    image:
      "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=85",
    tag: "Spicy Favorite",
  },
];

const FeaturedPizzas = () => {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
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

        {/* Pizza Cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPizzas.map((pizza) => (
            <article
              key={pizza.id}
              className="group overflow-hidden rounded-3xl border border-border/70 bg-card transition-all duration-300 hover:-translate-y-2 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5"
            >
              {/* Image */}
              <div className="relative h-60 overflow-hidden bg-secondary">
                <div
                  className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url("${pizza.image}")`,
                  }}
                />

                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-extrabold text-primary shadow-sm backdrop-blur">
                  {pizza.tag}
                </span>

                <span className="absolute bottom-4 right-4 rounded-xl bg-white px-4 py-2 text-sm font-extrabold text-foreground shadow-lg">
                  ৳{pizza.price}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  {pizza.category}
                </p>

                <h3 className="mt-2 font-heading text-2xl text-foreground transition-colors group-hover:text-primary">
                  {pizza.name}
                </h3>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-foreground">
                      {pizza.restaurant}
                    </p>

                    <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin size={14} className="shrink-0 text-primary" />
                      {pizza.location}
                    </p>
                  </div>

                  <Link
                    href="/menu"
                    aria-label={`Explore ${pizza.name}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary transition-all duration-300 hover:bg-primary hover:text-white"
                  >
                    <ArrowUpRight size={20} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-xl border border-border px-7 py-3.5 text-sm font-extrabold text-foreground transition-all hover:border-primary hover:bg-primary hover:text-white"
          >
            Explore Full Menu
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPizzas;
