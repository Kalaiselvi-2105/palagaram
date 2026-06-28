import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star, Utensils, Users, Award } from "lucide-react";
export function Hero() {
  const title = "Every Meal Tells A Story.";
  const words = title.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 * i },
    }),
  };

  const child = {
    visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 12, stiffness: 100 } },
    hidden: { opacity: 0, y: 40 },
  };

  // Particles
  const particles = Array.from({ length: 25 });

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center pt-20">
      {/* Background gradient — evokes warm restaurant interior */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#2D1A10] via-[#4B352A] to-[#3A2218]" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_70%_60%_at_30%_40%,_#C89B5A22_0%,_transparent_60%)]" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_50%_50%_at_80%_60%,_#3F6B4515_0%,_transparent_60%)]" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-transparent to-[#FAF8F5]" />

      {/* Particles */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        {particles.map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-[#C89B5A] opacity-60 blur-[1px]"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, Math.random() * -200 - 100],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="container relative z-20 mx-auto px-4 text-center md:text-left flex flex-col md:flex-row items-center justify-between h-full py-12">
        <div className="max-w-3xl flex flex-col items-center md:items-start mt-12 md:mt-0">
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center md:justify-start overflow-hidden mb-6"
          >
            {words.map((word, index) => (
              <motion.span
                variants={child}
                key={index}
                className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-[#FAF8F5] mr-4 mb-2 drop-shadow-lg"
              >
                {word}
              </motion.span>
            ))}
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-[#EADBC8] mb-10 max-w-2xl font-light leading-relaxed drop-shadow-md"
          >
            Experience authentic South Indian vegetarian cuisine in an atmosphere of heritage, warmth, and unhurried elegance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-4"
          >
            <Button size="lg" className="bg-[#C89B5A] text-[#FAF8F5] hover:bg-[#C89B5A]/90 text-lg px-8 py-6 rounded-full font-medium">
              Explore Menu
            </Button>
            <Button size="lg" variant="outline" className="border-[#EADBC8] text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#4B352A] text-lg px-8 py-6 rounded-full font-medium backdrop-blur-sm bg-black/20">
              Reserve a Table
            </Button>
            <Button size="lg" variant="ghost" className="text-[#EADBC8] hover:text-[#C89B5A] hover:bg-transparent text-lg px-6 py-6 font-medium underline-offset-4 hover:underline">
              Our Story
            </Button>
          </motion.div>
        </div>

        {/* Floating Glass Cards */}
        <div className="hidden lg:grid grid-cols-2 gap-4 absolute right-8 top-1/2 -translate-y-1/2">
          {[
            { icon: Star, text: "4.8 Google Rating", delay: 1.8 },
            { icon: Utensils, text: "Premium Vegetarian", delay: 2.0 },
            { icon: Users, text: "Family Dining Since 1985", delay: 2.2 },
            { icon: Award, text: "100+ Signature Dishes", delay: 2.4 }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: item.delay, duration: 0.8 }}
              className="bg-[#FAF8F5]/10 backdrop-blur-md border border-[#FAF8F5]/20 p-6 rounded-2xl flex flex-col items-center justify-center text-center w-40 h-40 shadow-xl"
            >
              <item.icon className="text-[#C89B5A] w-8 h-8 mb-3" />
              <span className="text-[#FAF8F5] font-medium text-sm drop-shadow-sm">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FAF8F5] to-transparent z-20 pointer-events-none" />
    </section>
  );
}
