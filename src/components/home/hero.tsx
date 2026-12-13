import Link from "next/link";
import { ArrowRight, Clock3, Sparkles } from "lucide-react";
import FadeIn from "@/components/shared/fade-in";

const Hero = () => {
  return (
    <section className="relative isolate flex min-h-[650px] items-center overflow-hidden bg-[#211920] sm:min-h-[700px]">
      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=2000&q=90')",
        }}
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#171116]/95 via-[#211920]/75 to-[#211920]/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#171116]/60 via-transparent to-[#171116]/20" />

      {/* Decorative Glow */}
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-primary/20 blur-[120px]" />

      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <FadeIn immediate>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-white shadow-lg backdrop-blur-md">
              <Sparkles size={15} className="text-accent" />
              <span className="text-xs font-bold uppercase tracking-[0.18em]">
                A Little Slice of Happiness
              </span>
            </div>
          </FadeIn>

          {/* Heading */}
          <FadeIn immediate delay={0.1}>
            <h1 className="font-heading text-5xl leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Fresh Pizza,
              <br />
              <span className="text-[#FFB547]">
                Fast Delivery. Every Slice, Pure Joy.
              </span>
            </h1>
          </FadeIn>

          {/* Description */}
          <FadeIn immediate delay={0.2}>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
              From timeless classics to exciting new flavors, discover delicious
              pizzas from your favorite local restaurants. Great taste is just a
              few clicks away.
            </p>
          </FadeIn>

          {/* Actions */}
          <FadeIn immediate delay={0.3}>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                href="/menu"
                className="group inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-4 text-sm font-extrabold text-white shadow-xl shadow-primary/25 transition-all duration-300 hover:-translate-y-1 hover:bg-primary/90 hover:shadow-primary/40"
              >
                Explore Pizza Menu
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <div className="flex items-center gap-3 text-white">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md">
                  <Clock3 size={20} className="text-accent" />
                </div>
                <div>
                  <p className="text-sm font-bold">Freshly Prepared</p>
                  <p className="mt-0.5 text-xs text-white/60">
                    Made for your cravings
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Bottom Highlight */}
          <FadeIn immediate delay={0.4}>
            <div className="mt-14 flex items-center gap-3 border-t border-white/20 pt-6">
              <div className="h-1 w-12 rounded-full bg-accent" />
              <p className="text-xs font-semibold tracking-wide text-white/65">
                DISCOVER YOUR NEXT FAVORITE SLICE
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Hero;
