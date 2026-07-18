"use client";

import { useState } from "react";
import Image from "next/image";
import { PROJECTS, TESTIMONIALS } from "@/constants/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import FadeIn from "@/components/ui/FadeIn";
import ContactCTA from "@/components/sections/ContactCTA";
import { ArrowUpRight } from "lucide-react";

const CATEGORIES = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <section className="pt-40 pb-16 mesh-bg text-center">
        <div className="max-w-3xl mx-auto px-6">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold uppercase">Portfolio</span>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Case studies that <span className="gradient-text">speak for themselves</span>
          </h1>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
                  filter === cat ? "bg-primary text-white border-primary" : "bg-white border-border text-text-secondary hover:border-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((project) => (
              <StaggerItem key={project.title}>
                <a href={project.link} className="group block rounded-xl3 overflow-hidden border border-border bg-white shadow-soft hover:shadow-soft-lg transition-all duration-300">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={project.image} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wide">{project.category}</span>
                    <h3 className="mt-2 text-xl font-semibold flex items-center gap-2">
                      {project.title}
                      <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="mt-2 text-sm text-text-secondary">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.tech.map((t) => (
                        <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-bg-secondary border border-border text-text-secondary">{t}</span>
                      ))}
                    </div>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="py-20 bg-bg-secondary">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading eyebrow="Client Voices" title="What clients say about working with us" />
          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <FadeIn key={t.name} className="p-6 rounded-xl3 bg-white border border-border">
                <p className="text-sm text-text-secondary leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-4 text-sm font-semibold">{t.name} <span className="text-text-secondary font-normal">— {t.company}</span></p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
