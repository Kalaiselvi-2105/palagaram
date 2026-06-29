import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, Instagram, Camera } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Link } from "wouter";

const img = (id: string, w = 800, h = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&q=85&auto=format&fit=crop`;

const GALLERY_ITEMS = [
  { id: 1, src: img("1565299624946-b28f40a0ae38", 800, 1000), alt: "Crispy Masala Dosa", category: "Breakfast", cols: 1 },
  { id: 2, src: img("1596797038530-2c107229654b", 800, 600), alt: "Fragrant Biryani", category: "Rice & Biryani", cols: 1 },
  { id: 3, src: img("1585937421612-70a008356c36", 800, 600), alt: "Paneer Butter Masala", category: "North Indian", cols: 1 },
  { id: 4, src: img("1567188040759-fb8a883dc6d8", 800, 1000), alt: "Paneer Tikka", category: "Starters", cols: 1 },
  { id: 5, src: img("1589301760014-d929f3979dbc", 800, 600), alt: "Full Meals Thali", category: "Meals", cols: 2 },
  { id: 6, src: img("1511920170033-f8396924c348", 800, 600), alt: "Filter Coffee", category: "Beverages", cols: 1 },
  { id: 7, src: img("1547592166-23ac45744acd", 800, 600), alt: "Sweet Corn Soup", category: "Soups", cols: 1 },
  { id: 8, src: img("1601050690597-df0568f70950", 800, 800), alt: "Gulab Jamun", category: "Desserts", cols: 1 },
  { id: 9, src: img("1574894709920-11b28e7367e3", 800, 600), alt: "Butter Naan", category: "Breads", cols: 1 },
  { id: 10, src: img("1563245372-f21724e3856d", 800, 600), alt: "Veg Fried Rice", category: "Chinese", cols: 1 },
  { id: 11, src: img("1546833999-b9f581a1996d", 800, 900), alt: "Dal Makhani", category: "Dal Special", cols: 1 },
  { id: 12, src: img("1512621776951-a57141f2eefd", 800, 600), alt: "Garden Fresh Salad", category: "Raita & Salad", cols: 1 },
  { id: 13, src: img("1578604478063-1b5a7fb5a62d", 800, 600), alt: "Family Dining", category: "Experience", cols: 2 },
  { id: 14, src: img("1518977676765-c6e0d3f7e9e5", 800, 600), alt: "Stuffed Mushroom", category: "Starters", cols: 1 },
  { id: 15, src: img("1514933651103-005eec06c04b", 800, 900), alt: "Festival Feast", category: "Specials", cols: 1 },
  { id: 16, src: img("1586201375761-83865001e31d", 800, 600), alt: "Mango Lassi", category: "Beverages", cols: 1 },
  { id: 17, src: img("1631452180519-a6e6a51b7b37", 800, 600), alt: "Palak Paneer", category: "North Indian", cols: 1 },
  { id: 18, src: img("1529042410759-befb1204b468", 800, 800), alt: "Veg Cutlet", category: "Starters", cols: 1 },
];

const CATEGORIES = ["All", "Breakfast", "Starters", "North Indian", "Rice & Biryani", "Meals", "Beverages", "Desserts", "Experience", "Specials"];

export default function GalleryPage() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<(typeof GALLERY_ITEMS)[0] | null>(null);

  const filtered = active === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter(i => i.category === active);

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 pb-20 bg-[#2D1A10] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,_#C89B5A18_0%,_transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "48px 48px" }} />

        <div className="container mx-auto px-6 md:px-10 relative z-10">
          <div className="flex items-center gap-2 text-[#EADBC8]/60 text-sm mb-6">
            <Link href="/">
              <span className="hover:text-[#C89B5A] transition-colors cursor-pointer">Home</span>
            </Link>
            <span>/</span>
            <span className="text-[#C89B5A]">Gallery</span>
          </div>

          <div className="flex items-start gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-[#C89B5A]/15 border border-[#C89B5A]/30 flex items-center justify-center flex-shrink-0">
              <Camera className="w-7 h-7 text-[#C89B5A]" />
            </div>
            <div>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#FAF8F5] mb-3">Gallery</h1>
              <p className="text-[#EADBC8]/70 text-lg max-w-xl">
                A visual feast — every dish, every moment, every experience at Palagaram.
              </p>
            </div>
          </div>

          <div className="flex gap-8 mt-8">
            {[
              { label: "Dishes Photographed", value: `${GALLERY_ITEMS.length}+` },
              { label: "Categories", value: CATEGORIES.length - 1 },
              { label: "Years of Tradition", value: "38+" },
            ].map((s, i) => (
              <div key={i}>
                <p className="text-[#C89B5A] font-serif font-bold text-2xl">{s.value}</p>
                <p className="text-[#EADBC8]/50 text-xs uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter bar */}
      <div className="sticky top-[64px] z-40 bg-white border-b border-[#EADBC8] shadow-sm py-4">
        <div className="container mx-auto px-6 md:px-10">
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                  active === cat
                    ? "bg-[#4B352A] text-white shadow-sm"
                    : "border border-[#EADBC8] text-[#4B352A] hover:border-[#C89B5A] hover:text-[#C89B5A]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Masonry Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6 md:px-10">
          <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            <AnimatePresence>
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                  className="break-inside-avoid group relative rounded-2xl overflow-hidden cursor-pointer border border-[#EADBC8] shadow-sm hover:shadow-xl transition-shadow mb-4"
                  onClick={() => setLightbox(item)}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-[#C89B5A] text-xs font-semibold uppercase tracking-wider mb-1">{item.category}</span>
                    <h3 className="text-white font-serif font-bold text-base">{item.alt}</h3>
                  </div>
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <p className="text-center text-[#4B352A]/40 py-20 italic text-lg">No photos in this category yet.</p>
          )}
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-16 bg-[#4B352A]">
        <div className="container mx-auto px-6 md:px-10 text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#C89B5A]" />
            <span className="text-[#C89B5A] uppercase tracking-widest text-sm font-semibold">Follow Our Journey</span>
            <span className="h-px w-8 bg-[#C89B5A]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#FAF8F5] mb-4">Share Your Palagaram Moment</h2>
          <p className="text-[#EADBC8]/70 mb-8 max-w-md mx-auto">
            Tag us on Instagram with <span className="text-[#C89B5A] font-semibold">#Palagaram1985</span> and be featured in our gallery.
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#C89B5A] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#B88A4A] transition-colors shadow-lg"
          >
            <Instagram className="w-5 h-5" />
            Follow @PalagaramRestaurant
          </a>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightbox.src.replace("w=800", "w=1200")}
                alt={lightbox.alt}
                className="w-full rounded-2xl object-cover max-h-[80vh] shadow-2xl"
              />
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-[#C89B5A] text-xs uppercase tracking-widest mb-1">{lightbox.category}</p>
                  <h3 className="text-white font-serif font-bold text-xl">{lightbox.alt}</h3>
                </div>
                <span className="text-white/40 text-sm">Palagaram Restaurant</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
