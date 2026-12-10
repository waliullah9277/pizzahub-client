import FeaturedPizzas from "@/components/home/featured-pizzas";
import Hero from "@/components/home/hero";
import HowItWorks from "@/components/home/how-it-works";
import PizzaCategories from "@/components/home/pizza-categories";
import WhyChooseUs from "@/components/home/why-choose-us";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedPizzas />
      <PizzaCategories />
      <WhyChooseUs/>
      <HowItWorks/>
    </>
  );
}
