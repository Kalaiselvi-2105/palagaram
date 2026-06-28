import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Search, ArrowRight, Flame } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const categories = [
  { slug: "starters", name: "Starters", desc: "Crispy, golden, and bursting with flavour.", count: 14, gradient: "from-[#8B4513]/80 to-[#4B352A]" },
  { slug: "soups", name: "Soups", desc: "Warm broths and creamy blends to comfort the soul.", count: 8, gradient: "from-[#5B6B3A]/80 to-[#3F5430]" },
  { slug: "north-indian", name: "North Indian Curry", desc: "Rich gravies, aromatic spices, slow-cooked perfection.", count: 18, gradient: "from-[#9B4A1A]/80 to-[#5C2C0E]" },
  { slug: "dal", name: "Dal Special", desc: "Traditional lentil preparations — humble and irresistible.", count: 6, gradient: "from-[#8C7B1A]/80 to-[#5C4C0E]" },
  { slug: "rice-biryani", name: "Rice & Biryani", desc: "Fragrant basmati and aromatic vegetable biryanis.", count: 10, gradient: "from-[#4A6B4A]/80 to-[#2A4A2A]" },
  { slug: "meals", name: "Meals", desc: "Complete South Indian thalis on banana leaf.", count: 5, gradient: "from-[#7B3A2A]/80 to-[#4B1A10]" },
  { slug: "breads", name: "Indian Breads", desc: "Soft naans, flaky parathas, and puffy pooris.", count: 12, gradient: "from-[#9B7A3A]/80 to-[#5C4A1A]" },
  { slug: "raita-salad", name: "Raita & Salad", desc: "Cool, refreshing accompaniments.", count: 7, gradient: "from-[#3A7B6A]/80 to-[#1A4A3A]" },
  { slug: "chinese", name: "Chinese", desc: "Indo-Chinese favourites — fried rice and noodles.", count: 16, gradient: "from-[#7B1A1A]/80 to-[#4B0E0E]" },
  { slug: "beverages", name: "Beverages", desc: "Juices, filter coffee, and cold sips.", count: 15, gradient: "from-[#1A5B7B]/80 to-[#0E3A4B]" },
  { slug: "desserts", name: "Desserts", desc: "Traditional sweets, halwa, and gulab jamun.", count: 11, gradient: "from-[#7B1A5B]/80 to-[#4B0E3A]" },
];

const allDishes = [
  { name: "Paneer Butter Masala", category: "north-indian", price: 180, spice: 2, badge: "Best Seller" },
  { name: "Veg Dum Biryani", category: "rice-biryani", price: 200, spice: 2, badge: "Chef's Pick" },
  { name: "Gobi 65", category: "starters", price: 130, spice: 3, badge: "Must Try" },
  { name: "Paneer Tikka", category: "starters", price: 190, spice: 2, badge: "" },
  { name: "Butter Naan", category: "breads", price: 50, spice: 0, badge: "" },
  { name: "Dal Tadka", category: "dal", price: 120, spice: 1, badge: "Classic" },
  { name: "Mini Meals", category: "meals", price: 150, spice: 1, badge: "Lunch Special" },
  { name: "Fresh Lime Soda", category: "beverages", price: 60, spice: 0, badge: "" },
  { name: "Tomato Soup", category: "soups", price: 90, spice: 1, badge: "" },
  { name: "Veg Fried Rice", category: "chinese", price: 140, spice: 1, badge: "" },
  { name: "Gulab Jamun", category: "desserts", price: 80, spice: 0, badge: "" },
  { name: "Raita", category: "raita-salad", price: 50, spice: 0, badge: "" },
  { name: "Masala Dosa", category: "starters", price: 120, spice: 1, badge: "Popular" },
  { name: "Mango Lassi", category: "beverages", price: 80, spice: 0, badge: "Favourite" },
  { name: "Palak Paneer", category: "north-indian", price: 160, spice: 2, badge: "" },
  { name: "Jeera Rice", category: "rice-biryani", price: 100, spice: 0, badge: "" },
];

function SpiceMeter({ level }: { level: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 3 }).map((_, i) => (
        <Flame key={i} className={`w-3 h-3 ${i < level ? "text-orange-500" : "text-[#4B352A]/20"}`} fill={i < level ? "#f97316" : "none"} />
      ))}
    </div>
  );
}

export default function MenuPage() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Best Seller", "Chef's Pick", "Classic", "Vegetarian"];

  const filtered = allDishes.filter(d => {
    const matchQuery = !query || d.name.toLowerCase().includes(query.toLowerCase());
    const matchFilter = activeFilter === "All" || activeFilter === "Vegetarian" || d.badge === activeFilter;
    return matchQuery && matchFilter;
  });

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 pb-20 bg-[#4B352A] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_30%_50%,_#C89B5A15_0%,_transparent_70%)]" />
        <div className="container mx-auto px-6 md:px-10 relative z-10">
          <div className="flex items-center gap-2 text-[#EADBC8]/60 text-sm mb-6">
            <Link href="/" className="hover:text-[#C89B5A] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#C89B5A]">Menu</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#FAF8F5] mb-4">Our Menu</h1>
          <p className="text-[#EADBC8]/70 text-lg max-w-xl">
            Browse every category, discover our signature dishes, and find your next favourite meal.
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="py-10 bg-white border-b border-[#EADBC8] sticky top-[64px] z-40 shadow-sm">
        <div className="container mx-auto px-6 md:px-10">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4B352A]/40" />
              <input
                type="text"
                placeholder="Search dishes, categories, or ingredients..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-full border border-[#EADBC8] focus:border-[#C89B5A] focus:ring-2 focus:ring-[#C89B5A]/20 outline-none text-[#4B352A] text-sm bg-[#FAF8F5]"
                data-testid="input-menu-search"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {filters.map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${activeFilter === f ? "bg-[#4B352A] text-white" : "border border-[#EADBC8] text-[#4B352A] hover:border-[#C89B5A]"}`}
                  data-testid={`button-filter-${f.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Search results */}
      {query && (
        <section className="py-10 bg-[#F6F0E8]">
          <div className="container mx-auto px-6 md:px-10">
            <p className="text-[#4B352A]/60 text-sm mb-6">{filtered.length} results for "{query}"</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filtered.map((dish, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white border border-[#EADBC8] rounded-2xl p-5"
                >
                  {dish.badge && (
                    <span className="text-xs bg-[#C89B5A]/15 text-[#C89B5A] font-medium px-2 py-0.5 rounded-full mb-3 inline-block">{dish.badge}</span>
                  )}
                  <h3 className="font-serif font-bold text-[#4B352A] mb-1">{dish.name}</h3>
                  <p className="text-[#4B352A]/50 text-xs capitalize mb-3">{dish.category.replace("-", " ")}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#C89B5A] font-bold">₹{dish.price}</span>
                    <SpiceMeter level={dish.spice} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-6 md:px-10">
          <h2 className="text-3xl font-serif font-bold text-[#4B352A] mb-10">Browse by Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href={`/menu/${cat.slug}`}>
                  <div className="group relative overflow-hidden rounded-2xl cursor-pointer h-44 shadow hover:shadow-xl transition-shadow">
                    <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} group-hover:scale-105 transition-transform duration-500`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute top-3 right-3 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-2.5 py-0.5 text-white/90 text-xs">{cat.count} dishes</div>
                    <div className="absolute inset-0 p-5 flex flex-col justify-end">
                      <h3 className="text-xl font-serif font-bold text-white mb-1">{cat.name}</h3>
                      <p className="text-white/65 text-xs mb-3 line-clamp-1">{cat.desc}</p>
                      <div className="flex items-center gap-1.5 text-white/80 text-xs font-medium group-hover:text-white">
                        <span>Explore</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
