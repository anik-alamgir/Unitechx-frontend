"use client";

import { motion } from "framer-motion";
import { TRUSTED_COMPANIES } from "@/constants/data";
import FadeIn from "@/components/ui/FadeIn";

export default function TrustedCompanies() {
  const loop = [...TRUSTED_COMPANIES, ...TRUSTED_COMPANIES];
  return (
    <section className="py-16 border-y border-border bg-bg-secondary overflow-hidden">
      <FadeIn>
        <p className="text-center text-xs font-semibold tracking-widest text-text-secondary uppercase mb-8">
          Trusted by industry-leading teams
        </p>
      </FadeIn>
      <div className="relative">
        <motion.div
          className="flex gap-16 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        >
          {loop.map((name, i) => (
            <span key={i} className="text-2xl font-semibold text-text-secondary/40 whitespace-nowrap">
              {name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
