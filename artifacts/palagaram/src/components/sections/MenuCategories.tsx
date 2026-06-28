import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

const categories = [
  {
    slug: "starters",
    name: "Starters",
    desc: "Crispy, golden, and bursting with flavour. The perfect way to begin.",
    count: 14,
    gradient: "from-[#8B4513]/80 to-[#4B352A]",
    accent: "#C89B5A",
  },
  {
    slug: "soups",
    name: "Soups",
    desc: "Warm, nourishing broths and creamy blends to comfort the soul.",
    count: 8,
    gradient: "from-[#5B6B3A]/80 to-[#3F5430]",
    accent: "#8FB56E",
  },
  {
    slug: "north-indian",
    name: "North Indian Curry",
    desc: "Rich gravies, aromatic spices, and slow-cooked perfection.",
    count: 18,
    gradient: "from-[#9B4A1A]/80 to-[#5C2C0E]",
    accent: "#E0824A",
  },
  {
    slug: "dal",
    name: "Dal Special",
    desc: "Traditional lentil preparations — humble, hearty, and irresistible.",
    count: 6,
    gradient: "from-[#8C7B1A]/80 to-[#5C4C0E]",
    accent: "#D4B84A",
  },
  {
    slug: "rice-biryani",
    name: "Rice & Biryani",
    desc: "Fragrant basmati, layered spices, and aromatic vegetable biryanis.",
    count: 10,
    gradient: "from-[#4A6B4A]/80 to-[#2A4A2A]",
    accent: "#7AB870",
  },
  {
    slug: "meals",
    name: "Meals",
    desc: "Complete South Indian thalis on banana leaf — the full experience.",
    count: 5,
    gradient: "from-[#7B3A2A]/80 to-[#4B1A10]",
    accent: "#C87060",
  },
  {
    slug: "breads",
    name: "Indian Breads",
    desc: "Soft naans, flaky parathas, and puffy pooris straight from the tandoor.",
    count: 12,
    gradient: "from-[#9B7A3A]/80 to-[#5C4A1A]",
    accent: "#D4A870",
  },
  {
    slug: "raita-salad",
    name: "Raita & Salad",
    desc: "Cool, refreshing accompaniments to balance every rich meal.",
    count: 7,
    gradient: "from-[#3A7B6A]/80 to-[#1A4A3A]",
    accent: "#6AC4B0",
  },
  {
    slug: "chinese",
    name: "Chinese",
    desc: "Indo-Chinese favourites — fried rice, noodles, and saucy wonders.",
    count: 16,
    gradient: "from-[#7B1A1A]/80 to-[#4B0E0E]",
    accent: "#C84A4A",
  },
  {
    slug: "beverages",
    name: "Beverages",
    desc: "Freshly pressed juices, Kumbakonam degree coffee, and cold sips.",
    count: 15,
    gradient: "from-[#1A5B7B]/80 to-[#0E3A4B]",
    accent: "#4AB8D4",
  },
  {
    slug: "desserts",
    name: "Desserts",
    desc: "Sweet celebrations — gulab jamun, halwa, and traditional sweets.",
    count: 11,
    gradient: "from-[#7B1A5B]/80 to-[#4B0E3A]",
    accent: "#D44AB8",
  },
];

export function MenuCategories() {
  return (
    <section id="menu" className="py-28 bg-[#FAF8F5] relative">
      <div className="container mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-5"
          >
            <span className="h-px w-10 bg-[#C89B5A]" />
            <span className="text-[#C89B5A] uppercase tracking-[0.25em] text-xs font-semibold">
              Explore Our Menu
            </span>
            <span className="h-px w-10 bg-[#C89B5A]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#4B352A] mb-4"
          >
            A World of Flavours
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-[#4B352A]/60 max-w-xl mx-auto text-lg"
          >
            From morning idlis to evening biryanis — every category crafted with pure ingredients and generations of tradition.
          </motion.p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
            >
              <Link href={`/menu/${cat.slug}`}>
                <div className="group relative overflow-hidden rounded-2xl cursor-pointer h-52 shadow-md hover:shadow-xl transition-shadow duration-500">
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} transition-transform duration-700 group-hover:scale-105`} />

                  {/* Noise texture */}
                  <div
                    className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                      backgroundSize: "128px",
                    }}
                  />

                  {/* Glassmorphism card */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  {/* Dish count badge */}
                  <div className="absolute top-4 right-4 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-3 py-1">
                    <span className="text-white/90 text-xs font-medium">{cat.count} dishes</span>
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 p-5 flex flex-col justify-end">
                    <h3 className="text-xl font-serif font-bold text-white mb-1 drop-shadow">{cat.name}</h3>
                    <p className="text-white/70 text-xs leading-relaxed mb-3 line-clamp-2">{cat.desc}</p>
                    <div className="flex items-center gap-2 text-white/90 text-xs font-medium group-hover:text-white transition-colors">
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5 translate-x-0 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Bottom accent */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: `linear-gradient(to right, transparent, ${cat.accent}, transparent)` }}
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/menu">
            <button className="inline-flex items-center gap-2 px-8 py-4 border border-[#C89B5A] text-[#C89B5A] rounded-full font-medium hover:bg-[#C89B5A] hover:text-white transition-all duration-300 text-sm">
              View Full Menu
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
