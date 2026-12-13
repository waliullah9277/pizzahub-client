import { Bike, ChefHat, ShieldCheck, HeartHandshake } from "lucide-react";
import FadeIn from "@/components/shared/fade-in";

const features = [
  {
    icon: ChefHat,
    title: "Freshly Made",
    description:
      "Every pizza is prepared fresh with quality ingredients and delicious flavors.",
  },
  {
    icon: Bike,
    title: "Fast Delivery",
    description:
      "Get your favorite pizza delivered fresh and right to your doorstep.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Restaurants",
    description:
      "Explore quality pizzas from verified local restaurants and vendors.",
  },
  {
    icon: HeartHandshake,
    title: "Made for You",
    description:
      "Discover different flavors and find the perfect pizza for every craving.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-secondary/40 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">
              The PizzaHub Difference
            </p>

            <h2 className="mt-3 font-heading text-3xl text-foreground sm:text-4xl">
              Why Choose <span className="text-primary">PizzaHub?</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              Great pizza, trusted restaurants, and a better way to satisfy your
              cravings. Here&apos;s what makes us different.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <FadeIn
                key={feature.title}
                delay={index * 0.1}
                className="h-full"
              >
                <div className="group h-full rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon size={24} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-lg font-extrabold text-foreground">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
