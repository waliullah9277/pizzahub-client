import Link from "next/link";
import { Search, Store, ShoppingBag, MapPin, ArrowRight } from "lucide-react";
import FadeIn from "@/components/shared/fade-in";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Explore Pizzas",
    description:
      "Browse different pizza categories and discover delicious options from local restaurants.",
  },
  {
    number: "02",
    icon: Store,
    title: "Choose Your Favorite",
    description:
      "Compare pizzas, check prices, and select the one that matches your taste.",
  },
  {
    number: "03",
    icon: ShoppingBag,
    title: "Place Your Order",
    description:
      "Select your preferred delivery date, provide your address, and submit your order.",
  },
  {
    number: "04",
    icon: MapPin,
    title: "Enjoy Your Pizza",
    description:
      "Track your order status and get ready to enjoy your favorite pizza.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-booking-works" className="bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">
              Simple & Convenient
            </p>

            <h2 className="mt-3 font-heading text-3xl text-foreground sm:text-4xl">
              How <span className="text-primary">PizzaHub</span> Works
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              Your favorite pizza is just a few simple steps away. Discover,
              order, and enjoy without any hassle.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <FadeIn
                key={step.number}
                delay={index * 0.1}
                className="relative h-full"
              >
                <div className="group h-full rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      <Icon size={26} strokeWidth={1.8} />
                    </div>

                    <span className="font-heading text-3xl font-bold text-primary/20">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-foreground">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {step.description}
                  </p>
                </div>

                {index !== steps.length - 1 && (
                  <div className="absolute -right-5 top-10 z-10 hidden text-primary/40 lg:block">
                    <ArrowRight size={22} />
                  </div>
                )}
              </FadeIn>
            );
          })}
        </div>

        <FadeIn>
          <div className="mt-12 text-center">
            <Link
              href="/menu"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-extrabold text-white shadow-md shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-primary/90"
            >
              Start Exploring
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default HowItWorks;
