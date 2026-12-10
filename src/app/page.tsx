import FeaturedPizzas from "@/components/home/featured-pizzas";
import Hero from "@/components/home/hero";
import PizzaCategories from "@/components/home/pizza-categories";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedPizzas />
      <PizzaCategories />
    </>
  );
}
