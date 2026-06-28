import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import { useState } from "react";
import { ArrowLeft, Flame, Leaf, Search, Star } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const categoryMeta: Record<string, { name: string; desc: string; gradient: string }> = {
  starters: { name: "Starters", desc: "Begin your meal with these crispy, golden, and boldly-spiced appetisers.", gradient: "from-[#8B4513] to-[#4B352A]" },
  soups: { name: "Soups", desc: "Warm, nourishing broths and creamy blends crafted for every mood.", gradient: "from-[#5B6B3A] to-[#3F5430]" },
  "north-indian": { name: "North Indian Curry", desc: "Rich, aromatic gravies from the tandoor-lit heart of India.", gradient: "from-[#9B4A1A] to-[#5C2C0E]" },
  dal: { name: "Dal Special", desc: "Traditional lentil preparations — humble, hearty, and irresistible.", gradient: "from-[#8C7B1A] to-[#5C4C0E]" },
  "rice-biryani": { name: "Rice & Biryani", desc: "Fragrant biryanis, pulao, and rice preparations that define a celebration.", gradient: "from-[#4A6B4A] to-[#2A4A2A]" },
  meals: { name: "Meals", desc: "Complete South Indian thalis served on banana leaf — the full experience.", gradient: "from-[#7B3A2A] to-[#4B1A10]" },
  breads: { name: "Indian Breads", desc: "Soft naans, flaky parathas, and puffy pooris straight from the tandoor.", gradient: "from-[#9B7A3A] to-[#5C4A1A]" },
  "raita-salad": { name: "Raita & Salad", desc: "Cool, refreshing accompaniments to balance every rich meal.", gradient: "from-[#3A7B6A] to-[#1A4A3A]" },
  chinese: { name: "Chinese", desc: "Indo-Chinese favourites — fried rice, noodles, and saucy wonders.", gradient: "from-[#7B1A1A] to-[#4B0E0E]" },
  beverages: { name: "Beverages", desc: "Freshly pressed juices, degree coffee, lassi, and cold beverages.", gradient: "from-[#1A5B7B] to-[#0E3A4B]" },
  desserts: { name: "Desserts", desc: "Sweet celebrations — gulab jamun, halwa, and traditional Indian sweets.", gradient: "from-[#7B1A5B] to-[#4B0E3A]" },
};

const allDishes: Record<string, Array<{
  name: string; desc: string; price: number; spice: number;
  badge: string; isBestSeller: boolean; isChefPick: boolean; tags: string[];
}>> = {
  starters: [
    { name: "Gobi 65", desc: "Deep-fried cauliflower in a fiery, tangy coating — crispy with every bite.", price: 130, spice: 3, badge: "Must Try", isBestSeller: true, isChefPick: false, tags: ["Spicy", "Crispy"] },
    { name: "Paneer Tikka", desc: "Smoky, charred cottage cheese marinated in yogurt and bold spices off the tandoor.", price: 190, spice: 2, badge: "Popular", isBestSeller: false, isChefPick: true, tags: ["Tandoor", "Smoky"] },
    { name: "Masala Dosa", desc: "Thin, crispy golden crepe filled with spiced potato masala, served with sambar and chutneys.", price: 120, spice: 1, badge: "Classic", isBestSeller: true, isChefPick: false, tags: ["South Indian", "Breakfast"] },
    { name: "Vada", desc: "Crunchy lentil fritters served with coconut chutney and sambar.", price: 70, spice: 1, badge: "", isBestSeller: false, isChefPick: false, tags: ["South Indian"] },
    { name: "Aloo Tikki", desc: "Spiced potato patties pan-fried to golden perfection, served with chutneys.", price: 90, spice: 2, badge: "", isBestSeller: false, isChefPick: false, tags: ["Street Style"] },
    { name: "Spring Rolls", desc: "Crispy vegetable rolls with a flavourful filling, served with sweet chilli sauce.", price: 110, spice: 1, badge: "", isBestSeller: false, isChefPick: false, tags: ["Indo-Chinese"] },
  ],
  soups: [
    { name: "Tomato Soup", desc: "Classic creamy tomato soup with a touch of cream and fresh herbs.", price: 90, spice: 0, badge: "Classic", isBestSeller: true, isChefPick: false, tags: ["Mild", "Creamy"] },
    { name: "Sweet Corn Soup", desc: "Light and comforting soup with whole corn kernels and a silky broth.", price: 100, spice: 0, badge: "", isBestSeller: false, isChefPick: false, tags: ["Mild"] },
    { name: "Hot & Sour Soup", desc: "Tangy, spicy Indo-Chinese broth packed with vegetables and cornflour.", price: 110, spice: 2, badge: "Popular", isBestSeller: false, isChefPick: false, tags: ["Spicy", "Indo-Chinese"] },
  ],
  "north-indian": [
    { name: "Paneer Butter Masala", desc: "Silky tomato-butter gravy with fresh cottage cheese, slow-simmered to perfection.", price: 180, spice: 2, badge: "Best Seller", isBestSeller: true, isChefPick: true, tags: ["Rich", "Creamy"] },
    { name: "Palak Paneer", desc: "Cottage cheese cubes in a smooth, lightly spiced spinach gravy.", price: 160, spice: 1, badge: "Healthy", isBestSeller: false, isChefPick: false, tags: ["Healthy", "Greens"] },
    { name: "Shahi Paneer", desc: "Royal cottage cheese preparation in a rich cashew and cream gravy.", price: 190, spice: 1, badge: "", isBestSeller: false, isChefPick: true, tags: ["Rich", "Mild"] },
    { name: "Aloo Gobi", desc: "Dry-cooked potato and cauliflower with turmeric, cumin, and fresh spices.", price: 130, spice: 2, badge: "", isBestSeller: false, isChefPick: false, tags: ["Dry", "Classic"] },
    { name: "Matar Paneer", desc: "Fresh green peas and cottage cheese in a tangy tomato-onion gravy.", price: 150, spice: 2, badge: "", isBestSeller: false, isChefPick: false, tags: ["Classic"] },
  ],
  dal: [
    { name: "Dal Tadka", desc: "Yellow lentils tempered with cumin, garlic, and a finishing drizzle of ghee.", price: 120, spice: 1, badge: "Classic", isBestSeller: true, isChefPick: true, tags: ["Comfort", "Mild"] },
    { name: "Dal Makhani", desc: "Slow-cooked black lentils in a rich, buttery tomato gravy.", price: 150, spice: 1, badge: "Popular", isBestSeller: false, isChefPick: false, tags: ["Rich", "Creamy"] },
    { name: "Sambar", desc: "Traditional South Indian lentil stew with vegetables and tamarind.", price: 80, spice: 2, badge: "", isBestSeller: false, isChefPick: false, tags: ["South Indian"] },
  ],
  "rice-biryani": [
    { name: "Veg Dum Biryani", desc: "Fragrant basmati layered with seasonal vegetables and aromatic whole spices.", price: 200, spice: 2, badge: "Chef's Pick", isBestSeller: true, isChefPick: true, tags: ["Aromatic", "Festive"] },
    { name: "Jeera Rice", desc: "Fluffy basmati rice tempered with cumin seeds and fresh coriander.", price: 100, spice: 0, badge: "", isBestSeller: false, isChefPick: false, tags: ["Mild", "Light"] },
    { name: "Pulao", desc: "Whole spice-infused rice with seasonal vegetables.", price: 130, spice: 1, badge: "", isBestSeller: false, isChefPick: false, tags: ["Light"] },
    { name: "Curd Rice", desc: "Cooling rice mixed with fresh yogurt, tempered with mustard and curry leaves.", price: 90, spice: 0, badge: "South Indian", isBestSeller: false, isChefPick: false, tags: ["South Indian", "Cooling"] },
  ],
  meals: [
    { name: "Mini Meals", desc: "Complete South Indian thali — rice, sambar, rasam, kootu, and dessert.", price: 150, spice: 1, badge: "Lunch Special", isBestSeller: true, isChefPick: false, tags: ["Value", "Complete"] },
    { name: "Full Meals", desc: "Unlimited South Indian thali served on fresh banana leaf with all accompaniments.", price: 220, spice: 1, badge: "Recommended", isBestSeller: false, isChefPick: true, tags: ["Unlimited", "Traditional"] },
    { name: "Special Meals", desc: "Premium full thali with extra curries, sweet, and papad.", price: 280, spice: 1, badge: "Premium", isBestSeller: false, isChefPick: false, tags: ["Premium"] },
  ],
  breads: [
    { name: "Butter Naan", desc: "Pillowy soft, kissed with butter, straight from the tandoor oven.", price: 50, spice: 0, badge: "Favourite", isBestSeller: true, isChefPick: false, tags: ["Soft", "Butter"] },
    { name: "Garlic Naan", desc: "Naan brushed generously with garlic butter and fresh coriander.", price: 60, spice: 0, badge: "", isBestSeller: false, isChefPick: false, tags: ["Garlic"] },
    { name: "Paratha", desc: "Flaky whole-wheat flatbread, plain or with stuffing.", price: 55, spice: 0, badge: "", isBestSeller: false, isChefPick: false, tags: ["Whole Wheat"] },
    { name: "Poori", desc: "Deep-fried puffy breads, served with potato masala.", price: 70, spice: 0, badge: "", isBestSeller: false, isChefPick: false, tags: ["Traditional"] },
  ],
  "raita-salad": [
    { name: "Boondi Raita", desc: "Creamy yogurt with crispy boondi, cumin, and a hint of red chilli.", price: 60, spice: 0, badge: "", isBestSeller: false, isChefPick: false, tags: ["Cooling"] },
    { name: "Mixed Vegetable Raita", desc: "Fresh diced vegetables folded into thick chilled yogurt.", price: 65, spice: 0, badge: "", isBestSeller: false, isChefPick: false, tags: ["Fresh", "Cooling"] },
    { name: "Green Salad", desc: "Crisp fresh vegetables with a squeeze of lemon and rock salt.", price: 60, spice: 0, badge: "Healthy", isBestSeller: false, isChefPick: false, tags: ["Healthy", "Fresh"] },
  ],
  chinese: [
    { name: "Veg Fried Rice", desc: "Wok-tossed basmati with vegetables, soy, and sesame.", price: 140, spice: 1, badge: "", isBestSeller: true, isChefPick: false, tags: ["Wok"] },
    { name: "Hakka Noodles", desc: "Stir-fried noodles with vegetables in a savoury Indo-Chinese sauce.", price: 130, spice: 1, badge: "Popular", isBestSeller: false, isChefPick: false, tags: ["Noodles"] },
    { name: "Manchurian", desc: "Crispy vegetable balls tossed in a tangy, spicy Manchurian sauce.", price: 150, spice: 2, badge: "", isBestSeller: false, isChefPick: false, tags: ["Saucy", "Spicy"] },
  ],
  beverages: [
    { name: "Degree Filter Coffee", desc: "Freshly brewed Kumbakonam degree coffee served in brass dabarah — strong, aromatic, perfect.", price: 40, spice: 0, badge: "Iconic", isBestSeller: true, isChefPick: true, tags: ["South Indian", "Hot"] },
    { name: "Fresh Lime Soda", desc: "Hand-pressed lime with sparkling water, salt, and a hint of jeera.", price: 60, spice: 0, badge: "Refreshing", isBestSeller: false, isChefPick: false, tags: ["Cold", "Refreshing"] },
    { name: "Mango Lassi", desc: "Thick, chilled yogurt blended with ripe Alphonso mangoes.", price: 80, spice: 0, badge: "Favourite", isBestSeller: false, isChefPick: false, tags: ["Sweet", "Cold"] },
    { name: "Badam Milk", desc: "Warm or chilled almond milk infused with cardamom and saffron.", price: 90, spice: 0, badge: "", isBestSeller: false, isChefPick: false, tags: ["Nutritious"] },
  ],
  desserts: [
    { name: "Gulab Jamun", desc: "Soft, syrup-soaked milk-solid dumplings — the classic Indian sweet.", price: 80, spice: 0, badge: "Favourite", isBestSeller: true, isChefPick: false, tags: ["Sweet", "Classic"] },
    { name: "Kheer", desc: "Creamy rice pudding slow-cooked with milk, cardamom, and saffron.", price: 90, spice: 0, badge: "", isBestSeller: false, isChefPick: false, tags: ["Creamy"] },
    { name: "Halwa", desc: "Rich semolina or carrot halwa made with ghee, nuts, and cardamom.", price: 100, spice: 0, badge: "Traditional", isBestSeller: false, isChefPick: true, tags: ["Traditional"] },
  ],
};

function SpiceMeter({ level }: { level: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 3 }).map((_, i) => (
        <Flame key={i} className={`w-3.5 h-3.5 ${i < level ? "text-orange-500" : "text-[#4B352A]/20"}`} fill={i < level ? "#f97316" : "none"} />
      ))}
    </div>
  );
}

export default function MenuCategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<typeof allDishes["starters"][0] | null>(null);

  const meta = categoryMeta[slug ?? ""] ?? { name: slug, desc: "", gradient: "from-[#4B352A] to-[#2D1A10]" };
  const dishes = allDishes[slug ?? ""] ?? [];

  const filtered = dishes.filter(d =>
    !search || d.name.toLowerCase().includes(search.toLowerCase()) || d.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <Navbar />

      {/* Hero banner */}
      <section className={`relative pt-36 pb-24 bg-gradient-to-br ${meta.gradient} overflow-hidden`}>
        <div className="absolute inset-0 bg-black/30" />
        <div className="container mx-auto px-6 md:px-10 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-white/60 text-sm mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/menu" className="hover:text-white transition-colors">Menu</Link>
            <span>/</span>
            <span className="text-white">{meta.name}</span>
          </div>
          <Link href="/menu">
            <button className="flex items-center gap-2 text-white/70 hover:text-white text-sm mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Menu
            </button>
          </Link>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-4">{meta.name}</h1>
          <p className="text-white/70 text-lg max-w-xl">{meta.desc}</p>
          <div className="flex items-center gap-2 mt-4 text-white/60 text-sm">
            <Leaf className="w-4 h-4 text-green-400" />
            <span>100% Vegetarian</span>
            <span className="mx-2">·</span>
            <span>{dishes.length} dishes available</span>
          </div>
        </div>
      </section>

      {/* Search bar */}
      <div className="sticky top-[64px] z-40 bg-white border-b border-[#EADBC8] shadow-sm py-4">
        <div className="container mx-auto px-6 md:px-10">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4B352A]/40" />
            <input
              type="text"
              placeholder={`Search in ${meta.name}...`}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#EADBC8] focus:border-[#C89B5A] outline-none text-sm text-[#4B352A] bg-[#FAF8F5]"
              data-testid="input-category-search"
            />
          </div>
        </div>
      </div>

      {/* Dish grid */}
      <section className="py-14">
        <div className="container mx-auto px-6 md:px-10">
          {filtered.length === 0 ? (
            <p className="text-[#4B352A]/50 text-center py-12">No dishes found for "{search}"</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((dish, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => setSelected(dish)}
                  className="group bg-white border border-[#EADBC8] rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg hover:border-[#C89B5A]/40 transition-all duration-300"
                  data-testid={`card-dish-${i}`}
                >
                  {/* Image placeholder */}
                  <div className={`h-40 bg-gradient-to-br ${meta.gradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-white/20 font-serif italic text-xl">Palagaram</span>
                    </div>
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      {dish.isBestSeller && (
                        <span className="bg-[#C89B5A] text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Star className="w-2.5 h-2.5" /> Best Seller
                        </span>
                      )}
                      {dish.isChefPick && (
                        <span className="bg-[#4B352A] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                          Chef's Pick
                        </span>
                      )}
                    </div>
                    {/* Veg icon */}
                    <div className="absolute top-3 right-3 w-5 h-5 border-2 border-green-500 rounded flex items-center justify-center bg-white">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex justify-between items-start mb-1.5">
                      <h3 className="font-serif font-bold text-[#4B352A] text-lg leading-snug pr-2">{dish.name}</h3>
                      <span className="text-[#C89B5A] font-bold text-lg flex-shrink-0">₹{dish.price}</span>
                    </div>
                    <p className="text-[#4B352A]/60 text-xs leading-relaxed mb-3 line-clamp-2">{dish.desc}</p>
                    <div className="flex items-center justify-between">
                      <SpiceMeter level={dish.spice} />
                      <span className="text-[#C89B5A] text-xs font-medium group-hover:underline">View Details</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* You May Also Like */}
      <section className="py-14 bg-[#F6F0E8] border-t border-[#EADBC8]">
        <div className="container mx-auto px-6 md:px-10">
          <h2 className="text-2xl font-serif font-bold text-[#4B352A] mb-8">Explore Other Categories</h2>
          <div className="flex gap-3 flex-wrap">
            {Object.entries(categoryMeta)
              .filter(([s]) => s !== slug)
              .slice(0, 6)
              .map(([s, m]) => (
                <Link key={s} href={`/menu/${s}`}>
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-[#EADBC8] rounded-full text-sm text-[#4B352A] hover:border-[#C89B5A] hover:text-[#C89B5A] transition-all">
                    {m.name}
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Dish detail dialog */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-2xl bg-[#FAF8F5] border-[#EADBC8] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Dish Details</DialogTitle>
          <DialogDescription className="sr-only">Detailed dish information</DialogDescription>
          {selected && (
            <div className="flex flex-col">
              {/* Hero image */}
              <div className={`h-52 bg-gradient-to-br ${meta.gradient} relative`}>
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <span className="text-white/20 font-serif italic text-2xl">Palagaram</span>
                </div>
                {/* Veg badge */}
                <div className="absolute top-4 right-4 w-6 h-6 border-2 border-green-500 rounded flex items-center justify-center bg-white">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                </div>
                {selected.isBestSeller && (
                  <div className="absolute top-4 left-4 bg-[#C89B5A] text-white text-xs font-bold px-3 py-1 rounded-full">
                    Best Seller
                  </div>
                )}
              </div>
              {/* Content */}
              <div className="p-8">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-3xl font-serif font-bold text-[#4B352A]">{selected.name}</h3>
                  <span className="text-[#C89B5A] font-bold text-2xl">₹{selected.price}</span>
                </div>
                <p className="text-[#4B352A]/70 leading-relaxed mb-5">{selected.desc}</p>
                <div className="flex items-center gap-6 mb-6 py-4 border-t border-b border-[#EADBC8]">
                  <div>
                    <p className="text-[#4B352A]/50 text-xs uppercase tracking-wider mb-1">Spice Level</p>
                    <SpiceMeter level={selected.spice} />
                  </div>
                  <div>
                    <p className="text-[#4B352A]/50 text-xs uppercase tracking-wider mb-1">Category</p>
                    <p className="text-[#4B352A] text-sm font-medium">{meta.name}</p>
                  </div>
                  {selected.isChefPick && (
                    <div>
                      <p className="text-[#4B352A]/50 text-xs uppercase tracking-wider mb-1">Award</p>
                      <p className="text-[#C89B5A] text-sm font-medium">Chef's Pick</p>
                    </div>
                  )}
                </div>
                <div className="flex gap-3">
                  <Button className="flex-1 bg-[#C89B5A] hover:bg-[#B88A4A] text-white rounded-full py-6 font-semibold">
                    Add to Order
                  </Button>
                  <a href="#contact" onClick={() => setSelected(null)}>
                    <Button variant="outline" className="border-[#4B352A] text-[#4B352A] hover:bg-[#4B352A] hover:text-white rounded-full py-6 px-6">
                      Reserve Table
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
