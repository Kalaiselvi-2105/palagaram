import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Flame, HeartHandshake, Sparkles, ArrowRight, Search, Clock } from "lucide-react";
import { MENU, type Dish } from "@/data/menu";
import { Button } from "@/components/ui/button";

type Step = 1 | 2 | 3 | 4;

type FinderStepState = {
  lookingFor: "Breakfast" | "Lunch" | "Dinner" | "Snacks" | "Beverages" | "Desserts" | null;
  taste:
    | "Traditional"
    | "Spicy"
    | "Healthy"
    | "Kids"
    | "Festival"
    | "Rich"
    | null;
  cuisine: "South Indian" | "North Indian" | "Chinese" | "Meals" | null;
};

const STEPS: { step: Step; label: string }[] = [
  { step: 1, label: "Looking For" },
  { step: 2, label: "Taste" },
  { step: 3, label: "Cuisine" },
  { step: 4, label: "Recommendations" },
];

function spiceMaxFromTaste(taste: FinderStepState["taste"]): number {
  if (!taste) return 3;
  if (taste === "Spicy") return 3;
  if (taste === "Kids") return 1;
  if (taste === "Healthy") return 1;
  return 3;
}

function filterByLookingFor(lookingFor: FinderStepState["lookingFor"], dish: Dish, categoryName: string) {
  if (!lookingFor) return true;
  const c = categoryName.toLowerCase();
  const n = dish.name.toLowerCase();

  const isBreakfast = c.includes("starters") || n.includes("dosa") || n.includes("idli") || n.includes("tiffin");
  const isLunch = c.includes("meals") || n.includes("thali") || c.includes("rice") || c.includes("biryani");
  const isDinner = isLunch; // reuse menu categories; premium site copy makes it feel dinner-like
  const isSnacks = c.includes("starters") || n.includes("roll") || n.includes("fry") || n.includes("cutlet");
  const isBeverages = c.includes("beverages") || n.includes("juice") || n.includes("coffee") || n.includes("lassi");
  const isDesserts = c.includes("desserts") || n.includes("jamun") || n.includes("ice cream") || n.includes("brownie");

  const map: Record<NonNullable<FinderStepState["lookingFor"]>, boolean> = {
    Breakfast: isBreakfast,
    Lunch: isLunch,
    Dinner: isDinner,
    Snacks: isSnacks,
    Beverages: isBeverages,
    Desserts: isDesserts,
  };

  return map[lookingFor];
}

function filterByCuisine(cuisine: FinderStepState["cuisine"], dish: Dish, categoryName: string) {
  if (!cuisine) return true;
  const c = categoryName.toLowerCase();

  if (cuisine === "South Indian") return c.includes("starters") || c.includes("meals") || c.includes("raita") || c.includes("breads");
  if (cuisine === "North Indian") return c.includes("north") || c.includes("dal") || c.includes("rice") || c.includes("breads");
  if (cuisine === "Chinese") return c.includes("chinese");
  if (cuisine === "Meals") return c.includes("meals") || c.includes("rice") || c.includes("biryani");

  return true;
}

function filterByTaste(taste: FinderStepState["taste"], dish: Dish) {
  if (!taste) return true;
  const tags = (dish.tags ?? []).join(" ").toLowerCase();
  const name = dish.name.toLowerCase();

  if (taste === "Traditional") return tags.includes("classic") || tags.includes("traditional") || name.includes("dal");
  if (taste === "Spicy") return dish.spice >= 2;
  if (taste === "Healthy") return tags.includes("healthy") || tags.includes("greens") || dish.spice <= 1;
  if (taste === "Kids") return dish.spice <= 1;
  if (taste === "Festival") return tags.includes("festive") || tags.includes("festival") || tags.includes("aromatic");
  if (taste === "Rich") return tags.includes("rich") || tags.includes("creamy") || dish.spice >= 1;

  return true;
}

export function FoodFinder() {
  const [step, setStep] = useState<Step>(1);
  const [state, setState] = useState<FinderStepState>({ lookingFor: null, taste: null, cuisine: null });

  const allDishes = useMemo(() => {
    return MENU.flatMap((cat) =>
      cat.dishes.map((d) => ({ dish: d, category: cat.name, categorySlug: cat.slug }))
    );
  }, []);

  const recommendations = useMemo(() => {
    const spiceMax = spiceMaxFromTaste(state.taste);

    const filtered = allDishes
      .filter(({ dish, category }) => filterByLookingFor(state.lookingFor, dish, category))
      .filter(({ dish, category }) => filterByTaste(state.taste, dish))
      .filter(({ dish, category }) => filterByCuisine(state.cuisine, dish, category))
      .filter(({ dish }) => dish.spice <= spiceMax);

    // Premium feel: prefer best sellers + chef pick
    filtered.sort((a, b) => {
      const score = (x: typeof a) => (x.dish.isBestSeller ? 20 : 0) + (x.dish.isChefPick ? 12 : 0) + x.dish.spice;
      return score(b) - score(a);
    });

    return filtered.slice(0, 8);
  }, [allDishes, state.cuisine, state.lookingFor, state.taste]);

  const canNext = useMemo(() => {
    if (step === 1) return !!state.lookingFor;
    if (step === 2) return !!state.taste;
    if (step === 3) return !!state.cuisine;
    return true;
  }, [step, state]);

  const primaryTitle =
    step === 1
      ? "What are you looking for?"
      : step === 2
        ? "Preferred Taste"
        : step === 3
          ? "Cuisine"
          : "Recommended for you";

  return (
    <section id="food-finder" className="py-28 bg-[#F6F0E8] relative overflow-hidden">
      <div className="absolute inset-0 opacity-60 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,_#C89B5A22_0%,_transparent_60%)]" />

      <div className="container mx-auto px-6 md:px-10 relative z-10">
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-5"
          >
            <span className="h-px w-10 bg-[#C89B5A]" />
            <span className="text-[#C89B5A] uppercase tracking-[0.25em] text-xs font-semibold">
              Interactive Food Finder
            </span>
            <span className="h-px w-10 bg-[#C89B5A]" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#4B352A]">Discover your perfect bite</h2>
        </div>

        {/* Stepper */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="flex items-center justify-between gap-3">
            {STEPS.map((s) => {
              const active = s.step === step;
              const done = s.step < step;
              return (
                <div key={s.step} className="flex-1">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-9 h-9 rounded-full border flex items-center justify-center text-sm font-bold ${
                        active
                          ? "bg-[#4B352A] text-white border-[#4B352A]"
                          : done
                            ? "bg-[#C89B5A] text-white border-[#C89B5A]"
                            : "bg-white border-[#EADBC8] text-[#4B352A]"
                      }`}
                    >
                      {s.step}
                    </div>
                    <span className={`hidden sm:block text-xs font-medium ${active ? "text-[#C89B5A]" : "text-[#4B352A]/50"}`}>
                      {s.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main card */}
        <div className="max-w-5xl mx-auto bg-white/70 backdrop-blur-md border border-[#EADBC8] rounded-3xl overflow-hidden shadow-md">
          <div className="p-6 md:p-10">
            <div className="flex items-start justify-between gap-6 mb-6">
              <div>
