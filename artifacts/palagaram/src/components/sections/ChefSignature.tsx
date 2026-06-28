import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Flame } from "lucide-react";

const dishes = [
  {
    name: "Paneer Butter Masala",
    desc: "Silky tomato-butter gravy with fresh cottage cheese, slow-simmered to perfection.",
    price: 180,
    spice: 2,
    badge: "Best Seller",
    badgeColor: "bg-[#C89B5A] text-white",
    gradient: "from-[#E8742A]/30 to-[#C89B5A]/20",
  },
  {
    name: "Veg Dum Biryani",
    desc: "Fragrant basmati layered with seasonal vegetables and aromatic whole spices.",
    price: 200,
    spice: 2,
    badge: "Chef's Pick",
    badgeColor: "bg-[#4B352A] text-white",
    gradient: "from-[#8B6914]/30 to-[#5C4A0E]/20",
  },
  {
    name: "Gobi 65",
    desc: "Deep-fried cauliflower in a fiery, tangy coating — crispy with every bite.",
    price: 130,
    spice: 3,
    badge: "Must Try",
    badgeColor: "bg-[#C84A4A] text-white",
    gradient: "from-[#9B7A1A]/30 to-[#6A5010]/20",
  },
  {
    name: "Paneer Tikka",
    desc: "Smoky, charred cottage cheese marinated in yogurt and bold spices off the tandoor.",
    price: 190,
    spice: 2,
    badge: "Popular",
    badgeColor: "bg-[#3F6B45] text-white",
    gradient: "from-[#C84A3A]/30 to-[#8B2A1A]/20",
  },
  {
    name: "Butter Naan",
    desc: "Pillowy soft, kissed with butter, straight from the tandoor oven.",
    price: 50,
    spice: 0,
    badge: "",
    badgeColor: "",
    gradient: "from-[#D4A050]/30 to-[#9B7A30]/20",
  },
  {
    name: "Dal Tadka",
    desc: "Yellow lentils tempered with cumin, garlic, and a finishing drizzle of ghee.",
    price: 120,
    spice: 1,
    badge: "Classic",
    badgeColor: "bg-[#8B6914] text-white",
    gradient: "from-[#C4A030]/30 to-[#8B7020]/20",
  },
  {
    name: "Mini Meals",
    desc: "Complete South Indian thali — rice, sambar, rasam, kootu, and dessert.",
    price: 150,
    spice: 1,
    badge: "Lunch Special",
    badgeColor: "bg-[#4A6B4A] text-white",
    gradient: "from-[#5B8B3A]/30 to-[#3A6A1A]/20",
  },
  {
    name: "Fresh Lime Soda",
    desc: "Hand-pressed lime with sparkling water, salt, and a hint of jeera — instantly refreshing.",
    price: 60,
    spice: 0,
    badge: "Refreshing",
    badgeColor: "bg-[#1A7B7B] text-white",
    gradient: "from-[#1A8B8B]/30 to-[#0E5B5B]/20",
  },
];

function SpiceMeter({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 3 }).map((_, i) => (
        <Flame
          key={i}
          className={`w-3.5 h-3.5 ${i < level ? "text-[#E0724A]" : "text-[#4B352A]/20"}`}
          fill={i < level ? "#E0724A" : "none"}
        />
      ))}
    </div>
  );
}

export function ChefSignature() {
  return (
    <section id="specials" className="py-28 bg-[#4B352A] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_60%_at_50%_80%,_#C89B5A10_0%,_transparent_70%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C89B5A]/40 to-transparent" />

      <div className="container mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 mb-4"
            >
              <span className="h-px w-8 bg-[#C89B5A]" />
              <span className="text-[#C89B5A] uppercase tracking-[0.25em] text-xs font-semibold">
                Chef's Signature
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-bold text-[#FAF8F5]"
            >
              Dishes We're Known For
            </motion.h2>
          </div>
          <motion.a
            href="/menu"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-[#C89B5A] border border-[#C89B5A]/40 hover:border-[#C89B5A] hover:bg-[#C89B5A]/10 px-6 py-2.5 rounded-full text-sm font-medium transition-all"
          >
            View All
          </motion.a>
        </div>

        {/* Dishes grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {dishes.map((dish, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Card background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${dish.gradient} opacity-100`} />
              <div className="absolute inset-0 bg-[#FAF8F5]/8 backdrop-blur-sm border border-[#FAF8F5]/10 rounded-2xl group-hover:border-[#C89B5A]/40 transition-colors" />

              <div className="relative p-6 flex flex-col h-full min-h-[200px]">
                {/* Badge */}
                {dish.badge && (
                  <span className={`self-start text-xs font-semibold px-2.5 py-1 rounded-full mb-4 ${dish.badgeColor}`}>
                    {dish.badge}
                  </span>
                )}
                {!dish.badge && <div className="mb-8" />}

                <div className="flex-1">
                  <h3 className="text-lg font-serif font-bold text-[#FAF8F5] mb-2 leading-snug">
                    {dish.name}
                  </h3>
                  <p className="text-[#EADBC8]/65 text-xs leading-relaxed line-clamp-3">
                    {dish.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#FAF8F5]/10">
                  <span className="text-[#C89B5A] font-bold text-lg">₹{dish.price}</span>
                  <div className="flex items-center gap-2">
                    <SpiceMeter level={dish.spice} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
