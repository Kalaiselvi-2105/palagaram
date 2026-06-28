import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function Counter({ from, to, duration = 2, suffix = "" }: { from: number; to: number; duration?: number; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (isInView) {
      let start = null;
      const step = (timestamp: number) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / (duration * 1000), 1);
        
        // Easing out
        const easeOutProgress = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(easeOutProgress * (to - from) + from));
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, from, to, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="py-24 bg-[#FAF8F5] relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-12 bg-[#C89B5A]" />
              <span className="text-[#C89B5A] uppercase tracking-widest text-sm font-semibold">Our Heritage</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#4B352A] leading-tight">
              A Legacy of Taste,<br/>Preserved Since 1985
            </h2>

            <blockquote className="border-l-4 border-[#C89B5A] pl-6 text-xl md:text-2xl font-serif italic text-[#4B352A]/80 leading-relaxed">
              "We don't just cook food; we recreate the warmth of a grandmother's kitchen for every guest who walks through our doors."
            </blockquote>

            <p className="text-[#4B352A]/70 text-lg leading-relaxed">
              Palagaram began as a modest eatery in the temple town of Chidambaram with a simple philosophy: pure ingredients, unhurried preparation, and heartfelt hospitality. Today, we remain true to those roots. Every idli is steamed to perfection, every dosa crisp and golden, and every cup of filter coffee brewed to awaken the senses.
            </p>

            <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-[#E8DFD4]">
              {[
                { number: 38, suffix: "+", label: "Years" },
                { number: 100, suffix: "+", label: "Dishes" },
                { number: 1000, suffix: "+", label: "Daily Guests" },
                { number: 4, suffix: ".8", label: "Stars" },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-3xl font-serif font-bold text-[#4B352A] mb-1">
                    <Counter from={0} to={stat.number} duration={2} suffix={stat.suffix} />
                  </span>
                  <span className="text-sm text-[#4B352A]/60 font-medium">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[600px] rounded-t-full overflow-hidden shadow-2xl"
          >
            {/* Atmospheric gradient representing warm kitchen */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#C89B5A]/30 via-[#4B352A] to-[#2D1A10]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_40%_30%,_#C89B5A25_0%,_transparent_65%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_70%_70%,_#3F6B4520_0%,_transparent_60%)]" />
            {/* Decorative text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
              <span className="text-[#C89B5A]/30 font-serif text-8xl font-bold leading-none select-none">1985</span>
              <p className="text-[#EADBC8]/60 font-serif italic text-lg mt-4">Since the beginning</p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#4B352A]/60 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
