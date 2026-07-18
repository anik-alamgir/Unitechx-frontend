"use client";

import { STATS } from "@/constants/data";
import { useCountUp } from "@/hooks/useCountUp";
import FadeIn from "@/components/ui/FadeIn";

function StatCounter({ value, label, suffix, delay }: { value: number; label: string; suffix?: string; delay: number }) {
  const { ref, value: count } = useCountUp(value);
  return (
    <FadeIn delay={delay} className="text-center">
      <div ref={ref} className="text-4xl md:text-5xl font-semibold gradient-text">
        {count}{suffix}
      </div>
      <p className="mt-2 text-sm text-text-secondary">{label}</p>
    </FadeIn>
  );
}

export default function Stats() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
        {STATS.map((s, i) => (
          <StatCounter key={s.label} value={s.value} label={s.label} suffix={s.suffix} delay={i * 0.1} />
        ))}
      </div>
    </section>
  );
}
