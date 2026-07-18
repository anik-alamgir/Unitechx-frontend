"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TESTIMONIALS } from "@/constants/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = TESTIMONIALS[index];

  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);
  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-24 bg-bg-secondary">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading eyebrow="Testimonials" title="Loved by teams who ship" />

        <div className="relative mt-16 p-10 md:p-14 rounded-xl4 bg-white border border-border shadow-soft text-center">
          <Quote className="w-10 h-10 text-primary-200 mx-auto mb-6" />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-lg md:text-xl text-text-primary leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-8 flex items-center justify-center gap-3">
                <Image src={t.avatar} alt={t.name} width={48} height={48} className="rounded-full object-cover w-12 h-12" />
                <div className="text-left">
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-text-secondary">{t.role}, {t.company}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-10">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-2 h-2 rounded-full transition-colors ${i === index ? "bg-primary" : "bg-border"}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
            <button onClick={next} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
