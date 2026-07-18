"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { ArrowRight, Sparkles } from "lucide-react";

const headingWords = ["Premium", "Software", "Built", "For", "Ambitious", "Companies"];

export default function Hero() {
  return (
    <section className="relative pt-40 pb-24 overflow-hidden mesh-bg">
      {/* floating gradient blobs */}
      <motion.div
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary/20 blur-3xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-40 -left-32 w-72 h-72 rounded-full bg-primary/10 blur-3xl"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium text-primary-600 mb-8"
        >
          <Sparkles className="w-3.5 h-3.5" /> Trusted by 120+ companies worldwide
        </motion.div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.05]">
          {headingWords.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
              className={`inline-block mr-3 ${word === "Ambitious" ? "gradient-text" : ""}`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed"
        >
          UNITECH is a full-stack software studio crafting web, mobile, AI, and cloud
          products for companies who refuse to ship anything less than exceptional.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button href="/contact" size="lg">
            Start a Project <ArrowRight className="w-4 h-4" />
          </Button>
          <Button href="/portfolio" variant="secondary" size="lg">
            View Our Work
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="relative mt-20 max-w-5xl mx-auto px-6"
      >
        <div className="rounded-xl4 border border-border shadow-soft-lg overflow-hidden bg-white">
          <div className="aspect-video bg-gradient-primary-soft flex items-center justify-center">
            <span className="text-text-secondary text-sm">Product preview placeholder</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
