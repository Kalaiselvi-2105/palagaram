import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export function IntroAnimation({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"black" | "logo" | "tagline" | "exit">("black");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("logo"), 400);
    const t2 = setTimeout(() => setPhase("tagline"), 1400);
    const t3 = setTimeout(() => setPhase("exit"), 2600);
    const t4 = setTimeout(() => onComplete(), 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "exit" ? (
        <motion.div
          key="intro"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#1A0E08]"
        >
          {/* Steam particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute bottom-0 w-2 rounded-full bg-[#C89B5A]/10 blur-lg"
                style={{ left: `${10 + i * 12}%` }}
                animate={{ y: [0, -300], opacity: [0, 0.4, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.4,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>

          {/* Warm glow */}
          <motion.div
            className="absolute w-96 h-96 rounded-full bg-[#C89B5A]/8 blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Logo mark */}
          <AnimatePresence>
            {(phase === "logo" || phase === "tagline") && (
              <motion.div
                key="logo"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-4 relative z-10"
              >
                {/* Decorative top rule */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="flex items-center gap-3"
                >
                  <div className="h-px w-16 bg-[#C89B5A]/60" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C89B5A]" />
                  <div className="h-px w-16 bg-[#C89B5A]/60" />
                </motion.div>

                <h1 className="text-6xl md:text-7xl font-serif font-bold tracking-[0.15em] text-[#FAF8F5]">
                  PALAGARAM
                </h1>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="flex items-center gap-3"
                >
                  <div className="h-px w-16 bg-[#C89B5A]/60" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C89B5A]" />
                  <div className="h-px w-16 bg-[#C89B5A]/60" />
                </motion.div>

                <AnimatePresence>
                  {phase === "tagline" && (
                    <motion.p
                      key="tagline"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      className="text-[#C89B5A] text-sm uppercase tracking-[0.3em] font-medium mt-1"
                    >
                      Serving Happiness Since 1985
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
