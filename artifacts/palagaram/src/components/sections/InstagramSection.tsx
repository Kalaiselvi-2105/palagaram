import { motion } from "framer-motion";
import { Instagram, ExternalLink } from "lucide-react";

const POSTS = [
  { id: 1, type: "food", bg: "from-[#C89B5A]/40 to-[#8B6A2A]/60", label: "Masala Dosa" },
  { id: 2, type: "food", bg: "from-[#4B7A3A]/40 to-[#2A5A1A]/60", label: "Banana Leaf Thali" },
  { id: 3, type: "reel", bg: "from-[#9B4A1A]/40 to-[#5C2C0E]/60", label: "Filter Coffee Pour" },
  { id: 4, type: "food", bg: "from-[#7B3A2A]/40 to-[#4B1A10]/60", label: "Paneer Tikka" },
  { id: 5, type: "food", bg: "from-[#8C7B1A]/40 to-[#5C4C0E]/60", label: "Veg Biryani" },
  { id: 6, type: "reel", bg: "from-[#3A7B6A]/40 to-[#1A4A3A]/60", label: "Kitchen Story" },
  { id: 7, type: "food", bg: "from-[#7B1A5B]/40 to-[#4B0E3A]/60", label: "Dessert Platter" },
  { id: 8, type: "food", bg: "from-[#1A5B7B]/40 to-[#0E3A4B]/60", label: "Fresh Juice Bar" },
  { id: 9, type: "reel", bg: "from-[#9B4A9B]/40 to-[#5C2A5C]/60", label: "Festival Special" },
  { id: 10, type: "food", bg: "from-[#5B6B3A]/40 to-[#3A4A1A]/60", label: "Morning Idli" },
];

const highlights = [
  { label: "Followers", value: "10.3K+" },
  { label: "Posts", value: "1,600+" },
  { label: "Reels", value: "120+" },
];

export function InstagramSection() {
  return (
    <section className="py-28 bg-[#2D1A10] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,_#C89B5A0A_0%,_transparent_70%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C89B5A]/30 to-transparent" />

      <div className="container mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 mb-4"
            >
              <span className="h-px w-8 bg-[#C89B5A]" />
              <span className="text-[#C89B5A] uppercase tracking-[0.25em] text-xs font-semibold">
                Instagram
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-bold text-[#FAF8F5] mb-2"
            >
              Life at Palagaram
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-[#EADBC8]/60 text-base max-w-md"
            >
              Follow us for daily specials, kitchen stories, and a glimpse into the heart of our restaurant.
            </motion.p>
          </div>

          {/* Profile card */}
          <motion.a
            href="https://instagram.com/palagaram.com_"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group flex items-center gap-4 bg-white/8 backdrop-blur-sm border border-white/15 rounded-2xl px-6 py-4 hover:border-[#C89B5A]/50 transition-all"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#E1306C] via-[#F77737] to-[#FCAF45] flex items-center justify-center flex-shrink-0">
              <Instagram className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-[#FAF8F5] font-semibold text-sm">@palagaram.com_</p>
              <p className="text-[#EADBC8]/60 text-xs mt-0.5">Pure Vegetarian Multi-Cuisine</p>
            </div>
            <ExternalLink className="w-4 h-4 text-[#EADBC8]/40 group-hover:text-[#C89B5A] transition-colors ml-2" />
          </motion.a>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex gap-8 mb-10"
        >
          {highlights.map((h, i) => (
            <div key={i} className="text-center">
              <p className="text-[#C89B5A] font-serif font-bold text-3xl">{h.value}</p>
              <p className="text-[#EADBC8]/50 text-xs uppercase tracking-wider mt-1">{h.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 mb-10">
          {POSTS.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
              whileHover={{ scale: 1.03, zIndex: 10 }}
              className="relative group overflow-hidden rounded-xl cursor-pointer aspect-square"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${post.bg}`} />
              {/* Noise texture */}
              <div
                className="absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="w-6 h-6 text-white" />
              </div>
              {/* Reel badge */}
              {post.type === "reel" && (
                <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm text-white text-[10px] font-medium px-2 py-0.5 rounded-full">
                  Reel
                </div>
              )}
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-white text-xs font-medium">{post.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Follow CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="https://instagram.com/palagaram.com_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#E1306C] via-[#F77737] to-[#FCAF45] text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg"
          >
            <Instagram className="w-4 h-4" />
            Follow @palagaram.com_
          </a>
        </motion.div>
      </div>
    </section>
  );
}
