"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PRICING_PLANS } from "@/constants/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import Button from "@/components/ui/Button";
import FAQ from "@/components/sections/FAQ";
import { FAQS } from "@/constants/data";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <section className="pt-40 pb-16 mesh-bg text-center">
        <div className="max-w-3xl mx-auto px-6">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold uppercase">Pricing</span>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Simple, <span className="gradient-text">transparent pricing</span>
          </h1>
          <p className="mt-6 text-lg text-text-secondary leading-relaxed">Choose the plan that fits your team. No hidden fees.</p>

          <div className="mt-8 inline-flex items-center gap-3 p-1.5 rounded-full bg-bg-secondary border border-border">
            <button
              onClick={() => setYearly(false)}
              className={cn("px-5 py-2 rounded-full text-sm font-medium transition-colors", !yearly ? "bg-white shadow-soft" : "text-text-secondary")}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn("px-5 py-2 rounded-full text-sm font-medium transition-colors", yearly ? "bg-white shadow-soft" : "text-text-secondary")}
            >
              Yearly <span className="text-primary">(save 20%)</span>
            </button>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <StaggerItem key={plan.name}>
                <div
                  className={cn(
                    "h-full p-8 rounded-xl4 border flex flex-col",
                    plan.highlighted ? "bg-text-primary text-white border-text-primary shadow-soft-lg scale-[1.03]" : "bg-white border-border shadow-soft"
                  )}
                >
                  {plan.highlighted && (
                    <span className="self-start mb-4 px-3 py-1 rounded-full bg-primary text-xs font-semibold">Most Popular</span>
                  )}
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <p className={cn("text-sm mt-1", plan.highlighted ? "text-white/70" : "text-text-secondary")}>{plan.description}</p>

                  <motion.div key={yearly ? "y" : "m"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 flex items-baseline gap-1">
                    <span className="text-4xl font-semibold">${yearly ? plan.yearlyPrice : plan.monthlyPrice}</span>
                    <span className={cn("text-sm", plan.highlighted ? "text-white/60" : "text-text-secondary")}>/{yearly ? "year" : "month"}</span>
                  </motion.div>

                  <ul className="mt-6 space-y-3 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className={cn("w-4 h-4 shrink-0 mt-0.5", plan.highlighted ? "text-primary-300" : "text-primary")} /> {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Button href="/contact" variant={plan.highlighted ? "secondary" : "primary"} className="w-full justify-center">
                      Get Started
                    </Button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <FAQ items={FAQS} title="Pricing Questions" />
    </>
  );
}
